import {palette} from './seasons.js'
import {build,stops} from './scene.js'
import {inflateSync} from 'three/addons/libs/fflate.module.js'
import {probes} from './probes.js'
const atlasWidth=640,atlasHeight=1920
export function reflectionPixels(g){
 return new Uint8Array(g.memory.buffer,g.environment(),atlasWidth*atlasHeight*4)
}
export function fullReflections(g,compressed){
 const rgba=inflateSync(new Uint8Array(compressed))
 if(rgba.length!==atlasWidth*atlasHeight*4)throw Error('Invalid reflection data')
 reflectionPixels(g).set(rgba)
 return rgba
}
export function mount(world,bin,useProbes=true){
 let g=new WebAssembly.Instance(new WebAssembly.Module(bin),{env:{abort(){throw Error('render')}}}).exports
 let count=world.batches.reduce((a,b)=>a+b.d.length/13,0)
 let ptr=g.allocate(world.batches.length,count)
 if(useProbes){
  const data=reflectionPixels(g)
  const raw=atob(probes),bytes=new Uint8Array(raw.length)
  for(let i=0;i<bytes.length;i++) bytes[i]=raw.charCodeAt(i)
  const rgba=inflateSync(bytes)
  if(rgba.length===data.length)data.set(rgba)
  else{
   // The initial browser bundle contains a box-filtered miniature of every tile.
   const step=Math.sqrt(data.length/rgba.length),w=atlasWidth/step
   if(!Number.isInteger(step)||160%step)throw Error('Invalid preview')
   const src=new Uint32Array(rgba.buffer,rgba.byteOffset,rgba.length/4)
   const out=new Uint32Array(data.buffer,data.byteOffset,data.length/4)
   for(let y=0;y<atlasHeight;y+=step){
    const start=y*atlasWidth
    for(let x=0,p=y/step*w;x<atlasWidth;x+=step)out.fill(src[p++],start+x,start+x+step)
    for(let dy=1;dy<step;dy++)out.copyWithin(start+dy*atlasWidth,start,start+atlasWidth)
   }
  }
 }
 let m=new Float32Array(g.memory.buffer),mm=new Uint32Array(g.memory.buffer)
 let off=ptr/4,q=off+world.batches.length*8,first=q
 for(const b of world.batches){
  mm[off]=q*4;m.set(b.d,q)
  for(let j=0;j<b.d.length;j+=13)mm[q+j+9]=b.d[j+9]
  q+=b.d.length;mm[off+1]=q*4
  let v=b.hi.map((e,i)=>e-b.lo[i])
  for(let j=0;j<3;j++)m[off+2+j]=(b.lo[j]+b.hi[j])*.5
  m[off+5]=Math.hypot(...v)*.5;m[off+6]=b.near;m[off+7]=b.far;off+=8
 }
 world.rasterLayout={colorStart:first+9,n:world.batches.length,count}
 const apply=palette(g.memory.buffer,first+9,q)
 world.recolor=s=>apply(g.memory.buffer,s)
 g.lightmap()
 return g
}
export function fromTo(pos,look,fov=52){
 let [x,y,z]=pos,u=look[0]-x,v=look[1]-y,w=look[2]-z
 return {x,y,z,yaw:Math.atan2(u,-w),pitch:Math.atan2(v,Math.hypot(u,w)),fov}
}
export function view(i){let s=stops[i];return fromTo(s.pos,s.look,s.fov)}
export function aerial(i=0){
 let [x,z]=stops[i].anchor
 if(i===0)return fromTo([-28,86,120],[9,0,23],51)
 if(i===11)return fromTo([421,122,59],[501,0,-68],57)
 if(i===6)return fromTo([370,115,314],[360,0,121],52)
 return fromTo([x+66,83,z+92],[x,3,z],54)
}
export function focal(cam,w,h){return h*.5/Math.tan(cam.fov*Math.PI/360)}
export function projector(cam,w,h){
 let F=focal(cam,w,h),c=Math.cos(cam.yaw),s=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch)
 return (X,Y,Z)=>{let x=X-cam.x,y=Y-cam.y,z=Z-cam.z,d=s*x-c*z,D=d*cp+y*sp,k=F/D
 return [w/2+k*(c*x+s*z),h/2-k*(cp*y-sp*d),D,k]}
}
export function draw(g,cam,w,h,gold=0,night=0,t=0,low=0,shimmer=false){
 let ptr=g.resize(w,h)
 if(shimmer)g.shimmer(t)
 else g.render(cam.x,cam.y,cam.z,cam.yaw,cam.pitch,focal(cam,w,h),gold,night,t,low)
 return new Uint8ClampedArray(g.memory.buffer,ptr,w*h*4)
}

