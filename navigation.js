// Screen-space controls are shared by mouse, pen and touch.
// The primary drag grabs the scene. A modifier or secondary button turns the camera.
import {canWalk,stops,WP} from './scene.js'
import {focal} from './engine.js'
const {abs,sin,cos,tan,exp,max,min,PI,hypot,sqrt,atan,atan2}=Math
const clamp=(x,l,h)=>min(h,max(l,x))
export const qualityNames=['流畅','高清','超清']
// Decide once on entry so rotation, resizing and switching landmarks do not
// undo a visitor's choice. A narrow mouse window is still a desktop.
export function entryDefaults(device,coarse,fine,saved){
 const touch=coarse||(!fine&&device.maxTouchPoints>0)
 const limited=device.deviceMemory<=4||device.hardwareConcurrency<=4
 const quality=saved!=null&&/^[0-2]$/.test(saved)?Number(saved):touch||!limited?1:0
 return {touch,quality}
}
export function viewportSize(w,h,dpr,webgl,level,active=false,photo=false){
 const desktop=w>=980||w*h>930000, long=max(w,h)
 let area,ratio
 if(photo){
  ratio=(desktop?3840:2880)/long
  area=desktop?8400000:5000000
 }else if(webgl){
  // Stable native retina geometry in motion. Do not switch framebuffer
  // resolution on pointer down or while changing the angle.
  area=(desktop?[2220000,7150000,8840000]:[1510000,3280000,5100000])[level]
  ratio=level===0?min(dpr,1.15):level===1?clamp(dpr,1.65,2.45):max(2.25,dpr)
 }else{
  // Retain one grid and one material pass across a gesture and the rest frame.
  area=[1220000,3010000,6100000][level]
  ratio=[1.15,1.8,2.4][level]
 }
 const s=min(ratio,sqrt(area/(w*h)),(photo?3840:level>=1?3840:3000)/long)
 return [max(1,Math.round(w*s)),max(1,Math.round(h*s))]
}

// A non-pressed trackpad sweep generates wheel events, independently of pointer drags.
// Decide once per burst so a small vertical tail cannot zoom after turning.
export function wheelGesture(){
 let axis='',last=-Infinity,x=0,y=0
 function reset(){axis='';last=-Infinity;x=0;y=0}
 function read(event,now){
  const unit=event.deltaMode===1?17:event.deltaMode===2?360:1
  const dx=event.deltaX*unit,dy=event.deltaY*unit
  if(event.ctrlKey){
   reset()
   return dy?{kind:'pinch',amount:dy}:null
  }
  if(now-last>165||now<last)reset()
  last=now
  if(!axis){
   x+=dx;y+=dy
   if(max(abs(x),abs(y))<3)return null
   axis=abs(x)>=abs(y)?'turn':'zoom'
   const amount=axis==='turn'?x:y
   x=y=0
   return {kind:axis,amount}
  }
  const amount=axis==='turn'?dx:dy
  return amount?{kind:axis,amount}:null
 }
 return {read,reset}
}

