import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const W=540,H=960,PI=Math.PI,{sin,cos,min,max}=Math
const g=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
g.setPixelRatio(4/3);g.setSize(W,H);g.shadowMap.enabled=true;g.shadowMap.type=T.PCFShadowMap
const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,W/H,.05,130)
const out=document.createElement('canvas');out.width=720;out.height=1280;let ctx=out.getContext('2d')
ctx.scale(4/3,4/3);document.body.appendChild(out)
const base=new T.Group();scene.add(base)
function grp(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
let cache={},mats={}
function mesh(p,geo,c,x,y,z){
 let m=typeof c=='string'?(mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.77})):c
 let o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o
}
function box(p,c,x,y,z,w,h,d,b=0){
 let key=[w,h,d,b].join()
 return mesh(p,cache[key]??=(b?new RoundedBoxGeometry(w,h,d,1,b):new T.BoxGeometry(w,h,d)),c,x,y,z)
}
function ball(p,c,x,y,z,a,b,d){let o=mesh(p,cache.ball??=new T.SphereGeometry(1,14,10),c,x,y,z);o.scale.set(a,b,d);return o}
function paint(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h);let tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false})}
function plane(p,mat,x,y,z,w,h){let o=mesh(p,new T.PlaneGeometry(w,h),mat,x,y,z);o.castShadow=false;return o}
function sign(p,label,x,y,z,w,h,fill='#153756',col='#fff'){
 let m=paint(1024,192,(c,W,H)=>{c.fillStyle=fill;c.fillRect(0,0,W,H);c.strokeStyle='#fff7';c.lineWidth=5;c.strokeRect(12,12,W-24,H-24);c.font='900 108px Arial';c.textAlign='center';c.fillStyle=col;c.fillText(label,W/2,134,938)})
 return plane(p,m,x,y,z,w,h)
}
const shadow=paint(128,128,c=>{let gr=c.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'#130e25ba');gr.addColorStop(1,'#15092500');c.fillStyle=gr;c.fillRect(0,0,128,128)})
function ground(p,x,y,z,w,d){let a=plane(p,shadow,x,y,z,w,d);a.rotation.x=-PI/2;return a}
scene.background=new T.Color('#8bddff');scene.fog=new T.FogExp2('#b4e0ff',.033)
let hemi=new T.HemisphereLight(0xfffaff,0xefd1e5,1.85);scene.add(hemi)
let sun=new T.DirectionalLight(0xffe3ba,2.3);sun.position.set(-7,10,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:38});sun.shadow.normalBias=.018;sun.shadow.bias=-.0003;scene.add(sun)
let rim=new T.DirectionalLight(0xb8deff,1.55);rim.position.set(5,5,-5);scene.add(rim)
function batch(p){
 p.updateWorldMatrix(true,true);const local=p.matrixWorld.clone().invert()
 let by=new Map(),list=[]
 p.traverse(o=>{if(!o.isMesh||o.material.map)return
 let geo=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld).applyMatrix4(local)
 if(!by.has(o.material))by.set(o.material,[])
 by.get(o.material).push(geo);list.push(o)})
 for(let o of list)o.removeFromParent()
 for(let [mat,ar] of by)mesh(p,mergeGeometries(ar),mat,0,0,0)
}
function face(exp,design){
 return paint(512,420,(c,w,h)=>{
 c.lineJoin='round';c.lineCap='round';let ink=design.ink
 function dot(x,y,r,R,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,R,0,0,7);c.fill()}
 function stroke(x,y,x1,y1,x2,y2,l=12){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x1,y1,x2,y2);c.strokeStyle=ink;c.lineWidth=l;c.stroke()}
 let shock=exp===2||exp===3,grin=exp===4
 for(let d of [-1,1]){
 let x=256+d*design.eyeGap
 if(grin){dot(x,188,61,68,ink);dot(x,188,11,14,'#fffbe6')}else if(exp===0){stroke(x-47,190,x,113,x+48,190,18)}
 else if(exp===5||exp===11)stroke(x-53,181,x,187,x+54,181,18)
 else{dot(x,182,shock?77:55,shock?86:63,ink);dot(x,180,shock?69:48,shock?77:53,'#fffaf6');dot(x+(exp===7?17:exp===8?-18:shock?0:-4),exp===9?202:exp===10?162:183,shock?14:31,shock?18:41,ink);dot(x-7,exp===9?187:158,8,9,'#ffffff')}
 stroke(x-57,shock?60:95-design.brow*d,x-7,shock?18:70,x+52,shock?78:95+design.brow*d,19)
 dot(x+d*37,274,30,10,'rgba(242,84,72,.53)')
 }
 if(exp===2){dot(256,322,39,47,ink);dot(256,346,25,16,'#ee5348')}
 if(exp===3){stroke(161,350,244,287,349,349,17);stroke(184,350,256,326,324,347,9)}
 if(exp>=6)stroke(202,321,256,exp===11?279:300,310,321,15);if(exp===1||exp===5)stroke(194,303,262,344,324,285,14)
 if(exp===0||grin){c.beginPath();c.moveTo(150,286);c.quadraticCurveTo(266,311,364,278);c.bezierCurveTo(339,410,190,421,150,286);c.fillStyle=ink;c.fill();c.save();c.clip();dot(264,389,79,47,'#ff6574');dot(245,291,106,28,'#fff');c.restore();c.strokeStyle=ink;c.lineWidth=9}
 })
}

function view(x,y,z,a,b,c,fov,tilt=0){
 cam.position.set(x,y,z);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(a,b,c);cam.rotateZ(tilt)
}

const {abs,floor,sqrt}=Math,cl=x=>min(1,max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,x)=>a+(b-a)*x
function rig(design){
 const {ink,eyeGap,brow,shoulder,hip,arm,leg}=design
 if(!ink||![eyeGap,brow,shoulder,hip,arm,leg].every(Number.isFinite))throw Error('Lengkapi proporsi tokoh dan desain wajah')
 const root=grp(scene),body=grp(root,0,leg*2,0),head=grp(body,0,1,0)
 const expressions=Array.from({length:12},(_,i)=>face(i,design))
 const mask=plane(head,expressions[1],0,.54,.609,1.226,.994)
 function joints(d){
   const upper=grp(body,d*shoulder,.9,0),elbow=grp(upper,0,-arm,0),hand=grp(elbow,0,-arm,0)
   const thigh=grp(root,d*hip,leg*2,0),knee=grp(thigh,0,-leg,0),foot=grp(knee,0,-leg,0)
   return {upper,elbow,hand,thigh,knee,foot}
 }
 return {root,body,head,mask,right:joints(-1),left:joints(1),emote(i){mask.material=expressions[i]}}
}
function mount({init,frame,overlay}){
 window.start=async()=>{if(init)await init()}
 window.draw=t=>{
  frame(t)
  g.render(scene,cam)
  ctx.save();ctx.drawImage(g.domElement,0,0,W,H)
  if(overlay)overlay(ctx,t)
  ctx.restore()
  return out.toDataURL('image/jpeg',.945).split(',')[1]
 }
}
export {T,PI,W,H,scene,cam,base,hemi,sun,rim,g,grp,mesh,box,ball,paint,plane,sign,ground,batch,view,face,rig,cl,ease,mix,mount}
