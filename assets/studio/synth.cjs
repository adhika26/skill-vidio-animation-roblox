module.exports=function audio(left,right,R,seed){
const N=left.length,round=Math.round,{sin,cos,PI,exp,min,max,abs,pow}=Math,TAU=PI*2

const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2147483648-1}
function sound(at,dur,vol,pan,fn){
 if(![at,dur,vol,pan].every(Number.isFinite)||at<0||at>=N/R||dur<=0||abs(pan)>1) throw Error("Waktu atau pan efek salah");let n=round(at*R),l=vol*Math.sqrt(1-pan),r=vol*Math.sqrt(1+pan)
 for(let j=0;j<dur*R&&n<N;j++,n++){
 let x=fn(j/R,j/(dur*R))
 left[n]+=x*l;right[n]+=x*r
 }}
function tone(at,freq,vol,dur,dec,pan=0,bend=0,attack=.002){
 sound(at,dur,vol,pan,(t,u)=>min(1,t/attack,(1-u)*20)*exp(-dec*u)*sin(TAU*(freq*t+bend*(1-exp(-t*22))/22)))
}
function hiss(at,dur,vol,low,high,pan=0,shape=(u)=>sin(PI*u)){
 let lo=0,hi=0,l=1-exp(-TAU*low/R),h=1-exp(-TAU*high/R)
 sound(at,dur,vol,pan,(t,u)=>{
 let s=rand()
 hi+=h*(s-hi);lo+=l*(hi-lo)
 return (hi-lo)*shape(u,t)
 })
}
const fall=(u,t)=>min(1,t*2000)*exp(-7*u)
function click(t,vol=1,p=0,pitch=1){
 hiss(t,.037,.119*vol,900,10860,p,fall)
 tone(t,1812*pitch,.066*vol,.064,8,p,420)
 tone(t+.003,678*pitch,.074*vol,.051,6,p,43)
 hiss(t+.009,.031,.079*vol,620,4720,p,fall)
}
function bell(t,vol=1,p=0){
 ;[1198,2858,4549,5658].forEach((f,i)=>tone(t,f,vol*[.037,.043,.013,.009][i],.61,6+i,p))
}
function thump(t,v=1,p=0,pitch=1){
 tone(t,76*pitch,.114*v,.182,6.4,p,86)
 tone(t,188*pitch,.047*v,.09,6.51,p,69)
 hiss(t,.118,.103*v,168,2375,p,fall)
 hiss(t+.005,.052,.039*v,1521,7124,p,fall)
}
function cloth(t,v=1,p=0,d=.29){
 hiss(t,d,.018*v,460,3767,p,(u,t)=>sin(u*PI)**1.51*(1+.32*sin(t*97)))
 hiss(t+.08,d*.7,.036*v,83,895,p)
}
function breath(t,d=.5,v=1){
 hiss(t,d,.038*v,322,1409,.11,(u,t)=>sin(PI*u)**1.7*(.8+.16*sin(t*37)+.12*sin(t*73)))
 hiss(t,d,.009*v,862,3201,-.09)
}
function foot(t,v=1,p=0){
 cloth(t-.14,v*.6,p,.18)
 thump(t,v*.76,p,.95+rand()*.12);thump(t+.067,v*.32,p,1.38)
 hiss(t+.022,.164,.038*v,1052,5536,p,fall)
}
function tick(t,v=1,p=0,q=1){
 tone(t,462*q,.057*v,.161,8,p,217);tone(t,1054*q,.027*v,.083,7,p,-186)
 hiss(t,.087,.087*v,518,5885,p,fall);tone(t+.028,341*q,.028*v,.102,7,p)
}
function air(a,d,v){
 for(let p of [-.73,.73]){
 let phase=rand()*5
 hiss(a,d,.038*v,36,376,p,(u,t)=>min(1,t*.88,(d-t)*1.13)*(.65+.23*cos(t*1.49+phase)+.19*sin(t*2.56+phase)))
 hiss(a,d,.007*v,181,1355,p,(u,t)=>min(1,t,(d-t)*1.5)*(.6+.26*sin(t*.94+phase)))
 }}
function metal(t,d,v=1,p=0){
 hiss(t,d,.044*v,421,4421,p,(u,t)=>sin(PI*u)*(.73+.23*sin(97*t)))
 for(let f of [211,427,859]){
 sound(t,d,.007*v,p,(a,u)=>sin(PI*u)*sin(TAU*f*a+.883*sin(22*a)+3*sin(9*a)))
 }}

// Resonansi kuningan, dua lapisan escapement, gesekan serta pemantulan ruangan.
function kring(t,g=1,p=-.25,q=1,d=2.38){
 const modes=[[789,.042,4.7],[798,.017,6],[1204,.026,6.3],[1947,.022,7],[2539,.018,9.8],[3284,.007,12],[4190,.009,18]]
 modes.forEach(([f,v,k],i)=>tone(t+.0006*i,f*q,v*g,d,k,p+.12*cos(i),0,.0019))
 hiss(t,.068,.092*g,1260,9250,p,fall)
 tone(t,380*q,.062*g,.133,8,p,197)
}
function friction(t,d,v,p){
 cloth(t,v,p,d)
 hiss(t,d,.071*v,141,888,p,(u,s)=>sin(u*PI)**1.7*(.67+.21*sin(106*s)+.12*sin(239*s)))
 for(let i=0;i<14;i++)hiss(t+d*(.1+i*.059),.044,.012*v,1722,4928,p,fall)
}
function chuff(t,v){
 breath(t,.529,v*1.21)
 hiss(t+.1,.447,.051*v,237,874,-.11)
 breath(t+.62,.331,.742*v)
}
function pulse(t,v){
 tone(t,1476,.027*v,.073,2.9,.34,0,.004)
 tone(t,2952,.011*v,.063,4,.24)
 tick(t,.31*v,.224,1.55)
}
function knock(t,v,d){
 let q=(d<0?.91:1.069)*(1+.01*rand()),p=-.249+.119*d
 tick(t,1.44*v,p,q*.81)
 tone(t,231*q,.086*v,.152,7,p,37)
 tone(t,862*q,.036*v,.12,8,p,89)
 hiss(t,.026,.156*v,952,8812,p,fall)
 tick(t+.029,.376*v,p+.22,q*1.31)
 tone(t+.012,1667*q,.0082*v,.266,7,p-.11)
}
function buzz(a,d,v){
 for(let f of [98,196,392,784])sound(a,d,.0071*v*(98/f)**.44,.16,(t,u)=>min(1,t*1.161,(d-t)*3.56)*sin(TAU*f*t+.52*sin(11*t))*(.848+.127*sin(22*t)))
}

return {sound,tone,hiss,click,bell,thump,cloth,breath,foot,tick,air,metal,kring,friction,chuff,pulse,knock,buzz,rand}}