export function groundPoint(cam,w,h,x,y){
 const f=focal(cam,w,h),u=(x-w*.5)/f,v=(h*.5-y)/f
 const cp=cos(cam.pitch),sp=sin(cam.pitch),dy=sp+v*cp,forward=cp-v*sp
 if(dy>=-.045)return null
 const t=-cam.y/dy
 return [cam.x+(sin(cam.yaw)*forward+cos(cam.yaw)*u)*t,cam.z+(-cos(cam.yaw)*forward+sin(cam.yaw)*u)*t]
}
export function aerialDelta(cam,w,h,x,y,X,Y,dist){
 let a=groundPoint(cam,w,h,x,y),b=groundPoint(cam,w,h,X,Y)
 let s=dist/focal(cam,w,h),right=(x-X)*s,forward=(Y-y)*s/max(.36,-sin(cam.pitch))
 let dx=right*cos(cam.yaw)+forward*sin(cam.yaw),dz=right*sin(cam.yaw)-forward*cos(cam.yaw)
 if(a&&b&&hypot(a[0]-b[0],a[1]-b[1])<3*hypot(dx,dz))
  return [a[0]-b[0],a[1]-b[1]]
 return [dx,dz]
}
export function dragTurns(turnMode,button,shift=false,control=false){
 return (button!==0||shift||control)?!turnMode:turnMode
}
export function grab(cam,w,h,dx,dy){
 return slide(cam,w,h,-dx,-dy)
}
export function slide(cam,w,h,dx,dy){
 let d=clamp(35/focal(cam,w,h),.015,.148)
 let sx=dx*d,sz=-dy*d*1.48
 return [sx*cos(cam.yaw)+sz*sin(cam.yaw),sx*sin(cam.yaw)-sz*cos(cam.yaw)]
}
export function nextFov(fov,logScale){
 return clamp(360/PI*atan(tan(fov*PI/360)*exp(logScale)),17,96)
}
export function pair(points){
 const [a,b]=points.values()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:hypot(a.x-b.x,a.y-b.y),angle:atan2(b.y-a.y,b.x-a.x)}
}
// A route can start after a glide over the lake. Approach a nearby dry deck
// before switching back to the walking planner, without teleporting on screen.
export function landing(world,x,z){
 if(canWalk(world,x,z,.31))return [x,z]
 let best=null,dist=1000
 const tryPoint=(a,b)=>{
  let L=hypot(x-a,z-b)
  if(L>=dist||!canWalk(world,a,b,.32))return
  const n=Math.ceil(L/.26)
  for(let i=1;i<n;i++)if(!canWalk(world,x+(a-x)*i/n,z+(b-z)*i/n,.18,true))return
  best=[a,b];dist=L
 }
 for(let [X,Z,W,D] of world.bridges)tryPoint(clamp(x,X-W/2+.43,X+W/2-.43),clamp(z,Z-D/2+.43,Z+D/2-.43))
 for(let radius=.48;radius<min(dist,65);radius+=.75)for(let j=0;j<32;j++){
  let a=j*PI/16;tryPoint(x+cos(a)*radius,z+sin(a)*radius)
 }
 return best
}

// Distances are in metres. Keep each focus on the architecture, independent
// of the observer's position. The pavilion can be explored closer to water.
const landmarks=[
 [WP[0],2.48,WP[1],35,48],[102,10,54,136,60],[-42,9,63,121,62],
 [68,8,170,122,61],[130,10,61,123,62],[283,13,102,86,60],
 [362,13.1,181,51,54],[345,9,30,108,60],[480,10,25,131,60],
 [314,1,59,116,60],[302,8,-25,57,61],[501,1,-80,130,60],
 [411,4.2,177,46,60],[209,8,164,78,60],[414,10,103,71,60]]
export function inspection(i,aspect=1.6){
 const [x,y,z,r,fov]=landmarks[i],stop=stops[i]
 let yaw=atan2(x-stop.pos[0],stop.pos[2]-z),pitch=i===0?-.26:i===11?-.74:-.41
 let radius=r*clamp(1.12/aspect,1,1.42)
 return {x:x-sin(yaw)*cos(pitch)*radius,y:y-sin(pitch)*radius,z:z+cos(yaw)*cos(pitch)*radius,yaw,pitch,fov}
}
export const focusHeight=i=>landmarks[i][1]
export const minOrbit=i=>i===0?16:i===6?20:i===12?29:landmarks[i][3]*.6
export function turn(cam,w,h,dx,dy,air=false,inspect=false){
 // A horizontal swipe across a phone screen turns a little over 100 degrees.
 // Zoom reduces sensitivity for fine control over a distant detail.
 const zoom=clamp(tan(cam.fov*PI/360)/.46,.43,1.12)
 const speed=PI/max(300,min(w,h*1.45))*(air?1.12:.65*zoom)
 return {yaw:cam.yaw+dx*speed,pitch:clamp(cam.pitch-dy*speed*(air?.6:.82),air?-1.51:-1.46,air?(inspect?-.054:-.245):1.46)}
}
