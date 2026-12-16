// Smoke tests for the two rendering paths and the principal walking route.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {route,volumes,pickRay} from './walk.js'
import {entryDefaults,wheelGesture,viewportSize,groundPoint,aerialDelta,landing,slide,grab,dragTurns,nextFov,pair,turn,inspection,focusHeight,minOrbit} from "./navigation.js"
import {build,canWalk,stops,WP} from './scene.js'
import {mount,view,aerial,draw,projector,focal,fullReflections,reflectionPixels} from './engine.js'
import {arrivalCamera} from './arrival.js'
import {packGeometry,selectRanges} from './gpu.js'

// Fresh touch visits start in HD and turn in place, even on four-core phones.
const phone={hardwareConcurrency:4,deviceMemory:4,maxTouchPoints:5}
assert.deepEqual(entryDefaults(phone,true,false,null),{touch:true,quality:1})
assert.deepEqual(entryDefaults(phone,false,false,undefined),{touch:true,quality:1})
assert.deepEqual(entryDefaults(phone,true,false,'invalid'),{touch:true,quality:1})
for(const level of ['0','1','2']){
 assert.deepEqual(entryDefaults(phone,true,false,level),{touch:true,quality:Number(level)})
}
assert.deepEqual(entryDefaults(phone,false,true,null),{touch:false,quality:0})
assert.deepEqual(entryDefaults({hardwareConcurrency:8},false,true,null),{touch:false,quality:1})
assert.equal(dragTurns(entryDefaults(phone,true,false,null).touch,0),true)
assert.equal(dragTurns(entryDefaults(phone,false,true,null).touch,0),false)

