// Fixed buffers and scanline renderer. All pixel arithmetic is in the display colour space.
const shW:i32=4096,shH:i32=2048
const base:i32=65536
const shadow:i32=base+262144
const envBase:i32=shadow+shW*shH*4
const mesh:i32=envBase+640*1920*4
export function environment():i32{return envBase}
const ss:f32=5.55
const lx:f32=-.928, lz:f32=.61
let buf:i32,dep:i32,fac:i32,glass:i32,back:i32,skybuf:i32
let mainStart:i32,batchN:i32
let width:i32,height:i32,nPix:i32
let W:f32,H:f32,fw:f32,fx:f32,fy:f32
let camX:f32,camY:f32,camZ:f32
let cy:f32,sy:f32,cp:f32,sp:f32
let ix:f32,iy:f32,iz:f32,vy:f32,vz:f32
let moon:f32=0,evening:f32=0,time:f32=0
let mirror:f32=1,low:i32=0
let sunR:f32=0,sunG:f32=0,sunB:f32=0
let sr:f32=0,sg:f32=0,sb:f32=0
let rasterWidth:i32,rasterHeight:i32,rasterZ:i32,rasterId:i32
const CLIP:f32=.11
@inline function f(a:i32):f32{return <f32>a}
@inline function int(a:f32):i32{return <i32>a}
@inline function sat(a:f32):f32{return Mathf.max(0,Mathf.min(1,a))}
@inline function mix(a:f32,b:f32,u:f32):f32{return a+u*(b-a)}
@inline function sq(a:f32):f32{return a*a}
@inline function grad(a:f32):f32{return a*a*(3-2*a)}
@inline function fract(a:f32):f32{return a-Mathf.floor(a)}
@inline function red(c:i32):f32{return f(c&255)}
@inline function green(c:i32):f32{return f((c>>8)&255)}
@inline function blue(c:i32):f32{return f((c>>16)&255)}
@inline function pack(r:f32,g:f32,b:f32):i32{return int(Mathf.max(0,Mathf.min(255,r))) | (int(Mathf.max(0,Mathf.min(255,g)))<<8) | (int(Mathf.max(0,Mathf.min(255,b)))<<16) | 0xff000000}
@inline function nz(x:i32,y:i32):f32{return f(load<u8>(base+((y&511)<<9)+(x&511)))*.00392157}
function noise(x:f32,y:f32):f32{
 let X=int(Mathf.floor(x)),Y=int(Mathf.floor(y)),u=grad(x-f(X)),v=grad(y-f(Y))
 return mix(mix(nz(X,Y),nz(X+1,Y),u),mix(nz(X,Y+1),nz(X+1,Y+1),u),v)
}
export function allocate(groups:i32,triangles:i32):i32{
 batchN=groups;mainStart=mesh+groups*32
 buf=mainStart+triangles*52
 let req=(buf>>>16)+1
 if(memory.size()<req)memory.grow(req-memory.size())
 let seed:i32=914
 for(let j:i32=0;j<262144;j++){seed=seed*1664525+1013904223;store<u8>(base+j,<u8>(seed>>>24))}
 return mesh
}
export function resize(w:i32,h:i32):i32{
 width=w;height=h;nPix=w*h;W=f(w);H=f(h);fx=W*.5;fy=H*.5
 dep=buf+nPix*4;fac=dep+nPix*4;glass=fac+nPix*4;back=glass+nPix*4;skybuf=back+nPix*4
 let req=((skybuf+nPix*4)>>>16)+1
 if(memory.size()<req)memory.grow(req-memory.size())
 return buf
}
@inline function swapRound(a:f32):i32{return int(Mathf.ceil(a-.5))}
function triangle(ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,cx:f32,cyy:f32,cz:f32,id:i32):void{
 if((ay<.5&&by<.5&&cyy<.5)||(ax<.5&&bx<.5&&cx<.5)||(ax>f(rasterWidth)&&bx>f(rasterWidth)&&cx>f(rasterWidth))||(ay>f(rasterHeight)&&by>f(rasterHeight)&&cyy>f(rasterHeight)))return
 let t:f32
 if(ay>by){t=ay;ay=by;by=t;t=ax;ax=bx;bx=t;t=az;az=bz;bz=t}
 if(by>cyy){t=by;by=cyy;cyy=t;t=bx;bx=cx;cx=t;t=bz;bz=cz;cz=t}
 if(ay>by){t=ay;ay=by;by=t;t=ax;ax=bx;bx=t;t=az;az=bz;bz=t}
 let I=max<i32>(0,swapRound(ay)),J=min<i32>(rasterHeight,swapRound(cyy))
 if(I>=J)return
 let ac:f32=(cx-ax)/(cyy-ay),bc:f32=by<cyy?(cx-bx)/(cyy-by):0,ab:f32=ay<by?(bx-ax)/(by-ay):0
 let dz:f32=(cz-az)/(cyy-ay),span:f32=bx-ax-(by-ay)*ac
 if(Mathf.abs(span)<.00001)return
 let dx:f32=(bz-az-dz*(by-ay))/span
 for(let y=I;y<J;y++){
   let yc=f(y)+.5,xx=yc<by?ax+(yc-ay)*ab:bx+(yc-by)*bc
   let startX:f32=ax+ac*(yc-ay),startZ:f32=az+dz*(yc-ay)
   let a=max<i32>(0,swapRound(Mathf.min(startX,xx))),b=min<i32>(rasterWidth,swapRound(Mathf.max(startX,xx)))
   let Z=startZ+dx*(f(a)+.5-startX),p=(y*rasterWidth+a)<<2,end=p+((b-a)<<2)
   if(rasterId==0){
    for(;p<end;p+=4){if(Z>load<f32>(rasterZ+p))store<f32>(rasterZ+p,Z);Z+=dx}
   }else if(low==0&&load<u8>(id+39)==24){
    // World-locked foliage cutouts stay stable during camera motion.
    let vc:f32=(fy-f(y)-.5)/fw,df:f32=cp-sp*vc,dy:f32=sp+cp*vc
    for(;p<end;p+=4){
     if(Z>load<f32>(rasterZ+p)){
      let U:f32=(f((p>>2)-y*width)+.5-fx)/fw
      let X:f32=camX+(sy*df+cy*U)/Z,Y:f32=(camY+.6+dy/Z)*mirror-.6,C:f32=camZ+(-cy*df+sy*U)/Z
      let u:f32=X*1.5+C*.71+Y*.17,v:f32=Y*2.1-C*.82
      if(.52*noise(u*2,v*2)+.28*noise(u*6,v*6)+.2*nz(int(u*18),int(v*19))>.405){
       store<f32>(rasterZ+p,Z);store<i32>(rasterId+p,id)
      }
     }
     Z+=dx
    }
   }else{
    for(;p<end;p+=4){if(Z>load<f32>(rasterZ+p)){store<f32>(rasterZ+p,Z);store<i32>(rasterId+p,id)}Z+=dx}
   }
 }
}
@inline function shadowX(x:f32,y:f32):f32{return (x-lx*y+150)*ss}
@inline function shadowZ(z:f32,y:f32):f32{return (z-lz*y+145)*ss}
export function lightmap():void{
 rasterWidth=shW;rasterHeight=shH;rasterZ=shadow;rasterId=0
 memory.fill(shadow,0,shW*shH*4)
 for(let b=mesh;b<mainStart;b+=32){
  if(load<f32>(b+24)>0)continue
  let end=load<i32>(b+4)
  for(let p=load<i32>(b);p<end;p+=52){
   let m=load<i32>(p+36)>>>24
   if(m==10||m==5||m==14)continue
   let ay=load<f32>(p+4),by=load<f32>(p+16),cyy=load<f32>(p+28)
   if(ay<.19&&by<.19&&cyy<.19)continue
   triangle(shadowX(load<f32>(p),ay),shadowZ(load<f32>(p+8),ay),ay,shadowX(load<f32>(p+12),by),shadowZ(load<f32>(p+20),by),by,shadowX(load<f32>(p+24),cyy),shadowZ(load<f32>(p+32),cyy),cyy,0)
  }
 }
}
@inline function sampleSh(p:i32,y:f32):f32{return sat((load<f32>(p+shadow)-y)*3.7)}
@inline function shadeX(x:f32,y:f32,z:f32):f32{
 let u=shadowX(x,y)-.5,v=shadowZ(z,y)-.5
 if(u<1||v<1||u>4093||v>2045)return 1
 let X=int(u),Z=int(v),p=(X+Z*shW)*4
 u-=f(X);v-=f(Z);y+=.13
 return 1-mix(mix(sampleSh(p,y),sampleSh(p+4,y),u),mix(sampleSh(p+shW*4,y),sampleSh(p+shW*4+4,y),u),v)
}
@inline function project(ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,cx:f32,cyy:f32,cz:f32,t:i32):void{
 az=1/az;bz=1/bz;cz=1/cz
 triangle(fx+ax*az,fy+ay*az,az,fx+bx*bz,fy+by*bz,bz,fx+cx*cz,fy+cyy*cz,cz,t)
}
// Clip against the near plane before perspective division.
function clipped(ax:f32,ay:f32,az:f32,bx:f32,by:f32,bz:f32,cx:f32,cyy:f32,cz:f32,t:i32):void{
 if(az<=CLIP&&bz<=CLIP&&cz<=CLIP)return
 if((az>CLIP)==(bz>CLIP)){
   clipped(cx,cyy,cz,ax,ay,az,bx,by,bz,t);return
 }
 if((az>CLIP)==(cz>CLIP)){
   clipped(bx,by,bz,cx,cyy,cz,ax,ay,az,t);return
 }
 let u=(CLIP-az)/(bz-az),v=(CLIP-az)/(cz-az)
 let x=mix(ax,bx,u),y=mix(ay,by,u),xx=mix(ax,cx,v),yy=mix(ay,cyy,v)
 if(az>CLIP)project(ax,ay,az,x,y,CLIP,xx,yy,CLIP,t)
 else{project(bx,by,bz,cx,cyy,cz,x,y,CLIP,t);project(x,y,CLIP,xx,yy,CLIP,cx,cyy,cz,t)}
}
function drawBatch(p:i32,end:i32):void{
 let x0:f32,y0:f32,z0:f32,x1:f32,y1:f32,z1:f32,x2:f32,y2:f32,z2:f32
 for(;p<end;p+=52){
  let m=load<i32>(p+36)>>>24
  if(low==1&&m==24)continue
  if(mirror<0&&(m==5||m==7||m==8||m==11))continue
  let x=load<f32>(p)-camX,y=(load<f32>(p+4)+.60)*mirror-camY-.60,z=load<f32>(p+8)-camZ
  let d=sy*x-cy*z
  x0=(cy*x+sy*z)*fw;y0=(sp*d-cp*y)*fw;z0=cp*d+sp*y
  x=load<f32>(p+12)-camX;y=(load<f32>(p+16)+.60)*mirror-camY-.60;z=load<f32>(p+20)-camZ
  d=sy*x-cy*z
  x1=(cy*x+sy*z)*fw;y1=(sp*d-cp*y)*fw;z1=cp*d+sp*y
  x=load<f32>(p+24)-camX;y=(load<f32>(p+28)+.60)*mirror-camY-.60;z=load<f32>(p+32)-camZ
  d=sy*x-cy*z
  x2=(cy*x+sy*z)*fw;y2=(sp*d-cp*y)*fw;z2=cp*d+sp*y
  rasterZ=m==10?glass:dep;rasterId=m==10?0:fac
  if(z0>CLIP&&z1>CLIP&&z2>CLIP)project(x0,y0,z0,x1,y1,z1,x2,y2,z2,p)
  else clipped(x0,y0,z0,x1,y1,z1,x2,y2,z2,p)
 }
}
function raster():void{
 rasterWidth=width;rasterHeight=height
 memory.fill(dep,0,nPix*12)
 let h=fx/fw,v=fy/fw,k=Mathf.sqrt(1+h*h),l=Mathf.sqrt(1+v*v)
 for(let i=0;i<2;i++){
  if(i==1&&(camX>192||camX< -167||camZ>246||camZ< -179)&&camY<35)continue
  mirror=i==0?1:-1
  for(let b=mesh;b<mainStart;b+=32){
   let x=load<f32>(b+8)-camX,y=(load<f32>(b+12)+.6)*mirror-camY-.6,z=load<f32>(b+16)-camZ,R=load<f32>(b+20)
   let d=sy*x-cy*z,X=cy*x+sy*z,Y=cp*y-sp*d,Z=cp*d+sp*y
   if(Z+R<CLIP||Mathf.abs(X)>Z*h+R*k||Mathf.abs(Y)>Z*v+R*l)continue
   let d2=x*x+y*y+z*z
   if(d2>sq(load<f32>(b+28)+R)||d2<sq(load<f32>(b+24)))continue
   drawBatch(load<i32>(b),load<i32>(b+4))
  }
 }
}

