import {canWalk,district,lake,inside,WP} from './scene.js'
const {hypot,cos,sin,min,max,round,floor,abs}=Math
// The collision mesh and the planner use the same passability rule. Distances
// stay in ground coordinates. The grid is populated lazily as the campus is explored.
const X0=district[0],Z0=district[1],W=district[2]-X0+1,H=district[3]-Z0+1,L=W*H
const key=(x,z)=>round(x-X0)+W*round(z-Z0)
const px=i=>i%W+X0,pz=i=>floor(i/W)+Z0
class Heap{
 constructor(){this.v=[]}
 push(i,s){
  const a=this.v
  let n=a.length
  while(n>0){let p=(n-1)>>1;if(a[p][1]<=s)break;a[n]=a[p];n=p}
  a[n]=[i,s]
 }
 pop(){
  let a=this.v,r=a[0],q=a.pop(),n=0
  if(a.length){
   while(true){
    let j=n*2+1;if(j>=a.length)break
    if(j+1<a.length&&a[j+1][1]<a[j][1])j++
    if(q[1]<=a[j][1])break
    a[n]=a[j];n=j
   }
   a[n]=q
  }
  return r[0]
 }
}
function clear(world,a,b){
 let [x,z]=a,dx=b[0]-x,dz=b[1]-z,n=Math.ceil(hypot(dx,dz)/.17)
 for(let j=1;j<=n;j++)if(!canWalk(world,x+dx*j/n,z+dz*j/n,min(.31,.21+j*.023)))return false
 return true
}
function grid(world){
 const G=new Int8Array(L)
 function add([x,z,w,d,r]){
  if(r){
   const c=cos(r),s=sin(r)
   for(let i=-w*.5;i<=w*.5;i+=.85)for(let j=-d*.5;j<=d*.5;j+=.85){
    let xx=x+i*c-j*s,zz=z+i*s+j*c
    if(xx>X0&&xx<X0+W-1&&zz>Z0&&zz<Z0+H-1)G[key(xx,zz)]=-1
   }
   return
  }
  let a=max(X0,Math.ceil(x-w/2)),b=min(X0+W-1,floor(x+w/2))
  for(let t=max(Z0,Math.ceil(z-d/2));t<=min(Z0+H-1,z+d/2);t++)G.fill(-1,key(a,t),key(b,t)+1)
 }
 for(const path of [...world.paths,...world.bridges])add(path)
 return G
}
export function route(world,x,z,X,Z,tries=0){
 if(!canWalk(world,X,Z,.31))return null
 let src=[x,z],dst=[X,Z]
 if(hypot(X-x,Z-z)<95&&clear(world,src,dst))return [dst]
 const bad=world.bad||(world.bad=new Set())
 const G=world.grid||(world.grid=grid(world))
 const cost=k=>{
  if(G[k]>0)return G[k]
  let value=canWalk(world,px(k),pz(k),.31)?G[k]===-1?10:14:100
  G[k]=value
  return value
 }
 function near(x,z){
  let best=-1,score=Infinity
  for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
   let i=key(x+dx,z+dz),d=hypot(px(i)-x,pz(i)-z)
   if(d<score&&cost(i)<100&&clear(world,[x,z],[px(i),pz(i)])){best=i;score=d}
  }
  return best
 }
 const a=near(x,z),b=near(X,Z)
 if(a<0||b<0)return null
 const scores=new Float32Array(L),prev=new Int32Array(L),closed=new Uint8Array(L),todo=new Heap()
 todo.push(a,0)
 const dirs=[1,-1,-W,W,W+1,W-1,-W+1,-W-1]
 while(todo.v.length){
  let i=todo.pop();if(closed[i])continue
  if(i===b)break
  closed[i]=1
  let x1=px(i),z1=pz(i)
  for(let m=0;m<8;m++){
   let q=dirs[m],j=i+q
   if(closed[j]||cost(j)===100||bad.size&&bad.has(min(i,j)*L+max(i,j)))continue
   if(m>=4&&(cost(i+(q>0?W:-W))===100||cost(i+px(j)-x1)===100))continue
   let g=scores[i]+cost(j)*(m>=4?1.414:1)
   if(scores[j]&&g>=scores[j])continue
   let x2=px(j),z2=pz(j)
   if(!canWalk(world,(x1+x2)/2,(z1+z2)/2,.31))continue
   scores[j]=g;prev[j]=i
   let u=abs(x2-X),v=abs(z2-Z)
   todo.push(j,g+12*(max(u,v)+.414*min(u,v)))
  }
 }
 if(!prev[b]&&a!==b)return null
 let path=[dst]
 for(let i=b;i!==a;i=prev[i])path.push([px(i),pz(i)])
 path.push([px(a),pz(a)],src);path.reverse()
 let out=[]
 for(let j=0;j<path.length-1;){
  let k=min(j+40,path.length-1)
  while(k>j&&!clear(world,path[j],path[k]))k--
  if(k===j){
   if(tries>=5)return null
   const left=key(...path[j]),right=key(...path[j+1])
   bad.add(min(left,right)*L+max(left,right))
   return route(world,x,z,X,Z,tries+1)
  }
  if(hypot(path[j][0]-path[k][0],path[j][1]-path[k][1])>.02)out.push(path[k])
  j=k
 }
 return out.length?out:[dst]
}
const links={'Academic Building':[1,20],'Conference Center':[2,19],'Innovation Building':[3,18],'Library':[5,26.55],'Administration':[14,24],'Community Center':[7,25],'Sports Complex':[8,26],'Visitor Center':[12,8.8],'Student Residences':[10,24.6],'Research Institute':[13,19]}
export function volumes(world){
 let arr=world.footprints.map(([x,z,w,d,a,n])=>{
  let [i,h]=links[n]||[-2,15]
  if(i===10&&z>-116&&z< -44)h=20.7
  return {x,z,w,d,c:cos(a),s:sin(a),h,i}
 })
 arr.push({x:325,z:37.53,w:13.26,d:8.64,bottom:11,h:20.8,c:1,s:0,i:7})
 arr.push({x:WP[0],z:WP[1],w:22.9,d:10.4,h:5.08,c:1,s:0,i:0},{x:362,z:181,w:6.4,d:6.4,h:28.24,c:1,s:0,i:6})
 return arr
}
// Picking a facade uses rotated bounding boxes. A nearer facade hides a
// distant target, even when no hotspot can be selected on the closer volume.
export function pickRay(areas,eye,dx,dy,dz){
 let distance=1500,id=-1
 for(let b of areas){
  let X=eye.x-b.x,Z=eye.z-b.z
  let u=X*b.c+Z*b.s,v=Z*b.c-X*b.s
  let a=(dx*b.c+dz*b.s)||1e-9,d=(dz*b.c-dx*b.s)||1e-9
  let t=(-b.w/2-u)/a,T=(b.w/2-u)/a,q=(-b.d/2-v)/d,Q=(b.d/2-v)/d
  let y=((b.bottom||0)-eye.y)/(dy||1e-9),Y=(b.h-eye.y)/(dy||1e-9)
  let near=max(min(t,T),min(q,Q),min(y,Y)),far=min(max(t,T),max(q,Q),max(y,Y))
  if(far<near||near<.05||near>distance)continue
  id=b.i;distance=near
 }
 return id
}
export function routeLength(cam,pts){
 let d=0,x=cam.x,z=cam.z
 for(let p of pts){d+=hypot(x-p[0],z-p[1]);x=p[0];z=p[1]}
 return d
}
export function wet(world,x,z){
 return inside(lake,x,z)&&!world.bridges.some(([X,Z,w,d])=>abs(x-X)<w/2&&abs(z-Z)<d/2)
}
