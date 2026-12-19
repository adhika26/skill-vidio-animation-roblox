const fs=require('fs')
const [source,dest]=process.argv.slice(2)
if(!source||!dest)throw Error('node subtitle.cjs scene.js file.srt')
const raw=fs.readFileSync(source,'utf8').match(/const cues\s*=\s*\[([\s\S]*?)\n\]/)
if(!raw)throw Error('Missing cues array')
const rows=Array.from(raw[1].matchAll(/\[\s*([\d.]+),\s*([\d.]+),\s*'([^']+)'\s*\]/g))
const stamp=n=>new Date(Math.round(+n*1000)).toISOString().slice(11,23).replace('.',',')
let end=0
if(!rows.length||rows.length!==raw[1].split('[').length-1)throw Error('Unsupported cue syntax')
const s=rows.map(([,a,b,line],i)=>{
 if(!(end<=+a&&+a<+b))throw Error('Timing error at '+line)
 end=+b
 return [i+1,stamp(a)+' --> '+stamp(b),line,''].join('\n')
}).join('\n')
fs.writeFileSync(dest,s)
console.log(rows.length+' captions, ends at '+end+' s')
