import {POOLS} from './scene.js'
import {wet} from './walk.js'
import {projector} from './engine.js'
const {PI,cos,sin,min,max,abs,hypot,exp}=Math
const frac=x=>x-Math.floor(x),rand=k=>frac(Math.sin(k*814.17+2.42)*772.18),tau=2*PI
let waves=[],jets=[-1e4,-1e4,-1e4],last=-1e3
export function ripple(x,z,t){waves.push([x,z,t]);if(waves.length>7)waves.shift()}
export function burst(i,t){jets[i]=t}
export function pickPool(cam,w,h,x,y){
 if(cam.y>28)return -1
 const P=projector(cam,w,h)
 for(let i=0;i<POOLS.length;i++){
  const [X,Z,a,b]=POOLS[i],d=hypot(cam.x-X,cam.z-Z)
  if(d>58)continue
  const [u,v,D,k]=P(X,.48,Z)
  if(D>.4&&abs(x-u)<k*Math.min(a,b)*.49&&y<v+k*1.18&&y>v-3.7*k)return i
 }
 return -1
}
export function fxPass(canvas,world,cam,w,h,ms,season,sky,still,force=false){
 if(!force&&ms-last<34)return
 let S=min(1.4,devicePixelRatio||1,1700/w,1500/h),W=Math.round(w*S),H=Math.round(h*S)
 const c=canvas.getContext('2d')
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 else c.clearRect(0,0,W,H)
 last=ms
 const P=projector(cam,W,H),t=ms/1000
 waves=waves.filter(p=>t-p[2]<2.25)
 for(let [X,Z,start] of waves){
  const a=t-start,[u,v,D,k]=P(X,-.59,Z)
  if(D<.35)continue
  for(let i=0;i<4;i++){
   let r=(a-i*.154)*1.82
   if(r<.03)continue
   c.beginPath()
   let up=true
   for(let j=0;j<=72;j++){
    let angle=j/72*tau,R=r+.015*sin(angle*7+t*7),x=X+R*cos(angle),z=Z+R*sin(angle)
    if(!wet(world,x,z)){up=true;continue}
    let [p,q,d]=P(x,-.58,z)
    if(d<.25){up=true;continue}
    if(up)c.moveTo(p,q);else c.lineTo(p,q);up=false
   }
   c.globalAlpha=max(0,1-a/2.25)**1.2
   c.strokeStyle='#005072a6';c.lineWidth=max(2.2,min(k*.08,6));c.stroke()
   c.strokeStyle=sky?'#ffefbc':'#ecffff';c.lineWidth=max(1,min(k*.044,3));c.stroke()
  }
  if(a<.66)for(let j=0;j<20;j++){
   let v=2.1+rand(j)*1.1,y=a*v-4.91*a*a
   if(y<0)continue
   let [p,q,d]=P(X+a*1.3*cos(j*2.4),y-.58,Z+a*1.3*sin(j*2.4))
   if(d>.2){c.fillStyle='#d4ffff';c.fillRect(p,q,min(4,k*.045),min(7,k*.08))}
  }
  c.globalAlpha=1
 }
 const time=still?2.31:t
 for(let f=0;f<POOLS.length;f++){
  const [X,Z]=POOLS[f],dist=hypot(cam.x-X,cam.z-Z)
  if(dist>58||cam.y>28)continue
  const [sx,sy,sz,k]=P(X,.35,Z)
  if(sz<.58||sx<-k*7||sx>W+7*k)continue
  const life=t-jets[f],amp=life<3.5?min(1,life*5,(3.5-life)*1.6):0
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   let x=X+i*2.61,z=Z+j*2.2,height=(1.96-.55*(abs(i)+abs(j))+.23*sin(time*2+j+i)+amp*2.5),n=5
   let [u,v,d,scale]=P(x,.36,z)
   if(d<1||u<-scale||u>W+scale)continue
   // Concentric surface ripples follow each nozzle.
   for(let ring=0;ring<3;ring++){
    const phase=frac(time*.74+ring/3+i*.15+j*.09)
    c.beginPath()
    for(let b=0;b<=28;b++){
     let a=b*tau/28,r=(.43+phase*.83)*(1+.055*cos(a*4+time))
     let [mx,my]=P(x+r*cos(a),.339,z+r*sin(a))
     if(b===0)c.moveTo(mx,my);else c.lineTo(mx,my)
    }
    c.strokeStyle=sky===1?'#ffe4bf':'#d5faff';c.lineWidth=max(.8,min(2,scale*.035));c.globalAlpha=.58*(1-phase);c.stroke()
   }
   c.globalAlpha=1
   for(let s=0;s<n;s++){
    let az=tau*s/n+sin(time*1.2+j)*.55
    let radius=.31+.07*sin(time*2+s)
    let [a,b]=P(x+cos(az)*radius,height+.34,z+sin(az)*radius),[c1,c2]=P(x+cos(az)*radius*2,.36,z+sin(az)*radius*2)
    c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(a,2*b-v,c1,c2)
    c.lineWidth=min(8,max(.75,scale*.056))
    c.strokeStyle=sky===2?'#84eeff6c':sky===1?'#ffe0ab65':'#a7eaff6e';c.stroke()
    c.lineWidth=max(.38,min(2.5,scale*.019));c.strokeStyle='#ffffff90';c.stroke()
    c.fillStyle=sky===2?'#99edffbd':'#ffffffe8'
    for(let p=0;p<11;p++){
     let a=frac(rand(p+s*14)+time*.8),r=a*(radius*2+.42*rand(23*s+p)),[u1,v1]=P(x+cos(az)*r,.36+height*4*a*(1-a)*(.87+.23*rand(p+1)),z+sin(az)*r)
     let size=min(3.5,max(.8,scale*.024))
     c.fillRect(u1,v1,size,size*1.4)
    }
   }
  }
 }
 if(still||cam.y>23)return
 // Local petals, falling leaves, snow or summer fireflies. Particles remain
 // in a small 3D volume around the viewer and move with the breeze.
 const count=[73,sky===0?0:54,42,405][season]
 const colors=[['#ffbbcb','#fff1f5','#ff91ab'],['#ffef98','#e3ff83'],['#f8bd51','#e37534','#fab33b'],['#f2faff']][season]
 for(let i=0;i<count;i++){
  let q=rand(9*i),a=t*.73+q*35,v=.48+q*.77,drift=season===1?.08:.54,fall=season===1?0:season===3?.525:.365
  let x=(frac(rand(i*9+1)+t*drift*.03)-.5)*25+.22*sin(a*2)
  let z=(frac(rand(i*9+2)+t*.002)-.5)*25+.3*cos(a*2)
  let y=frac(rand(i*9+3)-t*fall*v/7)*(season===1?2.5:7)+.3+.14*sin(a*1.44)
  let [u,o,d,k]=P(cam.x+x,y,cam.z+z)
  if(d<1.1||u<-10||u>W+10||o<-10||o>H+10)continue
  let r=max(.65,min(season===3?3:8,k*(season===3?.009:season===1?.015:.035)*v))
  c.fillStyle=colors[i%colors.length];c.globalAlpha=min(1,y-.2,(d-1)*.7,1.5-d/10)*(season===1?.65+.35*sin(a*2):sky===2?.48:.83)
  if(season===1){c.shadowColor='#ffd857';c.shadowBlur=10}
  c.beginPath();c.ellipse(u,o,r,season===3||season===1?r:r*(.18+.41*abs(sin(a*3))),a,0,tau);c.fill()
 }
 c.globalAlpha=1;c.shadowBlur=0
}
