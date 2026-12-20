const fs=require('fs')
const [source,dest]=process.argv.slice(2)
if(!source||!dest)throw Error('node subtitle.cjs captions.json|scene.js file.srt')
const data=fs.readFileSync(source,'utf8').replace(/^\uFEFF/,'')
let rows
if(source.endsWith('.json')){
 const cues=JSON.parse(data)
 if(!Array.isArray(cues)||!cues.length)throw Error('Expected a list of named captions')
 rows=cues.map(({start,end,speaker,text},i)=>{
  if(![start,end].every(Number.isFinite)||![speaker,text].every(s=>typeof s==='string'&&s.trim()&&!/[\r\n]/.test(s)))throw Error('Invalid caption '+(i+1))
  return [null,start,end,speaker.trim()+': '+text.trim()]
 })
}else{
const raw=data.match(/const cues\s*=\s*\[([\s\S]*?)\n\]/)
if(!raw)throw Error('Missing cues array')
rows=Array.from(raw[1].matchAll(/\[\s*([\d.]+),\s*([\d.]+),\s*'([^']+)'\s*\]/g))
if(!rows.length||rows.length!==raw[1].split('[').length-1)throw Error('Unsupported cue syntax')
}
const stamp=n=>new Date(Math.round(+n*1000)).toISOString().slice(11,23).replace('.',',')
let end=0
const s=rows.map(([,a,b,line],i)=>{
 if(!(end<=+a&&+a<+b))throw Error('Timing error at '+line)
 end=+b
 return [i+1,stamp(a)+' --> '+stamp(b),line,''].join('\n')
}).join('\n')
fs.writeFileSync(dest,s)
console.log(rows.length+' captions, ends at '+end+' s')
