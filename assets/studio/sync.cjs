const assert=require('node:assert/strict')
module.exports=function sync(pcm,seconds,cuts,rate=48000){
 const length=Math.round(seconds*rate)
 const dst=Buffer.alloc(length*2),rows=[]
 assert(Array.isArray(cuts)&&cuts.length&&cuts[0][0]===0,'Sumber harus mulai di 0')
 let last=0,used=0
 for(const [i,row] of cuts.entries()){
  const [src,start,label]=row
  assert([src,start].every(Number.isFinite),'Waktu harus angka detik')
  const a=Math.round(src*rate),b=i+1===cuts.length?pcm.length/2:Math.round(cuts[i+1][0]*rate)
  const x=Math.round(start*rate),y=x+b-a
  assert(a===used&&b>a&&b<=pcm.length/2,'Urutan sumber tidak valid pada baris '+(i+1))
  assert(x>=last&&y<=length,'Narasi tumpang tindih atau melebihi durasi pada baris '+(i+1))
  const original=pcm.subarray(2*a,2*b)
  original.copy(dst,x*2)
  assert(dst.subarray(2*x,2*y).equals(original),'Sampel berubah')
  rows.push({sumber:a/rate,akhirSumber:b/rate,layar:x/rate,akhirLayar:y/rate,frasa:label})
  last=y;used=b
 }
 assert.equal(used*2,pcm.length)
 return {dst,rows}
}

// Each recording is placed without time stretching or dropping samples.
module.exports.voices=function voices(tracks,seconds,decode,rate=48000){
 assert(Array.isArray(tracks)&&tracks.length,'Expected creator-supplied voice tracks')
 const dst=Buffer.alloc(Math.round(seconds*rate)*2),rows=[]
 for(const {speaker,file,cuts} of tracks){
  assert(typeof speaker==='string'&&speaker.trim()&&typeof file==='string'&&file.trim(),'Missing speaker or recording')
  const one=module.exports(decode(file),seconds,cuts,rate)
  for(const row of one.rows){
   const start=Math.round(row.layar*rate),end=Math.round(row.akhirLayar*rate)
   const clash=rows.find(r=>r.layar<row.akhirLayar&&r.akhirLayar>row.layar)
   if(clash)throw Error('Recording overlap at '+row.layar+'s: '+speaker+' / '+clash.speaker)
   one.dst.copy(dst,start*2,start*2,end*2)
   rows.push({...row,speaker,file})
  }
 }
 return {dst,rows:rows.sort((a,b)=>a.layar-b.layar)}
}
