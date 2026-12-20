// Draw on the engine's logical 540 x 960 canvas. Use short, manually timed phrases.
export function drawCaption(ctx,t,cues,colors={},font='Arial'){
 const cue=cues.find(c=>t>=c.start&&t<c.end)
 if(!cue)return
 const {speaker,text,marks=[],x=258,y=752,bubble=false}=cue
 const accent=Object.hasOwn(colors,speaker)?colors[speaker]:'#ffda42'
 const ink='#171325',words=text.trim().split(/\s+/)
 ctx.save()
 ctx.translate(x,y)
 ctx.lineJoin='round'
 ctx.textAlign='center'
 ctx.textBaseline='middle'
 const panel=(left,top,w,h,r,fill)=>{
  ctx.beginPath()
  ctx.roundRect(left,top,w,h,r)
  ctx.strokeStyle=ink
  ctx.lineWidth=7
  ctx.stroke()
  ctx.fillStyle=fill
  ctx.fill()
 }
 ctx.font='900 36px '+font
 const widths=words.map(word=>ctx.measureText(word).width)
 const total=widths.reduce((n,w)=>n+w,0)+10*(words.length-1)
 const scale=Math.min(1,424/total)
 if(bubble){
  const w=Math.max(180,total*scale+40)
  panel(-w/2,-37,w,83,24,'#fffdf2')
 }
 ctx.font='900 18px '+font
 const tag=Math.min(356,ctx.measureText(speaker).width+32)
 panel(-tag/2,-63,tag,33,10,accent)
 ctx.fillStyle=ink
 ctx.fillText(speaker,0,-46,tag-18)
 ctx.scale(scale,scale)
 ctx.font='900 36px '+font
 let cursor=-total/2
 words.forEach((word,i)=>{
  const active=t>=marks[i]&&t<(marks[i+1]??cue.end)
  const mid=cursor+widths[i]/2
  if(!bubble){
   ctx.lineWidth=8
   ctx.strokeStyle=ink
   ctx.strokeText(word,mid,6)
  }
  ctx.fillStyle=bubble?ink:active?accent:'#fff'
  ctx.fillText(word,mid,6)
  cursor+=widths[i]+10
 })
 ctx.restore()
}
