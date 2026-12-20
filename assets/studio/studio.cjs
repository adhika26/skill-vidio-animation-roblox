const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict')
const {once}=require('node:events')
const action=process.argv[2], R=48000, fps=30
const ff=process.env.FFMPEG_PATH||'ffmpeg', fp=process.env.FFPROBE_PATH||'ffprobe'
const chrome=process.env.CHROME_PATH||[
 path.join(process.env.PROGRAMFILES||'C:/Program Files','Google/Chrome/Application/chrome.exe'),
 '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'
].find(f=>fs.existsSync(f))
const call=(cmd,args,input)=>cp.execFileSync(cmd,args,{input,windowsHide:true,maxBuffer:256*1024*1024})
const ffmpeg=(args,input)=>call(ff,['-hide_banner','-loglevel','error',...args],input)
const config=()=>JSON.parse(fs.readFileSync('episode.json','utf8').replace(/^\uFEFF/,''))
function decode(file){return ffmpeg(['-i',file,'-ac','1','-ar',String(R),'-f','s16le','-'])}
function plan(c){
 assert(Number.isFinite(c.seconds)&&c.seconds>0&&Number.isInteger(c.seconds*fps),'Durasi tidak valid')
 if(c.voices!==undefined){
  assert(c.voice==null && c.cuts==null,'Use voices or legacy voice/cuts, never both')
  return require('./sync.cjs').voices(c.voices,c.seconds,decode,R)
 }
 if(c.voice===null)return {rows:[],dst:Buffer.alloc(Math.round(c.seconds*R)*2)}
 return require('./sync.cjs')(decode(c.voice),c.seconds,c.cuts,R)
}
function doctor(){
 console.log('Node',process.version)
 let errors=[]
 for(let name of ['three','playwright-core','esbuild'])try{console.log(name,require.resolve(name))}catch{errors.push(name)}
 for(let bin of [ff,fp])try{console.log(call(bin,['-version']).toString().split('\n')[0])}catch{errors.push(bin)}
 if(!chrome||!fs.existsSync(chrome))errors.push('CHROME_PATH')
 else console.log('Chrome',chrome)
 if(errors.length)throw Error('Lengkapi dependensi '+errors.join(', '))
}
function bundle(){
 return require('esbuild').buildSync({entryPoints:['scene.js'],nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),bundle:true,write:false,platform:'browser',minify:true}).outputFiles[0].text
}
async function render(c,preview){
 const samples=c.test
 assert(Array.isArray(samples)&&samples.length&&samples.every(t=>Number.isFinite(t)&&t>=0&&t<c.seconds),'Isi test dengan waktu pratinjau yang valid')
 const code=bundle(),{chromium}=require('playwright-core')
 const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--enable-webgl','--enable-unsafe-swiftshader']})
 let encoder,closed
 try{
  const page=await browser.newPage()
  page.on('pageerror',e=>console.error(e.message))
  await page.route('**/*',route=>route.abort())
  await page.addScriptTag({content:code})
  await page.evaluate(()=>window.start())
  if(preview)fs.mkdirSync('tes',{recursive:true})
  else{
   if(fs.existsSync('gambar.mp4'))throw Error('Arsipkan gambar.mp4 sebelum mengganti versi.')
   encoder=cp.spawn(ff,['-v','error','-n','-f','image2pipe','-vcodec','mjpeg','-framerate','30','-i','-','-an','-c:v','libx264','-crf','16','-preset','veryfast','-pix_fmt','yuv420p','gambar.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true})
   closed=once(encoder,'close')
   encoder.stdin.on('error',e=>console.error(e.message))
  }
  for(let i=0;i<(preview?samples.length:c.seconds*fps);i++){
   const t=preview?samples[i]:i/fps
   const data=Buffer.from(await page.evaluate(sec=>window.draw(sec),t),'base64')
   if(preview)fs.writeFileSync('tes/f'+i+'.jpg',data)
   else if(!encoder.stdin.write(data))await Promise.race([once(encoder.stdin,'drain'),closed.then(()=>{throw Error('Encoder berhenti')})])
  }
  if(preview)ffmpeg(['-y','-i','tes/f%d.jpg','-vf','trim=end_frame='+samples.length+',scale=162:288,tile=5x5','-frames:v',String(Math.ceil(samples.length/25)),'tes/cek-%02d.jpg'])
  else{encoder.stdin.end();assert.equal((await closed)[0],0)}
 }finally{if(encoder&&encoder.exitCode===null)encoder.kill();await browser.close()}
}
function mix(c){
 const {dst,rows}=plan(c),N=dst.length/2,L=new Float32Array(N),D=new Float32Array(N)
 const fx=require('./synth.cjs')(L,D,R,c.seed)
 require('./efek.cjs')(fx,c)
 const pcm=Buffer.alloc(N*4)
 const limit=v=>Math.abs(v)<.635?v:Math.sign(v)*(.635+.219*Math.tanh((Math.abs(v)-.635)/.219))
 for(let i=0;i<N;i++){
  const v=dst.readInt16LE(2*i)/32768*c.gainVoice
  for(let j=0;j<2;j++){
   const n=v+(j?D:L)[i]*c.gainFX
   if(!Number.isFinite(n))throw Error('Nilai audio tidak valid')
   pcm.writeInt16LE(Math.round(32767*limit(n)),4*i+j*2)
  }
 }
 for(const [ch,file,b] of [['1','Narasi.flac',dst],['2','Master.flac',pcm]]){
  ffmpeg(['-y','-f','s16le','-ar','48000','-ac',ch,'-i','-','-c:a','flac',file],b)
 }
 assert(decode('Narasi.flac').equals(dst),'Jalur narasi tidak identik')
 fs.writeFileSync('Sinkronisasi.json',JSON.stringify(rows,null,2))
}
function verify(file,c){
 const data=JSON.parse(call(fp,['-v','error','-of','json','-show_streams','-show_format',file]))
 const v=data.streams.find(o=>o.codec_type==='video'),a=data.streams.find(o=>o.codec_type==='audio')
 assert(v&&a&&v.codec_name==='h264'&&a.codec_name==='aac'&&v.width===720&&v.height===1280&&v.avg_frame_rate==='30/1')
 assert(+v.nb_frames===c.seconds*fps&&Math.abs(+a.duration-c.seconds)<.05&&Math.abs(+data.format.duration-c.seconds)<.05,'Durasi A/V tidak cocok')
 ffmpeg(['-xerror','-i',file,'-f','null','-'])
 console.log('Dekode penuh OK',file,v.width,v.height,v.nb_frames,a.duration)
}
async function main(){
 if(action==='doctor')return doctor()
 if(action==='engine'){require('esbuild').buildSync({entryPoints:['engine.js'],nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),bundle:true,write:false});console.log('Pustaka berhasil dikompilasi tanpa render');return}
 const c=config()
 if(action==='silence'){
  const sources=c.voices??[{speaker:'Narrator',file:c.voice}]
  assert(Array.isArray(sources)&&sources.length,'Select at least one recording')
  for(const {speaker,file} of sources){
   assert(file,'Missing recording for '+speaker)
   console.log(speaker,file)
   const probe=cp.spawnSync(ff,['-hide_banner','-i',file,'-vn','-af','silencedetect=noise=-42dB:d=0.18,volumedetect','-f','null','-'],{encoding:'utf8',windowsHide:true})
   if(probe.status!==0)throw Error(probe.stderr||'FFmpeg tidak ditemukan')
   console.log(probe.stderr)
  }
  return
 }
 if(action==='sync'){console.table(plan(c).rows);return}
 if(action==='mix')return mix(c)
 if(action==='test'||action==='render'){doctor();plan(c);return render(c,action==='test')}
 const file='Part-'+String(c.part).padStart(2,'0')+'.mp4'
 if(action==='verify')return verify(file,c)
 if(action!=='export')throw Error('Gunakan doctor, engine, silence, sync, test, render, mix, export atau verify')
 ffmpeg(['-n','-i','gambar.mp4','-i','Master.flac','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',file])
 verify(file,c)
 const t=c.lastFrame??Math.max(0,c.seconds-.4)
 assert(t>=0&&t<c.seconds)
 ffmpeg(['-y','-ss',String(t),'-i',file,'-frames:v','1','-q:v','1','Sambungan.jpg'])
}
main().catch(e=>{console.error(e.message);process.exitCode=1})

