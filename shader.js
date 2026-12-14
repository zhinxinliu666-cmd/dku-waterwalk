// GPU companion to lake.ts. The primary and reflected scene share one depth buffer.
const head=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform vec3 eye;
uniform vec4 rot; // cos(yaw), sin(yaw), cos(pitch), sin(pitch)
uniform vec2 lens;
uniform float gold;
uniform float night;
uniform float clockT;
uniform sampler2D noiseTex;
float sat(float x){return clamp(x,0.,1.);}
float noise2d(vec2 p){
 vec2 f=fract(p);return texture(noiseTex,(floor(p)+f*f*(3.-2.*f)+.5)/512.).r;
}
vec3 ray(vec2 uv){
 vec2 q=(uv*2.-1.)/lens;float d=rot.z-rot.w*q.y;
 return vec3(rot.y*d+rot.x*q.x,rot.w+rot.z*q.y,-rot.x*d+rot.y*q.x);
}
// Aerial views need more depth precision than a fixed walk-level near plane.
float nearPlane(){return clamp(.15*(eye.y-36.),.13,80.);}
float depthScale(){return 1550./(1550.-nearPlane());}
float inverseDepth(float sampleZ){return .1*(depthScale()-sampleZ)/(nearPlane()*depthScale());}
vec4 project(vec3 a){
 float d=a.x*rot.y-a.z*rot.x,Z=d*rot.z+rot.w*a.y;
 return vec4(lens*vec2(dot(a.xz,rot.xy),rot.z*a.y-rot.w*d),(2.*depthScale()-1.)*Z-2.*nearPlane()*depthScale(),Z);
}
`
const fragmentHead=head+`float grain(vec2 x){
 float span=max(length(dFdx(x)),length(dFdy(x)));
 return mix(texelFetch(noiseTex,ivec2(floor(x))&511,0).r,.5,smoothstep(.28,1.,span));
}
`
export const screenVS=head+`
out vec2 uv;
void main(){
 uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`
export const skyFS=fragmentHead+`
in vec2 uv;
out vec4 color;
void main(){
 vec3 d=normalize(ray(uv));
 float a=step(0.,d.y);d.y=abs(d.y);
 float h=sqrt(sat(d.y*1.5));
 vec2 sunxy=mix(vec2(-.57,.59),vec2(-.292,.148),gold);
 float s=sat(dot(d,vec3(sunxy,sqrt(1.-dot(sunxy,sunxy)))));
 vec3 rgb=mix(mix(vec3(241,247,250),vec3(41,130,196),h),mix(vec3(255,183,125),vec3(113,92,159),h),gold);
 rgb+=vec3(100,74,32)/(1.+91.*(1.-s))+vec3(47,26,0)/(1.+13.*(1.-s));
 if(s>.99954)rgb=vec3(255,255,235);
 vec2 u=d.xz*vec2(2.75,3.5)/(max(.008,d.y)+.049)+vec2(71.18,80.31);
 float n=.49*noise2d(u)+.26*noise2d(2.07*u)+.147*noise2d(4.3*u)+.073*noise2d(9.8*u)+.035*noise2d(20.1*u);
 float cloud=smoothstep(.494,.737,n)*sat((d.y-.006)*7.2),lit=smoothstep(.47,.678,n);
 if(night>.5){
  float q=sat(dot(d,normalize(vec3(.254,.245,.936))));
  vec2 stars=vec2(atan(d.x,d.z),asin(d.y))*397.;
  float star=step(.996,grain(stars))*sat((d.y-.08)*4.)*sat(1.-length(fract(stars)-.5)*1.85);
  rgb=mix(vec3(82,120,164),vec3(11,28,69),h)+vec3(54./(1.+240.*(1.-q))+star*113.+smoothstep(.99945,.99956,q)*213.);
 }
 vec3 puff=mix(vec3(224,236,247)+lit*vec3(35,22,9)+gold*vec3(32,-46,-92),vec3(45,62,98)+lit*vec3(17,19,20),night);
 color=vec4(mix(rgb,puff,cloud*.94)/255.,a);
}`
export const meshVS=head+`
layout(location=0) in vec3 pos;
layout(location=1) in vec3 norm;
layout(location=2) in vec4 rgb;
uniform float mirror;
out vec3 P;
flat out vec3 N;
flat out vec3 tint;
flat out int mat;
void main(){
 P=pos;N=norm;tint=rgb.rgb;mat=int(rgb.w+.5);
 gl_Position=project(vec3(P.x,(P.y+.60)*mirror-.60,P.z)-eye);
}`
export const meshFS=fragmentHead+`
in vec3 P;
flat in vec3 N;
flat in vec3 tint;
flat in int mat;
uniform float mirror;
uniform sampler2D sh;
uniform sampler2D envAtlas;
// Local, prefiltered environment radiance. Each district has four 90-degree
// faces. Apply a vertical parallax offset when leaving the probe's elevation.
vec3 campusReflection(vec3 r,int m){
 float x=P.x,z=P.z;
 int i=m==10?(z<41.85?0:11):x<0.?1:x<153.?(z>138.?4:x<103.?2:3):z<0.?9:x<241.?3:x<325.?(z<74.?5:6):x>437.?10:z>147.?8:x<373.?6:7;
 float height=(i==0||i==11)?2.6:i==1||i==9?5.:i==8?4.8:i==6?8.2:i==2||i==4?6.:7.;
 bool east=abs(r.x)>abs(r.z);
 float f=east?(r.x>0.?1.:3.):(r.z>0.?2.:0.);
 float major=max(.01,max(abs(r.x),abs(r.z)));
 float u=east?sign(r.x)*r.z:-sign(r.z)*r.x;
 float v=r.y+(P.y-height)*(m==10?.016:.009);
 vec2 off=clamp(vec2(u,-v)/major,-1.,1.)*79.48;
 vec2 tex=(vec2(f,float(i))*160.+80.+off)/vec2(640,1920);
 vec3 image=texture(envAtlas,tex).rgb*255.;
 image=mix(image,vec3(70,148,201),sat((v/major-.84)*3.));
 return image*vec3(.694,.868,.97)+vec3(6.,11.,14.);
}
out vec4 color;
float oc(vec2 st,float y){
 return sat((texelFetch(sh,ivec2(st),0).r-y)*3.7);
}
float sunlight(vec3 p){
 vec2 st=(p.xz+vec2(.928,-.61)*p.y+vec2(150,145))*5.55-.5;
 if(any(lessThan(st,vec2(1.)))||any(greaterThan(st,vec2(4093.,2045.))))return 1.;
 vec2 f=fract(st);float y=p.y+.13;
 return 1.-mix(mix(oc(st,y),oc(st+vec2(1,0),y),f.x),mix(oc(st+vec2(0,1),y),oc(st+1.,y),f.x),f.y);
}
float seam(float u,float w){
 float aa=clamp(fwidth(u)*.55,.006,.5);
 float x=abs(fract(u+.5)-.5);
 return (max(0.,min(w,x+aa)-max(-w,x-aa))+max(0.,x+aa-1.+w))/(2.*aa);
}
void main(){
 if(mirror<0.&&(mat==5||mat==7||mat==8||mat==11))discard;
 vec3 D=P-vec3(eye.x,(eye.y+.6)*mirror-.6,eye.z);
 float dist=length(D);D/=dist;
 vec3 n=normalize(N);if(dot(n,D)>0.)n=-n;
 float f=sat(dot(n,vec3(-.928,1,.61))*.668);
 float ao=sunlight(P+n*vec3(.119,.135,.119));
 float amb=.619+n.y*.129,dir=(.064+.468*f)*ao,al=1.;
 vec3 rgb=tint;
 float side=abs(n.x)>.67?P.z:P.x;
 if(mat==10){
  float g=noise2d(vec2(P.x*.48+P.z*.21,6.15+(P.y-eye.y)*.17));
  float fres=pow(sat(1.+dot(n,D)),4.);
  vec3 r=reflect(D,n);
  float cloud=noise2d(8.*r.xz+vec2(13.*r.y,1.));
  vec3 glaz=vec3(29,71,91)+vec3(57,65,64)*g+vec3(81,13,-21)*gold;
  glaz+=max(vec3(0.),vec3(66.,86.,93.)*cloud*sat(.4+r.y*4.)-21.);
  vec3 env=campusReflection(r,mat)*vec3(1.+.62*gold,1.,1.-.39*gold);
  glaz=mix(glaz,env,.68-.40*night);
  color=vec4(glaz/255.,.338+.116*g-.24*night+.34*fres);
  return;
 }
 if(mat==6||mat==24){
  amb=.634+n.y*.108;dir=(.21+.36*f)*ao;
  if(P.y>1.1&&dist<165.){
   vec2 a=vec2(P.x*1.5+P.z*.71+P.y*.17,P.y*2.1-P.z*.82);
   float leaves=.49*noise2d(a*2.)+.28*noise2d(a*6.)+.23*noise2d(a*vec2(18.,19.));
   if((mat==24&&leaves<.387)||(mat==6&&dist<90.&&leaves<.294))discard;
   al=.62+.76*leaves+sat((leaves-.58)*5.)*.33+step(20.,float(mat))*.11;
   rgb+=vec3(14.,10.,5.)*sat(.13+dot(D,normalize(vec3(-.93,1.,.61))))*leaves;
  }
  if(P.y<.17)amb+=.054;
  if(dist<60.)al+=.08*(grain(vec2(P.x*33.+P.y*50.,P.z*26.))-.5);
 }else if(mat==2||mat==3||mat==25){
  float u=side*.64+.01,r=grain(vec2(u,P.y*.244));
  float H=sat((P.y+.5)*.061),hi=sat((D.y+.04)*2.8),ang=sat(1.+dot(n,D));
  float horizon=sat((D.y*12.+H*1.2+.26)*.8);
  float r0=noise2d(reflect(D,n).xz*vec2(10,8)+vec2(9.,1.+4.*D.y));
  float refl=sat(.098+.5*hi+.28*ang+.17*horizon+.08*r+.27*(r0-.5));
  rgb=mix(rgb*vec3(.38,.56,.58),vec3(99,179,214)+vec3(87,46,36)*r0,refl)*(.78+.23*r+.10*ao);
  rgb+=vec3(37,9,-14)*sat((r-.74)*7.)*sat((r0-.38)*3.)+vec3(89,2,-37)*gold*refl;
  vec3 env=campusReflection(reflect(D,n),mat);
  float fac=mix(.56,.925,pow(ang,3.))-.092*r;
  fac*=1.-.44*night;
  env*=vec3(1.+.51*gold,1.-.036*gold,1.-.365*gold);
  // Retain dark interiors behind the dielectric and vary the blind positions.
  rgb=mix(rgb*vec3(.81,.879,.92),env,fac);
  float fine=sat(1.-dist*.0049);
  al-=.132*fine*seam(u,.02)+.088*seam(P.y*.237,.085);
  al+=.055*fine*seam(u*3.,.06)+step(.83,r)*.125;
  float lamp=sat((fract(P.y/4.24)-.65)*4.);
  rgb=mix(rgb*vec3(1.+gold*.29,1.,1.),vec3(411,213,92)+vec3(312,227,86)*lamp,sat((r-.36)*5.)*(night+gold*.49));
  float band=fract(P.y*.244),b=mix(fract(P.y*6.),.5,smoothstep(.25,1.,fwidth(P.y)*6.));
  float screen=sat((r-.62)*5.)*sat((.63+r*.29-band)*24.);
  al*=1.-.13*sat((.126-band)*12.)-.083*screen*(.65+b);
  rgb+=vec3(55.,40.,24.)*(1.-sat(abs(band-.77)*111.))*sat((r-.5)*6.)*(.15+.75*night+.23*gold);
  amb=.81;dir=.14*ao;
 }else if(mat==5){
  float g=.54*noise2d(P.xz*.177)+.46*noise2d(P.xz*.054);
  al=.735+.326*g+.113*grain(P.xz*vec2(13.4,14.1));
  float patchiness=noise2d(P.xz*vec2(.37,.16))-.5;
  rgb=rgb*vec3(.81,.929,1.03)+vec3(26.,13.,-10.)*patchiness;
  if(fract(P.z*.22)<.5)al-=.031;
  al+=.18*(noise2d(P.xz*vec2(25.,47.))-.5)*sat(1.-dist/62.);
  dir=.436*ao;
 }else if(mat==26){
  al=.94+.07*noise2d(P.xz*vec2(.28,.311))-.152*sat(1.-dist/304.)*max(seam(P.x*.462,.025),seam(P.z*.258,.024));
  al+=.065*(grain(P.xz*vec2(.462,.258))-.5);
 }else if(mat==1){
  float v=abs(n.y)>.69?P.z:P.y;
  vec2 stone=vec2(side,v);
  al+=.066*(noise2d(stone*vec2(3.64,4.95))-.5)+.053*(noise2d(stone*vec2(55,60))-.5);
  al-=.154*sat(1.-dist*.0069)*max(seam(side*.66,.013),seam(v*1.21,.016));
  al+=.034*(grain(vec2(side*.66,v*1.21))-.5);if(P.y<.3)al-=.09;
 }else if(mat==7||mat==8||mat==11){
  float gap=0.;
  if(mat==8){
   float t=abs(P.x)<2.1&&abs(P.z)>6.4&&P.z<32.?P.z:P.x;
   gap=.26*seam(t*5.,.046);al+=.072*(grain(vec2(t*5.,16.))-.5);
  }else if(mat==7)gap=.17*max(seam(P.z*1.46,.014),seam(P.x*1.08+.5*mod(floor(P.z*1.46),2.),.012));
  al+=.049*(noise2d(P.xz*vec2(4.33,3.25))-.5)+.049*(grain(P.xz*vec2(1.08,1.46))-.5);
  al-=gap*sat(1.-dist/97.);al+=.048*(grain(P.xz*52.)-.5)*sat(1.-dist/100.);
 }else if(mat==4)al=.93+.08*n.y+.3*pow(max(0.,1.+dot(n,D)),2.)+.12*f;
 else if(mat==12){dir+=.091;amb+=.058;}
 if(mat==18){amb=.978;dir=.32*ao;}
 vec3 ambient=vec3(.925,1.,1.087)-gold*vec3(.056,.155,.134)-night*vec3(.658,.607,.539);
 vec3 sun=vec3(1.136,1.,.835)+gold*vec3(.24,-.21,-.386)-night*vec3(.836,.701,.41);
 vec3 lit=al*rgb*(amb*ambient+dir*sun);
 if(mat==12||(abs(P.x-10.65)<10.9&&abs(P.z-41.85)<5.32&&P.y>-.2)){
  lit+=(night+gold*.53)*(mat==12?1.09:1.)*(vec3(41,22,7)+vec3(.39,.224,.05)*rgb);
 }
 if(mat==13){
  float wave=.74*(noise2d(P.xz*vec2(.77,3.1)+clockT*vec2(.49,-.49))-.5)+.35*(noise2d(P.xz*vec2(1.7,7.1)+clockT*vec2(-.63,.28))-.5);
  float wv=(.47+sat(1.+dot(n,D))*.48)*(.83+.32*wave)+.15*noise2d(P.xz*vec2(.48,.88));
  lit=(vec3(31.,99.,114.)+vec3(69.,80.,84.)*wv+sat((wave-.21)*6.2)*112.+vec3(84.*wv,-8.,-67.*wv)*gold)*(1.-vec3(.71,.59,.48)*night);
 }
 if(mat==20)lit=vec3(228.+27.*night,221.-17.*gold-28.*night,195.-69.*gold-92.*night);
 if(mat==21)lit=vec3(138.-80.*night,176.-44.*night,205.+50.*night);
 if(mat==9)lit=vec3(255,237,175)+vec3(0,12,31)*night;
 if(mat==14)lit=rgb*.86*(1.-vec3(.67,.61,.49)*night);
 lit*=1.-.107*sat(1.-P.y*1.86)*sat(1.-abs(n.y));
 float d=dist*(.00156+.00041*gold+.0006*night)*min(1.,.038+137./max(110.,eye.y));
 float fog=sat((.67*d+2.2*d*d)/(1.+.72*d+1.91*d*d));
 vec3 mist=vec3(219,235,239)+vec3(32,-46,-88)*gold-vec3(151,131,95)*night;
 color=vec4(mix(lit,mist,fog)/255.,step(0.,mirror));
}`
export const finishFS=fragmentHead+`
in vec2 uv;
uniform sampler2D scene;
uniform sampler2D zBuffer;
out vec4 color;
float occ(vec2 q,float z){
 float a=inverseDepth(texture(zBuffer,q).r)/z-1.;
 return sat((a-.006)*26.)*sat(1.06-a*4.);
}
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){
 vec2 size=vec2(textureSize(scene,0)),px=1./size;
 vec4 v=texture(scene,uv);
 if(v.w<.5){
  vec3 rayD=ray(uv);
  float zt=-(eye.y+.60)/min(-.0001,rayD.y);
  vec2 p=eye.xz+zt*rayD.xz;vec3 d=normalize(rayD);
  float factor=sat(1.-zt*.007);
  float a=noise2d(p*vec2(.77,3.1)+vec2(.49,-.49)*clockT)-.5;
  float b=noise2d(p*vec2(1.7,7.1)+vec2(-.63,.28)*clockT)-.5;
  float n=a*.74+b*.35,n1=noise2d(p*vec2(1.78,9.1)+clockT*vec2(.31,.44))-.5;
  n+=(noise2d(p*vec2(3.5,16.)+clockT*vec2(.28,.85))-.5)*.124;
  vec2 shift=(.27+.73*factor)*.63*vec2(n1*.008*size.y/size.x,-n*.029);
  vec4 r=texture(scene,uv+shift);
  if(r.w<.35)v=r;
  float f=sat(1.+d.y+.065*n);
  float k=sat(.128+.407*f+.437*pow(f,5.)+.059*n);
  float shine=pow(sat(dot(d.xz,vec2(-.292,.941))),2.)*sat((n-.31)*5.47+n1*.93)*(.28+gold*.89)*(.47+.53*factor)*(1.-night*.77);
  v.rgb=mix((vec3(22,93,96)+vec3(17,24,27)*n)/255.*(1.-night*.69),v.rgb*vec3(.828,.918,.986),k)+(shine*.384+gold*sat(1.-abs(d.x+.292)*9.)*sat((n-.087)*4.)*.545)*vec3(1.,.94,.91-.54*gold);
 }else{
  vec2 dx=vec2(px.x,0),dy=vec2(0,px.y);
  float z=inverseDepth(texture(zBuffer,uv).r);
  vec3 l=texture(scene,uv-dx).rgb,r=texture(scene,uv+dx).rgb,u=texture(scene,uv+dy).rgb,b=texture(scene,uv-dy).rgb;
  vec2 g=vec2(luma(u-b),luma(r-l));
  vec3 mean=.25*(l+r+u+b);
  float edge=max(length(g),abs(luma(v.rgb-mean)));
  v.rgb=mix(v.rgb,mean,.085+.32*smoothstep(.025,.26,edge));
  if(z>.0006){
   float k=occ(uv-3.*dx,z)+occ(uv+3.*dx,z)+occ(uv-3.*dy,z)+occ(uv+3.*dy,z);
   float nearOcc=occ(uv-7.*dx-6.*dy,z)+occ(uv+7.*dx-6.*dy,z)+occ(uv+7.*dx+6.*dy,z)+occ(uv-7.*dx+6.*dy,z);
   v.rgb*=1.-.047*k-.021*nearOcc;
  }
 }
 color=vec4(v.rgb,1.);
}`

export const decalVS=head+`
layout(location=0) in vec3 pos;
layout(location=1) in vec2 atlas;
layout(location=2) in vec3 facing;
out vec2 uv;
flat out float lamp;
void main(){
 vec4 pt=project(pos-eye);
 lamp=facing.z;
 uv=atlas;
 if(lamp>0.){
  if(pt.w>135.||pt.w<.5||night+gold<.1){gl_Position=vec4(-3.,-3.,3.,1.);return;}
  pt.xy+=(atlas*2.-1.)*lamp*lens;
  pt.z-=.25*nearPlane()/max(.5,pt.w);
 }else{
  if(pt.w>97.||dot(facing.xy,eye.xz-pos.xz)<0.){gl_Position=vec4(-3.,-3.,3.,1.);return;}
  pt.z-=.04*nearPlane()/max(.6,pt.w);
 }
 gl_Position=pt;
}`
export const decalFS=fragmentHead+`
uniform sampler2D marks;
in vec2 uv;
flat in float lamp;
out vec4 color;
void main(){
 if(lamp>0.){
  float r=length(uv*2.-1.);
  color=vec4(vec3(1.,.755,.38),(.83*night+.51*gold)*exp(-5.7*r)*sat(1.-r*r));
 }else color=texture(marks,uv);
}`