// A real trackpad burst can begin and end with a small diagonal component.
const input=wheelGesture()
assert.equal(input.read({deltaX:0,deltaY:.8},100),null)
assert.deepEqual(input.read({deltaX:9,deltaY:2},110),{kind:'turn',amount:9})
assert.deepEqual(input.read({deltaX:-7,deltaY:3},130),{kind:'turn',amount:-7})
assert.equal(input.read({deltaX:0,deltaY:2},160),null)
assert.deepEqual(input.read({deltaX:0,deltaY:-1,deltaMode:1},400),{kind:'zoom',amount:-17})
assert.deepEqual(input.read({deltaX:30,deltaY:-6,ctrlKey:true},410),{kind:'pinch',amount:-6})
assert.deepEqual(input.read({deltaX:45,deltaY:0},490),{kind:'turn',amount:45})
// The camera must descend continuously with the landmark in frame, finishing
// at exactly the existing viewpoint. Check portrait and landscape projections.
for(const [width,height] of [[390,844],[320,568],[844,390],[768,1024],[1366,768],[1440,900],[1920,1080],[2560,1080],[3440,1440]]){
 const end=width<height?{...view(0),x:11.9,y:1.88,z:1.24,fov:77}:view(0)
 if(width/height>2)end.fov=Math.max(33,end.fov-4)
 let lastHeight=Infinity
 for(let step=0;step<=100;step++){
  const cam=arrivalCamera(end,width/height,step/100)
  assert(Object.values(cam).every(Number.isFinite))
  assert(cam.y<=lastHeight&&cam.y>=end.y)
  if(step===0)assert(cam.y>300)
  if(step===100)assert.deepEqual(cam,end)
  const [x,y,d]=projector(cam,width,height)(WP[0],4,WP[1])
  assert(d>0&&x>width*.1&&x<width*.9&&y>height*.12&&y<height*.88)
  lastHeight=cam.y
 }
}
const world=build()
const g=mount(world,fs.readFileSync('dist/lake.wasm'))
// The deferred browser asset must restore exactly the original baked reflections.
const originalAtlas=reflectionPixels(g).slice()
reflectionPixels(g).fill(0)
fullReflections(g,fs.readFileSync('dist/reflections.bin'))
assert.equal(Buffer.compare(originalAtlas,reflectionPixels(g)),0)
const {vbo,groups,windows}=packGeometry(world)
assert.equal(vbo.byteLength,world.batches.reduce((s,b)=>s+b.d.length/13*60,0))
const w=260,h=144
for(let i=0;i<stops.length;i++){
 let s=stops[i],cam=view(i)
 assert.ok(canWalk(world,cam.x,cam.z),'Blocked viewpoint '+s.id)
 let [u,v,d]=projector(cam,w,h)(...s.look)
 assert.ok(Math.abs(u-w/2)<.001&&Math.abs(v-h/2)<.001&&d>0)
 for(let c of [cam,aerial(i),inspection(i)]){
  let img=draw(g,c,w,h,i%3===1?1:0,i%3===2?1:0,1.1,1)
  assert.equal(img.length,w*h*4)
  assert.ok(new Set(new Uint32Array(img.buffer,img.byteOffset,w*h)).size>100,'Empty render '+s.id)
  let num=0,focus=focal(c,w,h)
  for(let group of [groups,windows])for(let m of [-1,1])selectRanges(group,c,focus*2/w,focus*2/h,m,(first,n)=>{
   assert.ok(first>=0&&n>0&&(first+n)*20<=vbo.byteLength);num+=n
  })
  assert.ok(num>300)
 }
}
for(let x=-12;x<=0;x+=.1)assert.ok(canWalk(world,x,34.7))
for(let z=34.7;z>=-28;z-=.1)assert.ok(canWalk(world,0,z))
for(let j=-12;j<=12;j++)for(let k=-269;k<=346;k++)assert.ok(canWalk(world,j/12,k/10),'Bridge clearance at '+[j/12,k/10])
for(let z=34.8;z<45.1;z+=.03)assert.ok(canWalk(world,WP[0],z))
assert.ok(WP[0]>0 && WP[1]>36.8&&WP[1]<48)
assert.ok(!canWalk(world,6,38.5),"The glass walls are solid")
assert.ok(!canWalk(world,11,21.5)&&canWalk(world,11,21.5,.21,true))
assert.ok(!canWalk(world,285,84,.21,true))
assert.ok(route(world,...stops[0].pos.filter((x,j)=>j!==1),...WP))
for(let [x,z] of [[10,13],[9,19],[13,29],[30,22],[31,68],[40,114]]){
 const l=landing(world,x,z)
 assert.ok(l&&canWalk(world,...l)&&route(world,...l,...WP),'shore from '+[x,z])
}
for(let [W,H,dpr] of [[1710,930,2],[1440,900,2],[390,844,3],[1920,1080,1]]){
 for(let quality of [0,1,2]){
  let sz=viewportSize(W,H,dpr,true,quality,true)
  assert.deepEqual(sz,viewportSize(W,H,dpr,true,quality,false))
  assert.deepEqual(viewportSize(W,H,dpr,false,quality,true),viewportSize(W,H,dpr,false,quality,false))
  if(quality===1)assert.ok(sz[0]>=W&&sz[1]>=H)
 }
 for(let i=0;i<stops.length;i++){
  const cam=view(i),origin={...cam}
  const change=turn(cam,W,H,.28*W,-.12*H)
  assert.ok(change.yaw>cam.yaw&&change.pitch>cam.pitch)
  assert.deepEqual({...cam,...change,x:cam.x,y:cam.y,z:cam.z},{...origin,...change})
  const back=turn({...cam,...change},W,H,-.28*W,.12*H)
  assert.ok(Math.abs(back.yaw-cam.yaw)<1e-6&&Math.abs(back.pitch-cam.pitch)<1e-6)
  const look=inspection(i,W/H),y=focusHeight(i),r=(y-look.y)/Math.sin(look.pitch)
  assert.ok(r>=minOrbit(i)&&look.y>y)
  const R=r*Math.cos(look.pitch),x=look.x+Math.sin(look.yaw)*R,z=look.z-Math.cos(look.yaw)*R
  if(!i)assert.ok(Math.hypot(x-WP[0],z-WP[1])<1e-5)
  for(const dx of [-2,-.2,.33,1,3]){
   let {yaw}=turn(look,W,H,W*dx,0,true,true)
   const rotated={...look,yaw,x:x-R*Math.sin(yaw),z:z+R*Math.cos(yaw)}
   const [u,v,dist]=projector(rotated,W,H)(x,y,z)
   assert.ok(Math.abs(u-W/2)<1e-5&&Math.abs(v-H/2)<1e-5&&Math.abs(dist-r)<1e-5)
  }
 }
 const camera=view(0),d=slide(camera,W,H,0,-H/4)
 assert.ok(d[1]>6,'Slide advances camera')
 const [dxGrab,dzGrab]=grab(camera,W,H,80,0)
 const pt=stops[0].look
 const pos=projector({...camera,x:camera.x+dxGrab,z:camera.z+dzGrab},W,H)(...pt)
 assert.ok(pos[0]>W/2+18,'The scene follows a rightward drag')
 assert.equal(dragTurns(false,0),false)
 assert.equal(dragTurns(false,2),true)
 assert.equal(dragTurns(false,0,true),true)
 assert.equal(dragTurns(true,0),true)
 assert.equal(dragTurns(true,2),false)
 const air=aerial(0),p=groundPoint(air,W,H,85,210),[dx,dz]=aerialDelta(air,W,H,85,210,183,261,150)
 air.x+=dx;air.z+=dz
 const q=groundPoint(air,W,H,183,261)
 assert.ok(Math.hypot(q[0]-p[0],q[1]-p[1])<.0002)
}
assert.deepEqual(viewportSize(1920,1080,1,true,2),[3840,2160])
assert.ok(Math.abs(nextFov(nextFov(51,Math.log(.7)),Math.log(1/.7))-51)<.0001)
assert.equal(pair(new Map([[0,{x:5,y:10}],[1,{x:8,y:14}]])).d,5)
assert.ok(!canWalk(world,-10,18))
assert.ok(!canWalk(world,285,84))
let day=draw(g,view(0),w,h,0,0,0).slice(),evening=draw(g,view(0),w,h,1,0,0).slice(),a=draw(g,view(0),w,h,0,1,0).slice(),b=draw(g,view(0),w,h,0,1,4,0,true)
assert.ok(a.some((v,i)=>v!==b[i]))
assert.ok(day.some((v,i)=>v!==evening[i]&&v!==a[i]))
const cases=[0,1,2,3,5,6,7,8,10,12,13,14]
for(let i of cases){
 const p=stops[i],cam=view(i)
 assert.equal(pickRay(volumes(world),cam,...p.look.map((x,j)=>(x-p.pos[j])/30)),i,'Picking '+p.id)
}
const variants=[]
for(let k of [0,1,2,3]){
 world.recolor(k)
 variants.push(draw(g,view(0),w,h,0,0,0).slice())
}
for(let i=0;i<4;i++) for(let j=i+1;j<4;j++)assert.notDeepEqual(variants[i],variants[j])
assert.ok(variants[2].every((v,i)=>v===day[i]))
let routes=0
for(let a of stops)for(let b of stops){
 if(a===b)continue
 let [x,y,z]=a.pos,[X,Y,Z]=b.pos
 const path=route(world,x,z,X,Z)
 assert.ok(path && path.length,'No route from '+a.id+' to '+b.id)
 for(let [u,v] of path){
  let n=Math.ceil(Math.hypot(u-x,v-z)/.073)
  for(let k=1;k<=n;k++){
   let p=x+k/n*(u-x),q=z+k/n*(v-z)
   if(!canWalk(world,p,q)){
    assert.fail('Insufficient clearance '+[a.id,b.id,p,q])
   }
  }
  x=u;z=v
 }
 assert.ok(Math.hypot(x-X,z-Z)<.03)
 routes++
}
console.log('Passed',stops.length,'ground, orbit and aerial views,',routes,'routes, pavilion crossing, collision tests, 3 lighting states, 4 seasonal palettes, facade picking, animated reflections, mesh ranges.')

// Changing language only swaps display strings. All tour stops retain their IDs.
const {stopName,stopDescription}=await import('./locale.js')
globalThis.document={documentElement:{lang:'en'}}
for(const place of stops){
 assert.equal(stopName(place),place.en)
 assert.ok(stopDescription(place)?.length>30&&!/[\u4e00-\u9fff]/.test(stopDescription(place)),place.id)
}
document.documentElement.lang='zh-CN'
for(const place of stops){
 assert.equal(stopName(place),place.name)
 assert.equal(stopDescription(place),place.desc)
}
delete globalThis.document