function sky(dx:f32,dy:f32,dz:f32):i32{
 let d:f32=1/Mathf.sqrt(dx*dx+dy*dy+dz*dz)
 dx*=d;dy*=d;dz*=d
 let h:f32=sat(Mathf.max(dy,0)*1.5),hh=Mathf.sqrt(h)
 let a:f32=mix(-.57,-.292,evening),b:f32=mix(.59,.148,evening),c=Mathf.sqrt(1-a*a-b*b)
 let sun:f32=sat(a*dx+b*dy+c*dz)
 let glare:f32=1/(1+91*(1-sun)),bright:f32=1/(1+13*(1-sun))
 let r:f32=mix(mix(241,41,hh),mix(255,113,hh),evening),g:f32=mix(mix(247,130,hh),mix(183,92,hh),evening),bl:f32=mix(mix(250,196,hh),mix(125,159,hh),evening)
 r+=glare*100+bright*47;g+=glare*74+bright*26;bl+=glare*32
 let inv:f32=1/(Mathf.max(.008,dy)+.049),u:f32=dx*inv*2.75+71.18,v:f32=dz*inv*3.5+80.31
 let n:f32=noise(u,v)*.49+noise(u*2.07,v*2.07)*.26+noise(u*4.3,v*4.3)*.147+noise(u*9.8,v*9.8)*.073+noise(u*20.1,v*20.1)*.035
 let cloud:f32=grad(sat((n-.494)*4.12))*sat((dy-.006)*7.2)
 if(moon>0){
  r=mix(r,mix(82,11,hh),moon);g=mix(g,mix(120,28,hh),moon);bl=mix(bl,mix(164,69,hh),moon)
  let q:f32=sat(.254*dx+.245*dy+.93566*dz),shine:f32=1/(1+182*(1-q))
  let star:f32=dy>.09&&nz(int((dx+.35*dz)*540),int(dy*540))>.996?110*sat((dy-.09)*4):0
  let l:f32=moon*(shine*54+star+(q>.9995?204:0))
  r+=l;g+=l;bl+=l
 }
 if(sun>.99954&&moon<.5){r=255;g=255;bl=235}
 let lit:f32=grad(sat((n-.47)*4.8))
 r=mix(r,mix(224+lit*35+32*evening,45+lit*17,moon),cloud*.94)
 g=mix(g,mix(236+lit*22-evening*46,62+lit*19,moon),cloud*.94)
 bl=mix(bl,mix(247+lit*9-evening*92,98+lit*20,moon),cloud*.94)
 return pack(r,g,bl)
}
@inline function line(a:f32,w:f32):f32{return sat((w-Mathf.abs(fract(a+.5)-.5))*120)}
@inline function fogColor(r:f32,g:f32,b:f32,D:f32):i32{
 let k:f32=D*(.00156+.00041*evening+.0006*moon)*Mathf.min(1,.038+137/Mathf.max(110,camY)),fog:f32=sat((.67*k+2.2*k*k)/(1+.72*k+1.91*k*k))
 return pack(mix(r,sr,fog),mix(g,sg,fog),mix(b,sb,fog))
}
// Same projection and regional lookup as the hardware shader.
function campusReflection(x:f32,y:f32,z:f32,rx:f32,ry:f32,rz:f32,pavilion:bool=false):i32{
 if(!load<u8>(envBase+3))return 0
 let i:i32=pavilion?(z<41.85?0:11):x<0?1:x<153?(z>138?4:x<103?2:3):z<0?9:x<241?3:x<325?(z<74?5:6):x>437?10:z>147?8:x<373?6:7
 let h:f32=(i==0||i==11)?2.6:i==1||i==9?5.:i==8?4.8:i==6?8.2:i==2||i==4?6.:7.
 let east=Mathf.abs(rx)>Mathf.abs(rz)
 let face:i32=east?(rx>0?1:3):(rz>0?2:0)
 let inv:f32=1/Mathf.max(.01,Mathf.max(Mathf.abs(rx),Mathf.abs(rz)))
 let u:f32=east?(rx>0?rz:-rz):(rz>0?-rx:rx)
 let v:f32=(ry+(y-h)*(pavilion?.016:.009))*inv
 let px:f32=f(face)*160+79.5+79.48*(sat(u*inv*.5+.5)*2-1)
 let py:f32=f(i)*160+79.5-79.48*(sat(v*.5+.5)*2-1)
 let addr=envBase+(int(px)+int(py)*640)*4
 let a=load<i32>(addr),b=load<i32>(addr+4),c=load<i32>(addr+2560),d=load<i32>(addr+2564)
 let s=fract(px),t=fract(py),k=sat((v-.84)*3)
 let R=mix(mix(mix(red(a),red(b),s),mix(red(c),red(d),s),t),70,k)
 let G=mix(mix(mix(green(a),green(b),s),mix(green(c),green(d),s),t),148,k)
 let B=mix(mix(mix(blue(a),blue(b),s),mix(blue(c),blue(d),s),t),201,k)
 return pack(R*.694+6,G*.868+11,B*.97+14)
}
function surface(p:i32,x:f32,y:f32,z:f32,D:f32,u:f32,v:f32,w:f32):i32{
 let packed=load<i32>(p+36),m=packed>>>24
 let R:f32=blue(packed),G:f32=green(packed),B:f32=red(packed)
 let nx=load<f32>(p+40),ny=load<f32>(p+44),nz0=load<f32>(p+48)
 let dot=nx*u+ny*v+nz0*w
 if(dot>0){nx=-nx;ny=-ny;nz0=-nz0;dot=-dot}
 let light=nx*lx*.668+ny*.668+nz0*lz*.668
 let ao:f32=shadeX(x+nx*.119,y+ny*.135,z+nz0*.119)
 let ambient:f32=.619+ny*.129
 let direct:f32=(.064+.468*sat(light))*ao
 let adj:f32=1,extra:f32=0
 // Suppress detail with a period smaller than two screen samples.
 let footprint:f32=D/(fw*Mathf.max(.13,Mathf.abs(dot)))
 let fineDetail:f32=sat(1.28-footprint*66)
 if(m==6||m==24){
  ambient=.634+ny*.108; direct=(.21+.36*sat(light))*ao
  if(y>1.1&&D<150&&low==0){
   let a:f32=x*1.5+z*.71+y*.17,b:f32=y*2.1-z*.82
   let d:f32=.49*noise(a*2,b*2)+.28*noise(a*6,b*6)+.23*nz(int(a*18),int(b*19))
   adj=.62+.76*d+sat((d-.58)*5)*.33
   if(m==24)adj+=.11
  }
  if(y<.17)ambient+=.054
  if(D<60)adj+=.08*fineDetail*(nz(int(x*33+y*50),int(z*26))-.5)
 }else if(m==2||m==3||m==25||m==14){
  let lateral:f32=(Mathf.abs(nx)>.67?z:x)
  let grid:f32=lateral*.64+.01,n:f32=nz(int(Mathf.floor(grid)),int(Mathf.floor(y*.244)))
  let H:f32=sat((y+.5)*.061)
  let hi:f32=sat((v+.04)*2.8),ang:f32=sat(1+dot)
  let horizon:f32=sat((v*12+H*1.2+.26)*.8)
  let reflection:f32=noise((u-2*nx*dot)*10+9,(w-2*nz0*dot)*8+1+4*v)
  let f:f32=sat(.098+.5*hi+.28*ang+.17*horizon+.08*n+.27*(reflection-.5))
  let l:f32=.78+.23*n+.10*ao
  if(m==14)return fogColor(R*.86*(1-.67*moon),G*.86*(1-.61*moon),B*.86*(1-.49*moon),D)
  R=mix(R*.38,99+87*reflection,f)*l;G=mix(G*.56,179+46*reflection,f)*l;B=mix(B*.58,214+36*reflection,f)*l
  let cream:f32=sat((n-.74)*7)*sat((reflection-.38)*3)
  R+=37*cream+evening*f*89;G+=cream*9+evening*f*2;B-=cream*14+evening*f*37
  let env=campusReflection(x,y,z,u-2*nx*dot,v-2*ny*dot,w-2*nz0*dot)
  if(env!=0){
   let k:f32=(.56+.365*ang*ang*ang-.092*n)*(1-.44*moon)
   R=mix(R*.81,red(env)*(1+.51*evening),k)
   G=mix(G*.879,green(env)*(1-.036*evening),k)
   B=mix(B*.92,blue(env)*(1-.365*evening),k)
  }
  let fine:f32=sat(1-D*.0049)
  adj-=.132*fine*line(grid,.02)+.088*line(y*.237,.085)
  adj+=.055*fine*line(grid*3,.06)
  if(n>.83)adj+=.125
  let lights=sat(moon+evening*.49)
  if(lights>.01){
   let a:f32=sat((n-.36)*5)*lights
   let lamp:f32=sat((fract(y/4.24)-.65)*4)
   R=mix(R*(1+evening*.29),411+lamp*312,a);G=mix(G,213+lamp*227,a);B=mix(B,92+lamp*86,a)
  }
  if(D<152&&low==0){
   let band:f32=fract(y*.244),blade:f32=mix(.5,fract(y*6),sat(1.28-footprint*9))
   let screen:f32=sat((n-.62)*5)*sat((.63+n*.29-band)*24)
   adj*=1-.13*sat((.126-band)*12)-.083*screen*(.65+blade)
   let st:f32=1-sat(Mathf.abs(band-.77)*111)
   extra+=st*sat((n-.5)*6)*(.15+.75*moon+.23*evening)
  }
  ambient=.81;direct=.14*ao
 }else if(m==5){
  let grass:f32=.54*noise(x*.177,z*.177)+.46*noise(x*.054,z*.054)
  adj=.735+.326*grass+.0565+.113*sat(1.2-footprint*16)*(nz(int(x*13.4),int(z*14.1))-.5)
  let patchiness:f32=noise(x*.37,z*.16)-.5
  R=R*.81+26*patchiness;G=G*.929+13*patchiness;B=B*1.03-10*patchiness
  if(fract(z*.22)<.5)adj-=.031
  if(D<62&&low==0)adj+=.14*fineDetail*(noise(x*25,z*47)-.5)
  direct=.436*ao
 }else if(m==26){
  adj=.94+.07*noise(x*.28,z*.311)-.152*sat(1-D/304)*Mathf.max(line(x*.462,.025),line(z*.258,.024))
  adj+=.065*(nz(int(Mathf.floor(x*.462)),int(Mathf.floor(z*.258)))-.5)
 }else if(m==1){
  if(D<144){
   let U:f32=Mathf.abs(nx)>.69?z:x,V:f32=Mathf.abs(ny)>.69?z:y
   if(low==0)adj+=.066*(noise(U*3.64,V*4.95)-.5)+.047*fineDetail*(nz(int(U*55),int(V*60))-.5)
   adj-=.154*sat(1-D*.0069)*Mathf.max(line(U*.66,.013),line(V*1.21,.016))
   adj+=.034*(nz(int(Mathf.floor(U*.66)),int(Mathf.floor(V*1.21)))-.5)
  }
  if(y<.3)adj-=.09
 }else if(m==7||m==8||m==11){
  if(D<99){
   let gap:f32=0
   if(m==8){
    let side=Mathf.abs(x)<2.1&&Mathf.abs(z)>6.4||z>32&&z<37.4
    let t:f32=side&&z<32?z:x
    gap=.26*line(t*5,.046)
    adj+=.072*(nz(int(Mathf.floor(t*5)),16)-.5)
   }else if(m==7)gap=.17*Mathf.max(line(z*1.46,.014),line(x*1.08+.5*f(int(Mathf.floor(z*1.46))&1),.012))
   if(low==0)adj+=.049*(noise(x*4.33,z*3.25)-.5)+.049*(nz(int(Mathf.floor(x*1.08)),int(Mathf.floor(z*1.46)))-.5)
   adj-=gap*sat(1-D/97)
   adj+=.048*fineDetail*(nz(int(x*52),int(z*52))-.5)
  }
 }else if(m==4){
  let s=nx*lx*.668+ny*.668+nz0*lz*.668
  adj=.93+.08*ny+.3*sq(1+dot)+.12*sat(s)
 }else if(m==12){
  direct+=.091;ambient+=.058
 }else if(m==13){
  let n:f32=waveNoise(x,z)
  let skyLight:f32=.47+sat(1+dot)*.48
  let wv:f32=skyLight*(.83+.32*n)+.15*noise(x*.48,z*.88)
  let glint:f32=sat((n-.21)*6.2)*112
  return fogColor((31+69*wv+glint+evening*84*wv)*(1-.71*moon),(99+80*wv+glint-evening*8)*(1-.59*moon),(114+84*wv+glint-evening*67*wv)*(1-.48*moon),D)
 }else if(m==18){
  ambient=.978;direct=.32*ao
 }else if(m==20){
  return pack(228+27*moon,221-17*evening-28*moon,195-69*evening-92*moon)
 }else if(m==21){
  return pack(138-80*moon,176-44*moon,205+50*moon)
 }else if(m==9){
  return pack(255,237+12*moon,175+31*moon)
 }
 let ar:f32=.925-.056*evening-.658*moon,ag:f32=1-.155*evening-.607*moon,ab:f32=1.087-.134*evening-.539*moon
 let rr:f32=adj*R*(ambient*ar+direct*sunR),gg:f32=adj*G*(ambient*ag+direct*sunG),bb:f32=adj*B*(ambient*ab+direct*sunB)
 if(m==12||Mathf.abs(x-10.65)<10.9&&Mathf.abs(z-41.85)<5.32&&y>-.2){
   let a:f32=moon+evening*.53
   if(m==12)a*=1.09
   rr+=a*(41+.39*R);gg+=a*(22+.224*G);bb+=a*(7+.05*B)
 }
 let aos:f32=1-.107*sat(1-y*1.86)*sat(1-Mathf.abs(ny))
 return fogColor(aos*rr+47*extra,aos*gg+36*extra,aos*bb+21*extra,D)
}
function colorPass():void{
 let step:i32=low==1?3:2
 // Clouds are sampled on a coarser grid than all geometry.
 for(let y=0;y<height;y++){
  let vc:f32=(fy-f(y)-.5)/fw,d:f32=cp-sp*vc,dy:f32=sp+cp*vc
  let midY:f32=camY+.6
  let sky0:i32=0
  for(let x=0;x<width;x++){
   let off=(y*width+x)*4
   let u:f32=(f(x)+.5-fx)/fw,dx:f32=sy*d+cy*u,dz:f32=-cy*d+sy*u
   let iz0=load<f32>(dep+off),id=load<i32>(fac+off),gl=load<f32>(glass+off)
   let reflection=dy< -midY*iz0
   let c:i32
   if(id==0){
    if(x%step==0||sky0==0)sky0=sky(dx,Mathf.abs(dy),dz)
    c=sky0
   }else{
    let Z:f32=1/iz0,dst:f32=Z*Mathf.sqrt(1+u*u+vc*vc),y1:f32=camY+dy*Z
    c=surface(id,camX+dx*Z,reflection?-1.2-y1:y1,camZ+dz*Z,dst,dx*Z/dst,(reflection?-dy:dy)*Z/dst,dz*Z/dst)
    sky0=0
   }
   if(gl>iz0&&gl>0){
    let q:f32=1/gl,x1:f32=camX+dx*q,z1:f32=camZ+dz*q
    let a:f32=noise(x1*.48+z1*.21,6.15+dy*q*.17)
    let inv:f32=1/Mathf.sqrt(1+u*u+vc*vc)
    let side:bool=Mathf.abs(x1-10.65)>9.62&&Mathf.abs(z1-41.85)<4.33
    let rx:f32=(side?-dx:dx)*inv,rz:f32=(side?dz:-dz)*inv,ry:f32=(reflection?-dy:dy)*inv
    let env=campusReflection(x1,reflection?-1.2-camY-dy*q:camY+dy*q,z1,rx,ry,rz,true)
    let k:f32=env==0?0:.68-.4*moon
    let t:f32=.338+.116*a-.24*moon+.34*sq(sq(sat(1-Mathf.abs(side?rx:rz))))
    let R=mix(29+57*a+evening*81,red(env)*(1+.62*evening),k)
    let G=mix(71+65*a+evening*13,green(env),k)
    let B=mix(91+64*a-evening*21,blue(env)*(1-.39*evening),k)
    c=pack(mix(red(c),R,t),mix(green(c),G,t),mix(blue(c),B,t))
   }
   if(reflection)c&=0xffffff
   store<i32>(back+off,c)
  }
 }
}
@inline function occ(off:i32,d:f32):f32{
 let a:f32=load<f32>(dep+off)*d-1
 return sat((a-.006)*26)*sat(1.06-a*4)
}
@inline function waveNoise(x:f32,y:f32):f32{
 return (noise(x*.77+time*.49,y*3.1-time*.49)-.5)*.74+(noise(x*1.7-time*.63,y*7.1+time*.28)-.5)*.35
}
// Symmetric cross filter, weights 20:3:3:3:3. 16-bit lanes prevent carry between R and B.
@inline function smooth4(p:i32,c:i32):i32{
 const rb:i32=0xff00ff,g:i32=0x00ff00
 let l=load<i32>(p-4),r=load<i32>(p+4),a=load<i32>(p-width*4),b=load<i32>(p+width*4)
 let sum=((l&rb)+(r&rb)+(a&rb)+(b&rb))*3+20*(c&rb)+0x100010
 let mid=((l&g)+(r&g)+(a&g)+(b&g))*3+20*(c&g)+0x1000
 return 0xff000000|((sum>>>5)&rb)|((mid>>>5)&g)
}
// Filter fractional reflection offsets without bleeding the shoreline into the lake.
@inline function bilerpChannel(c:i32,l:i32,r:i32,t:i32,k:i32,u:f32,v:f32):f32{
 return mix(mix(f((c>>k)&255),f((l>>k)&255),u),mix(f((r>>k)&255),f((t>>k)&255),u),v)
}
function finish():void{
 let depthOffset:f32=camY+.60
 for(let y=0;y<height;y++){
  let v:f32=(fy-f(y)-.5)/fw,d:f32=cp-sp*v,dy:f32=sp+cp*v
  let zt:f32=-depthOffset/Mathf.min(-.0001,dy)
  for(let x=0;x<width;x++){
   let p=(y*width+x)*4,c=load<i32>(back+p)
   if(c>=0){
    let u:f32=(f(x)+.5-fx)/fw,dx:f32=sy*d+cy*u,dz:f32=-cy*d+sy*u
    let X:f32=camX+dx*zt,Z:f32=camZ+dz*zt
    let q:f32=1/Mathf.sqrt(1+v*v+u*u)
    let factor:f32=sat(1-zt*.007)
    let n:f32=waveNoise(X,Z),n1:f32=(noise(X*1.78+time*.31,Z*9.1+time*.44)-.5)
    let wet:f32=(.27+.73*factor)*H*.63
    if(low==0)n+=(noise(X*3.5+time*.28,Z*16+time*.85)-.5)*.124
    let ux=Mathf.max(0,Mathf.min(W-1,f(x)+n1*wet*.008)),uy=Mathf.max(0,Mathf.min(H-1,f(y)+n*wet*.029))
    let ix=int(ux),iy=int(uy),at=(iy*width+ix)*4
    let ox=ix<width-1?4:0,oy=iy<height-1?width*4:0
    let ca=load<i32>(back+at),cb=load<i32>(back+at+ox),cc=load<i32>(back+at+oy),cd=load<i32>(back+at+ox+oy)
    if(ca<0)ca=c
    if(cb<0)cb=c
    if(cc<0)cc=c
    if(cd<0)cd=c
    ux-=f(ix);uy-=f(iy)
    let fres:f32=sat(1+dy*q+.065*n)
    let k:f32=sat(.128+.407*fres+.437*fres*sq(sq(fres))+.059*n)
    let shine:f32=sq(sat((-dx*.292+.941*dz)*q))*sat((n-.31)*5.47+n1*.93)*(.28+evening*.89)*(.47+.53*factor)*(1-moon*.77)
    let glint:f32=shine*98+evening*sat(1-Mathf.abs(dx*q+.292)*9)*sat((n-.087)*4)*139
    let t:f32=1-moon*.69
    let r:f32=mix((22+17*n)*t,bilerpChannel(ca,cb,cc,cd,0,ux,uy)*.828,k)+glint
    let g:f32=mix((93+24*n)*t,bilerpChannel(ca,cb,cc,cd,8,ux,uy)*.918,k)+glint*.94
    let bl:f32=mix((96+27*n)*t,bilerpChannel(ca,cb,cc,cd,16,ux,uy)*.986,k)+glint*(.91-.54*evening)
    c=pack(r,g,bl)
   }else if(x>0&&y>0&&x<width-1&&y<height-1){
    c=smooth4(back+p,c)
    if(low==0&&x>8&&y>8&&x<width-8&&y<height-8){
     let zz=load<f32>(dep+p)
     if(zz>.006){
      let dd:f32=1/zz
      let ax:f32=occ(p-12,dd)+occ(p+12,dd)+occ(p+12*width,dd)+occ(p-12*width,dd)
      if(ax>.01){
       let m:f32=1-.053*ax
       c=pack(red(c)*m,green(c)*m,blue(c)*m)
      }
     }
    }
   }
   store<i32>(buf+p,c)
  }
 }
}
export function render(x:f32,y:f32,z:f32,heading:f32,pitch:f32,focal:f32,gold:f32,night:f32,T:f32,quick:i32):void{
 camX=x;camY=y;camZ=z;fw=focal;moon=night;evening=gold;time=T;low=quick
 cy=Mathf.cos(heading);sy=Mathf.sin(heading);cp=Mathf.cos(pitch);sp=Mathf.sin(pitch)
 sunR=1.136+evening*.24-.836*moon;sunG=1-.21*evening-.701*moon;sunB=.835-.386*evening-.41*moon
 sr=219+gold*32-night*151;sg=235-gold*46-night*131;sb=239-gold*88-night*95
 raster();colorPass();finish()
}
export function shimmer(t:f32):void{time=t;finish()}
export function visible(x:i32,y:i32,z:f32):i32{
 if(x<0||x>=width||y<0||y>=height)return 0
 return load<f32>(dep+4*(y*width+x))*(z-.25)<1.007?1:0
}

