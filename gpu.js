import {palette} from './seasons.js'
import * as shaders from './shader.js'
import {focal} from './engine.js'
const {cos,sin,sqrt,abs,hypot}=Math
// Three position floats and two packed words for normals and the base colour.
export function packGeometry(world){
 const count=world.batches.reduce((t,b)=>t+b.d.length/13,0)
 let vbo=new ArrayBuffer(count*60),v=new Float32Array(vbo),u=new Uint8Array(vbo),pos=0
 let groups=[],windows=[]
 for(const pass of [false,true]){
  for(let b of world.batches){
   let a=pos/5,d=b.d
   for(let i=0;i<d.length;i+=13){
    let c=d[i+9],m=c>>>24
    if((m===10)!==pass)continue
    for(let k=0;k<9;k+=3){
     v[pos++]=d[i+k];v[pos++]=d[i+k+1];v[pos++]=d[i+k+2]
     let t=pos*4
     u[t]=Math.round(127*d[i+10]);u[t+1]=Math.round(127*d[i+11]);u[t+2]=Math.round(127*d[i+12])
     u[t+4]=c>>>16;u[t+5]=c>>>8;u[t+6]=c;u[t+7]=m;pos+=2
    }
   }
   if(a==pos/5)continue
   let mid=b.lo.map((x,i)=>(b.hi[i]+x)/2),r=hypot(...b.lo.map((x,i)=>b.hi[i]-x))/2
   ;(pass?windows:groups).push({a,n:pos/5-a,x:mid[0],y:mid[1],z:mid[2],r,near:b.near,far:b.far})
  }
 }
 return {vbo,groups,windows}
}
export function selectRanges(groups,cam,lx,ly,mirror,emit){
 let sy=sin(cam.yaw),cy=cos(cam.yaw),sp=sin(cam.pitch),cp=cos(cam.pitch),h=1/lx,v=1/ly,k=sqrt(1+h*h),l=sqrt(1+v*v)
 let first=0,len=0
 for(let b of groups){
   let x=b.x-cam.x,z=b.z-cam.z,y=(b.y+.6)*mirror-.6-cam.y
   let d=sy*x-cy*z,Z=cp*d+sp*y
   if(Z+b.r<.1||abs(cy*x+sy*z)>Z*h+b.r*k||abs(cp*y-sp*d)>Z*v+b.r*l)continue
   let dist=x*x+y*y+z*z
   if(dist>(b.r+b.far)**2||dist<b.near*b.near)continue
   if(first+len===b.a)len+=b.n
   else{if(len)emit(first,len);first=b.a;len=b.n}
 }
 if(len)emit(first,len)
}
function makeMarks(world){
 let data=[],lightOffset,canvas=document.createElement('canvas');canvas.width=1024;canvas.height=2048
 let c=canvas.getContext('2d');c.fillStyle='#123752';c.textBaseline='middle';c.textAlign='center'
 let lines=new Map(),j=0
 const corners=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]
 for(let [x,y,z,a,cn,en,len,flag] of world.signs){
  let id=lines.get(cn)
  if(id===undefined){
   id=j++;lines.set(cn,id)
   c.font='600 44px Arial, sans-serif';c.fillStyle=en?'#113552':'#fff'
   if(!flag)c.fillText(en?cn+'    '+en:cn,512,id*90+45,en?900:96)
   else{
    for(let i=0;i<cn.length;i++){
     c.save();c.translate(512+(i-2.5)*55,id*90+45);c.rotate(-Math.PI*.5);c.fillText(cn[i],0,0);c.restore()
    }
   }
  }
  for(let [s,t] of corners){
   let width=flag?330:en?944:100,r=(s-.5)*(flag?len*5:len),h=(.5-t)*(flag?len*.97:en?.66:.62)
   let u=flag?h:r,H=flag?-r:h
   data.push(x+cos(a)*u,y+H,z+sin(a)*u,.5+(s-.5)*width/1024,(id*90+13+64*t)/2048,-sin(a),cos(a),0)
  }
 }
 lightOffset=data.length/8
 for(let [x,y,z,w] of world.lights)for(let [s,t] of corners)data.push(x,y,z,s,t,0,0,w*.94)
 return {canvas,vertices:new Float32Array(data),lightOffset}
}
export function createGPU(canvas,world,g){
 const gl=canvas.getContext('webgl2',{alpha:false,powerPreference:'high-performance',antialias:false,depth:false,preserveDrawingBuffer:false})
 if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096)return null
 function program(v,f){
   let p=gl.createProgram()
   for(let [type,source] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
    let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(p,s);gl.deleteShader(s)
   }
   gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
   gl.useProgram(p)
   let out={p}
   for(let k of ['eye','rot','lens','night','gold','mirror','clockT'])out[k]=gl.getUniformLocation(p,k)
   ;['noiseTex','sh','scene','zBuffer','marks','envAtlas'].forEach((k,i)=>gl.uniform1i(gl.getUniformLocation(p,k),i))
   return out
 }
 let sky=program(shaders.screenVS,shaders.skyFS),mesh=program(shaders.meshVS,shaders.meshFS),finish=program(shaders.screenVS,shaders.finishFS),decal=program(shaders.decalVS,shaders.decalFS)
 function texture(i,linear,wrap=false){
  gl.activeTexture(gl.TEXTURE0+i)
  let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
  for(let a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,linear?gl.LINEAR:gl.NEAREST)
  for(let a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE)
  return t
 }
 texture(0,true,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,512,512,0,gl.RED,gl.UNSIGNED_BYTE,new Uint8Array(g.memory.buffer,65536,262144))
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 const reflection=texture(5,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,640,1920,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(g.memory.buffer,g.environment(),640*1920*4))
 texture(1,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.R32F,4096,2048,0,gl.RED,gl.FLOAT,new Float32Array(g.memory.buffer,327680,4096*2048))
 const {vbo,groups,windows}=packGeometry(world)
 let geomBuf
 function upload(vbo,layout,stride){
  let vao=gl.createVertexArray();gl.bindVertexArray(vao)
  let buf=gl.createBuffer();if(stride===20)geomBuf=buf;gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,vbo,gl.STATIC_DRAW)
  layout.forEach(([size,type,normalized,offset],i)=>{
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,type,normalized,stride,offset)
  })
  gl.bindVertexArray(null);return vao
 }
 const model=upload(vbo,[[3,gl.FLOAT,false,0],[3,gl.BYTE,true,12],[4,gl.UNSIGNED_BYTE,false,16]],20)
 let {canvas:atlas,vertices,lightOffset}=makeMarks(world)
 const labels=upload(vertices,[[3,gl.FLOAT,false,0],[2,gl.FLOAT,false,12],[3,gl.FLOAT,false,20]],32)
 texture(4,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 let target=gl.createFramebuffer(),w=0,h=0,rgba=texture(2,true),depth=texture(3,false)
 function resize(W,H){
  w=W;h=H
  gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
  gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null)
  gl.bindFramebuffer(gl.FRAMEBUFFER,target)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,rgba,0)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0)
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Unsupported render target')
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 }
 resize(2,2)
 if(gl.getError()!==gl.NO_ERROR)throw Error('Graphics memory not available')
 const multi=gl.getExtension('WEBGL_multi_draw'),firsts=new Int32Array(groups.length+1),counts=new Int32Array(groups.length+1)
 let n=0
 function emit(a,b){firsts[n]=a;counts[n++]=b}
 function render(cam,W,H,mode,t,waterOnly){
  if(w!==W||h!==H){resize(W,H);waterOnly=false}
  let f=focal(cam,W,H),lx=2*f/w,ly=2*f/h
  function use(item){
   gl.useProgram(item.p)
   gl.uniform3f(item.eye,cam.x,cam.y,cam.z)
   gl.uniform4f(item.rot,cos(cam.yaw),sin(cam.yaw),cos(cam.pitch),sin(cam.pitch))
   gl.uniform2f(item.lens,lx,ly)
   gl.uniform1f(item.night,mode===2?1:0);gl.uniform1f(item.gold,mode===1?1:0);gl.uniform1f(item.clockT,t)
  }
  function range(list,m){
   gl.uniform1f(mesh.mirror,m);n=0
   selectRanges(list,cam,lx,ly,m,emit)
   if(!n)return
   if(multi)multi.multiDrawArraysWEBGL(gl.TRIANGLES,firsts,0,counts,0,n)
   else for(let i=0;i<n;i++)gl.drawArrays(gl.TRIANGLES,firsts[i],counts[i])
  }
  gl.viewport(0,0,w,h)
  if(!waterOnly){
   gl.bindFramebuffer(gl.FRAMEBUFFER,target);gl.depthMask(true)
   gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST)
   use(sky);gl.drawArrays(gl.TRIANGLES,0,3)
   gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS)
   use(mesh);gl.bindVertexArray(model)
   range(groups,1)
   let mirror=cam.y>35||cam.x<192&&cam.x>-167&&cam.z<246&&cam.z>-179
   if(mirror)range(groups,-1)
   gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE)
   gl.depthMask(false)
   if(mirror)range(windows,-1)
   range(windows,1)
   use(decal);gl.bindVertexArray(labels)
   gl.drawArrays(gl.TRIANGLES,0,lightOffset)
   if(mode!==0){
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ZERO,gl.ONE)
    gl.drawArrays(gl.TRIANGLES,lightOffset,vertices.length/8-lightOffset)
   }
   gl.bindVertexArray(null);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST)
   gl.bindFramebuffer(gl.FRAMEBUFFER,null)
  }
  use(finish);gl.drawArrays(gl.TRIANGLES,0,3)
 }
 const apply=palette(vbo,4,vbo.byteLength/4,true)
 function recolor(s){apply(vbo,s);gl.bindBuffer(gl.ARRAY_BUFFER,geomBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Uint8Array(vbo))}
 function setReflections(bytes){
  gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,reflection)
  gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,640,1920,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
 }
 return {draw:render,recolor,setReflections}
}
