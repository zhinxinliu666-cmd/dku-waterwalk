// Exterior study. X east, Z south. Z=34.7 on the east–west crossing. The pavilion adjoins its southern edge.
// Coordinates traced relative to DKU's illustrated 2023 campus map, with
// local adjustments for the built facades and the proportions of the quad.
import {ShapeUtils} from 'three/src/extras/ShapeUtils.js'
import {Vector2} from 'three/src/math/Vector2.js'
export const lake=[[-65,-26],[79,-26],[79,-9],[59,-9],[59,-3],[49,-3],[43,1],[41,7],[43,34],[49,60],[57,96],[57,137],[33,137],[33,100],[-17.5,100],[-37,-2],[-65,-2]]
export const district=[-150,-169,566,235]
// The grove and the glass pavilion sit on different platforms. WP extends east
// of the T junction. Keep all picking, labels and route endpoints in sync.
export const WP=[10.65,41.85]
export const stops=[
 {id:'WP',name:'湖心亭',en:'Water Pavilion',anchor:WP,pos:[11.8,1.83,4.2],look:[10.63,1.53,41.85],fov:40,desc:'从树阵平台向南看，左边是学术楼，右边是会议中心。湖心亭在横桥南侧，稍偏向步道交叉口的东边。越过亭子再往南，是创新楼。点击亭子，沿栈道走进去。'},
 {id:'AB',name:'学术楼',en:'Academic Building',anchor:[109,24],pos:[8,1.74,34.9],look:[53,7.7,17],fov:49,desc:'面向湖的一侧由浅色石框和大块玻璃组成。想看长挑檐和弧形幕墙，可以走到东侧的学术广场，回头向西看。'},
 {id:'CC',name:'会议中心',en:'Conference Center',anchor:[-43,67],pos:[-2.5,1.73,34.6],look:[-30,6.8,66],fov:62,desc:'从湖上横桥朝西南看，会议中心的长翼随岸线倾斜，尽头向东转折。沿西岸步行可以看到它与水面之间的绿化带。'},
 {id:'IB',name:'创新楼',en:'Innovation Building',anchor:[65,177],pos:[59.8,1.73,114],look:[65,7.25,158],fov:53,desc:'水道在创新路前收窄。创新楼的立面把暖色檐底、竖向玻璃片和带状开窗收进宽大的浅色外框中。'},
 {id:'AQ',name:'学术广场',en:'Academic Quad',anchor:[199,60],pos:[211,1.7,86],look:[135,9,53],fov:49,desc:'面向西侧的学术楼，能看到长挑檐下轻微内收的玻璃立面。转身向东，草带和喷泉沿博学大道延伸。'},
 {id:'LIB',name:'图书馆',en:'Library',anchor:[282,103],pos:[358,1.7,145],look:[289,12.4,102],fov:48,desc:'下部深色竖向格栅围着阅读区，上部的浅色玻璃体量向外伸展。从昆杜广场向西看，错开的上下两部分像两本叠放的书。'},
 {id:'SQ',name:'昆杜广场',en:'Duke Kunshan Square',anchor:[362,184],pos:[361.6,1.7,224],look:[362,11.4,173],fov:57,desc:'从南门向北，28.24 米高的雕塑标记着昆杜广场的南端。前方是主草坪，左边是图书馆，右边依次为访客中心和行政楼。沿草坪向北是社区中心。'},
 {id:'CCT',name:'社区中心',en:'Community Center',anchor:[345,30],pos:[349,1.7,88],look:[327,14.5,37],fov:52,desc:'从主草坪向北望，博学大道对面是社区中心。西翼在左，东翼在右，三楼的玻璃连廊将两翼相连。再往北是学生公寓。'},
 {id:'SPC',name:'综合体育馆',en:'Sports Complex',anchor:[485,27],pos:[410,1.75,74],look:[449,9.3,39],fov:59,desc:'体育馆位于博学大道东段。临街一侧是大跨度玻璃窗和金属百叶，绕到楼后便是田径跑道和足球场。'},
 {id:'AVE',name:'博学大道',en:'Academic Avenue',anchor:[308,60],pos:[213,1.7,60],look:[275,5.3,60],fov:59,desc:'从学术广场向东，喷泉、树阵和中央草带在同一条轴线上。点一下喷泉，可以让水柱改变高度。'},
 {id:'RH',name:'二期本科生公寓',en:'Undergraduate Residence Halls',anchor:[305,-76],pos:[314,1.69,8.3],look:[298,10.3,-17.8],fov:55,desc:'二期的八栋本科生公寓围合成四个院落。这里从南侧看向 E 楼，红色公共空间从浅色立面向外挑出，下方有两组 V 形斜撑。'},
 {id:'SF',name:'足球场',en:'Soccer Field',anchor:[502,-83],pos:[454,1.8,-94],look:[506,2.7,-83],fov:57,desc:'从综合体育馆向北来到足球场。八条室外跑道环绕草坪，两片网球场位于西侧。'},
 {id:'VCT',name:'访客中心',en:'Visitor Center',anchor:[421,177],pos:[382.5,1.68,196],look:[404,3.5,176],fov:45,desc:'从南门东侧靠近访客中心，可以沿着金属廊架散步。细柱在顶端分叉，撑起平直的格栅和向外挑出的横梁。'},
 {id:'WDR',name:'武大-杜克研究院',en:'WHU–Duke Research Institute',anchor:[206,165],pos:[250,1.7,201],look:[214,7.8,182],fov:57,desc:'三层的武大-杜克研究院位于创新楼东侧、学术广场南侧。走到楼东侧，穿过交叉的花园步道，就到了图书馆南面。'},
 {id:'ADB',name:'行政楼',en:'Administration Building',anchor:[420,105],pos:[358,1.69,109],look:[400,11.2,103],fov:51,desc:'站在昆杜广场向东看，行政楼面向草坪的立面上有几组高低错落的浅色竖向遮阳板，中间留出通高玻璃入口。向南走，可以看到访客中心的格栅廊架。'}
]
export const POOLS=[[230,60,15,12],[408,56.8,12,10],[324,53,14,8]]
export const SCULPT=[362,181]


export function build(model=false){
 let seed=7120336
 const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}, r=(a,b)=>a+(b-a)*rand(), pick=a=>a[~~(rand()*a.length)]
 const {abs,sin,cos,sqrt,PI,min,max,floor}=Math,TAU=PI*2
 const batches=[],blocks=[],footprints=[],paths=[],lights=[],signs=[],mapTrees=[],bridges=[]
 let name='Site',part=null,ct=1,st=0,ox=0,oz=0
 let baseY=1
 function section(n){
  name=n
  baseY=({'Research Institute':21.45/20.35,Library:26.55/30.065,Administration:26.15/23.24,
   'Community Center':25.65/20.35,'Visitor Center':8.8/7.75,'Sports Complex':27.65/22.055,
   'Employee Center':19.05/15.36,'Graduate Center':24.3/20.56})[n]||1
 }
 // Use fixed-size slabs instead of growing JS arrays. Keep packed colors
 // and unit normals in double precision until the renderer packs them.
 let n=0,i0=0,f=new Float64Array(13*65536)
 function seal(){
  if(!part)return
  part.d=f.subarray(i0,n)
  i0=n
 }
 function start(far=2300,near=0){
  seal()
  part={name,far,near,d:null,lo:[1e6,1e6,1e6],hi:[-1e6,-1e6,-1e6]};batches.push(part)
 }
 function rot(x=0,z=0,a=0){ox=x;oz=z;ct=cos(a);st=sin(a)}
 function tr(x,y,z){return [ox+ct*x-st*z,y,oz+ct*z+st*x]}
 function rgb(c,f=1){return (min(255,(c>>16)*f)|0)*65536+(min(255,(c>>8&255)*f)|0)*256+(min(255,(c&255)*f)|0)}
 function tri(a,b,c,col,m=0){
   if(baseY!==1){
    a=[a[0],a[1]*baseY,a[2]];b=[b[0],b[1]*baseY,b[2]];c=[c[0],c[1]*baseY,c[2]]
   }
   let A=b[0]-a[0],B=b[1]-a[1],C=b[2]-a[2],D=c[0]-a[0],E=c[1]-a[1],F=c[2]-a[2]
   let x=B*F-C*E,y=C*D-A*F,z=A*E-B*D,k=sqrt(x*x+y*y+z*z)
   if(!(k>=.0000003))return
   let h=part.hi,l=part.lo
   for(let j=0;j<3;j++){h[j]=max(h[j],a[j],b[j],c[j]);l[j]=min(l[j],a[j],b[j],c[j])}
   if(n===f.length){
    const fresh=new Float64Array(Math.max(65536*13,2*(n-i0)))
    fresh.set(f.subarray(i0,n));n-=i0;i0=0;f=fresh
   }
   f[n++]=a[0];f[n++]=a[1];f[n++]=a[2];f[n++]=b[0];f[n++]=b[1];f[n++]=b[2];f[n++]=c[0];f[n++]=c[1];f[n++]=c[2];f[n++]=col+m*16777216;f[n++]=x/k;f[n++]=y/k;f[n++]=z/k
 }
 function quad(a,b,c,d,col,m=0){tri(a,b,c,col,m);tri(a,c,d,col,m)}
 function box(x,y,z,w,h,d,c,m=0,bottom=true){
  let l=x-w*.5,R=x+w*.5,n=z-d*.5,s=z+d*.5,Y=y+h
  let a=tr(l,y,n),b=tr(R,y,n),e=tr(l,y,s),f=tr(R,y,s),a1=tr(l,Y,n),b1=tr(R,Y,n),e1=tr(l,Y,s),f1=tr(R,Y,s)
  quad(e,f,f1,e1,c,m);quad(b,a,a1,b1,c,m);quad(a,e,e1,a1,c,m);quad(f,b,b1,f1,c,m)
  quad(e1,f1,b1,a1,c,m);if(bottom)quad(a,b,f,e,c,m)
 }
 function plane(x,y,z,w,d,c,m=0){quad(tr(x-w/2,y,z+d/2),tr(x+w/2,y,z+d/2),tr(x+w/2,y,z-d/2),tr(x-w/2,y,z-d/2),c,m)}
 function poly(p,y,c,m=0,holes=[]){
  let a=p.map(([x,z])=>new Vector2(x,z)),hh=holes.map(h=>h.map(([x,z])=>new Vector2(x,z)))
  let faces=ShapeUtils.triangulateShape(a,hh), v=[...a,...hh.flat()].map(p=>tr(p.x,y,p.y))
  for(let f of faces) tri(v[f[2]],v[f[1]],v[f[0]],c,m)
 }
 function beam(a,b,r1,r2,c,N=6,m=0,cap=false){
   let x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],n=Math.hypot(x,y,z)
   if(n<.0001)return
   x/=n;y/=n;z/=n
   let u=Math.hypot(x,z),dx=u>1e-5?z/u:1,dz=u>1e-5?-x/u:0
   let end,last
   for(let j=0;j<=N;j++){
    let t=j*TAU/N,X=dx*cos(t)+y*dz*sin(t),Y=(z*dx-x*dz)*sin(t),Z=dz*cos(t)-y*dx*sin(t)
    let p=tr(a[0]+X*r1,a[1]+Y*r1,a[2]+Z*r1),q=tr(b[0]+X*r2,b[1]+Y*r2,b[2]+Z*r2)
    if(j){quad(last,p,q,end,c,m);if(cap)tri(end,q,tr(...b),c,m)}
    last=p;end=q
   }
 }
 function post(x,z,y,h,w,c,m=0,num=7){beam([x,y,z],[x,y+h,z],w,w,c,num,m,true)}
 function obstacle(x,z,w,d,map=true){
   let [cx,,cz]=tr(x,0,z); let q=[cx,cz,w,d,Math.atan2(st,ct)]
   blocks.push(q);if(map)footprints.push([...q,name])
 }
 function ground(x,z,w,d,col=0xc9c6bb,m=7,y=.018){plane(x,y,z,w,d,col,m);paths.push([x,z,w,d])}
 function path(x,z,X,Z,w,c=0xcac7bb,mat=7,y=.027){let len=Math.hypot(x-X,z-Z);rot((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x));plane(0,y,0,len,w,c,mat);paths.push([(x+X)/2,(z+Z)/2,len,w,Math.atan2(Z-z,X-x)]);rot()}
 const white=0xfaf8ec,stone=0xe4dfd4,concrete=0xc7c9c6,black=0x273444,teal=0x3b6877,metal=0x8696a0,navy=0x123e70,wood=0x995d36,steel=0x505d68
 const water=-.60
 section('Lakeside paths');start()
 if(model){
  poly([[-160,-181],[580,-181],[580,247],[-160,247]],0,0x84aa61,5,[lake])
  box(210,-5,33,740,4,428,0xa7a792,1)
  box(210,-1,33,740,.38,428,0x8f9480,1)
  for(const [x,z,w,d] of [[-159.92,33,.16,428],[579.92,33,.16,428],[210,-180.92,740,.16],[210,246.92,740,.16]])box(x,-.62,z,w,.62,d,0x888b6a,0)
  section("Campus lake");start();poly(lake,-.597,0x39849a,13)
  section("Lakeside paths");start()
 }else poly([[-1180,-1100],[1360,-1100],[1360,1200],[-1180,1200]],0,0x819952,5,[lake])
 for(let j=0;j<lake.length;j++){
  let [x,z]=lake[j],[X,Z]=lake[(j+1)%lake.length],len=Math.hypot(X-x,Z-z),ang=Math.atan2(Z-z,X-x)
  rot((x+X)/2,(z+Z)/2,ang)
  box(0,-.61,-.15,len+.08,.65,.36,0x808a86,1,false)
  box(0,-.13,-.21,len+.05,.18,.5,concrete,1,false)
  plane(0,.012,-2.05,len+.4,3.9,0xc4c2b6,7)
 }
 rot()
 function bridge(x,z,w,d,hand=true){
   start();bridges.push([x,z,w,d])
   box(x,-.32,z,w,.32,d,0x969d9b,0,false)
   plane(x,.024,z,w-.06,d-.06,0xc7c4bb,7)
   let along=w>d,L=along?w:d,W=along?d:w
   rot(x,z,along?0:PI/2)
   for(let side of [-1,1]){
    let sz=side*(W/2-.113)
    if(hand){box(0,.23,sz,L,.105,.22,stone);box(0,.318,sz,L,.034,.235,white)}
    for(let i=0,n=Math.ceil(L/2.65);i<=n;i++){
     let xi=(i/n-.5)*(L-.25)
     if(hand)box(xi,.01,sz,.16,.24,.18,stone)
     if(i%2==0){box(xi,-.61,sz*.94,.43,.40,.49,0x949690);box(xi,-.19,sz,.19,.062,.26,0xffe9bc,9)}
    }
   }
   rot()
 }

 // A north-south walk runs between the two decks to the crossing.
 bridge(0,-19.4,3.8,15.8,false)
 bridge(0,10.8,3.8,48.2,false)
 bridge(5.4,34.7,83,4.5,false)
 bridge(-8.45,.25,16.5,27.2,false)
 bridge(8.2,-3.03,16.25,20.6,false)
 // Level paving, recessed planting beds, a narrow raised edge and step lights
 for(let side of [-1,1]){
   const left=side<0,back=left?13.85:7.27
   let x=side*8.14
   plane(x,.031,(back-13.35)/2,15.99,back+13.32,0xbfb9aa,7)
   for(let j=0;j<(left?5:4);j++){
    let z=-10.45+j*5.13
    box(side*4.7,.033,z,4.13,.079,3.87,0xd7d5c7,1)
    plane(side*4.7,.114,z,3.88,3.65,0x75874a,5)
   }
   box(side*16.19,.028,(back-13.35)/2,.155,.091,back+13.36,0xd8d5c8,1)
   box(side*9,.028,back-.13,14.6,.088,.22,0xdfd9c9,1)
 }
 // Stone coping with recessed lights. Neither edge bars nor deck extend across the doorway.
 function edge(x1,z1,x2,z2){
  const L=Math.hypot(x2-x1,z2-z1),count=Math.round(L/2.4)
  rot((x1+x2)*.5,(z1+z2)*.5,Math.atan2(z2-z1,x2-x1))
  start(163)
  for(let i=0;i<count;i++){
   const t=(i+.5)*L/count-L/2
   box(t,.185,0,L/count-.009,.09,.165,0xe5e1d7,1)
   box(t,.014,0,.146,.177,.134,0xc5c2b9,1)
   box(t,.075,0,.203,.06,.168,0xf2d99d,9)
   const [xx,,zz]=tr(t,0,0)
   if(i%2===0)lights.push([xx,.127,zz,.69])
  }
  rot()
 }
 edge(-1.78,13.94,-1.78,32.12);edge(1.78,7.27,1.78,32.12)
 edge(-29.3,32.55,-2,32.55);edge(2,32.55,42.3,32.55)
 edge(-29.1,36.83,-2.2,36.83);edge(23,36.83,42.3,36.83)
 bridge(WP[0],41.95,24.4,11.84,false)
 plane(WP[0],.031,41.95,24.27,11.78,0xbdb7ad,7)
 edge(-1.42,37.09,-1.42,47.66);edge(22.74,37.09,22.74,47.66)
 edge(-1.39,47.68,22.72,47.68)
 function lawn(x,z,w,d){
  box(x,.019,z,w,.075,d,0xc9c4b6)
  plane(x,.099,z,w-.36,d-.36,0x84a156,5)
 }
 start()
 // Western waterfront, Main Street, Innovation Road and the loop
 ground(7,-30,153,8);ground(0,-49,10,45)
 ground(-100,-5.8,126,6);ground(-74,33,54,6)
 ground(83,50,51,36);path(48,33,68,131,9)
 ground(83,99,29,66)
 ground(83,140,154,8);ground(163,30,13,352,0xa2a7a3,11)
 ground(151,63,5.8,159);ground(197,-93,62,9)
 ground(163,205,421,9,0x808c93,11)
 path(-134,-84,-103,34,9,0x8d989c,11);path(-103,34,-31,206,10,0x899295,11)
 path(-128,37,-43,34,7,0x7f8d96,11)
 path(-67,32,-34,136,7,0x89949d,11)
 ground(0,-93,263,9,0x8b979e,11)
 path(158,-147,529,-184,8,0x7c8a92,11)
 ground(561,4,8,328,0x7c8a92,11)
 for(let j=0;j<10;j++)for(let s of [-1,1])plane(162+s*1.95,.034,46+j*2,7.3,.68,0xf4ecdd)
 // Academic Quad, CCT avenue, north courts
 ground(200,60,68,38);lawn(199,60,55,29)
 ground(201,19,68,41);lawn(199,19,55,35)
 ground(201,98,69,40);lawn(193,98,45,34)
 ground(234,49,9,325);ground(171,68,6,256)
 ground(398,59.6,333,30,0xe2ded1)
 for(let [x,d] of [[279,68],[466,84]])lawn(x,60,d,10.5)
 ground(325,99,9,205);ground(393,98,8,206)
 ground(362,121,59,99,0xe0dcd2);lawn(362,99,55,46);lawn(362,147.5,55,42)
 ground(362,180,71,23,0xe2dfd6);ground(362,204,54,25,0xeae6dc)
 for(let x of [330,394])ground(x,216,10,42,0x76838b,11)
 ground(369,.25,227,9);ground(344,-75,9,157);ground(294,-78,304,6)
 ground(454,103,7,203);ground(510,205,111,9)
 ground(361,136,277,6);ground(418,156,49,5)
 ground(560,-83,3,152)
 ground(453,-77,3,150);ground(245,-47,7,96)
 for(let [x,z,w,d] of [[272,-34,61,4],[379,-49,74,4],[375,-117,73,4],[208,-13,67,7],[118,-42,71,8],[0,-60,144,5]])ground(x,z,w,d)
 path(-38,-3,-17.5,100,4.2);ground(8,102,50,4)
 ground(6,34.7,104,4.35,0xc0bcb3,7,.029);paths.pop()
 // Aligned strips and brass edge lights on the transverse walkway
 for(let n of [-1,1]){
  box(5,.023,34.7+n*2.2,85,.046,.11,0xc5c4b6)
  box(6,-.13,34.7+n*2.23,87,.062,.045,0xffe7ac,9)
 }


 // The four curved shells of the Water Pavilion, paired arch ribs and glazing.
 section('Water Pavilion');start();rot(...WP)
 const B=5.65
 function wave(t){return 3.95+.97*t*t}
 function shell(x1,x2,h1,h2,z1,z2,thick,top,side,soffit){
  let a=tr(x1,h1,z1),b=tr(x2,h2,z1),c=tr(x2,h2,z2),d=tr(x1,h1,z2)
  let aa=tr(x1,h1+thick,z1),bb=tr(x2,h2+thick,z1),cc=tr(x2,h2+thick,z2),dd=tr(x1,h1+thick,z2)
  quad(a,b,c,d,soffit,12);quad(dd,cc,bb,aa,top,4);quad(d,c,cc,dd,side);quad(b,a,aa,bb,side)
 }
 for(let i=0;i<4;i++){
  let x=(i-1.5)*B
  for(let j=0;j<32;j++){
   let u=j/16-1,v=(j+1)/16-1
   shell(x+B*u/2,x+B*v/2,wave(u),wave(v),-5.72,5.72,.54,0x6b7f8e,0xadb3b5,white)
   shell(x+B*u/2,x+B*v/2,wave(u)+.54,wave(v)+.54,-5.78,5.78,.061,0x637987,0x475865,white)
   for(let s of [-1,1])beam([x+B*u/2,wave(u)+.06,5.78*s],[x+B*v/2,wave(v)+.06,5.78*s],.047,.047,0xffd58d,4,20)
   if(j%2==0)for(let s of [-1,1])box(x+B*u/2,wave(u),s*5.735,.016,.54,.02,stone)
  }
  for(let k of [-1,1]){
   let z=k*5.12
   box(x,-.60,z,.66,.6,.68,0xb4b4a9);box(x,.005,z,.38,.83,.48,white)
   obstacle(x,z,.36,.48,false)
   for(let j=0;j<20;j++)for(let s of [-1,1]){
    function rib(v,outer){
     let f=v/20, X=(2.84-(outer?0:.37))*(1-cos(f*PI/2))+.19*(outer?1:-1)
     X+=outer?-.19*f:.56*f; X+=(outer?.087:-.114)*sin(PI*f)
     return [x+s*X,.76+(4.19-(outer?0:.335))*sin(f*1.31)/sin(1.31)]
    }
    let p=rib(j,true),q=rib(j+1,true),u=rib(j+1,false),v=rib(j,false)
    let front=[p,q,u,v].map(([X,Y])=>tr(X,Y,z+.2)),back=[p,q,u,v].map(([X,Y])=>tr(X,Y,z-.2))
    quad(...front,white,12);quad(...back,white,12)
    for(let b of [0,2])quad(front[b],front[b+1],back[b+1],back[b],white,12)
   }
   box(x,3.9,z,.35,.18,.38,white)
  }
  for(let t of [-1,1])box(x,3.78,4.86*t,2.85,.16,.21,white,12)
 }
 for(let s of [-1,1]){
  box(B*2*s,4.89,0,.065,.62,11.54,0x8b9ba5,4)
  for(let z=-5.6;z<=5.62;z+=.38)box(B*2*s,4.92,z,.077,.55,.02,0xb3bfc2)
 }
 // Glazed room. The two passage doors align with the paths
 for(let side of [-1,1]){
  let z=side*3.34
  for(let i=0;i<12;i++){
   let x=(i-6)*B/4.0,X=x+B/4
   let h=(u)=>wave((u/B-floor(u/B))*2-1) // valleys centred at half spans
   let low=i==5||i==6?2.55:.09
   quad(tr(x,low,z),tr(X,low,z),tr(X,h(X),z),tr(x,h(x),z),0x83bbd0,10)
   box(x,i===6?2.55:.01,z,.076,h(x)-(i===6?2.54:0),.105,0xf2f1e5,12)
  }
  box(1.5*B,0,z,.085,4,.1,white)
  for(let a of [-1,1])box(a*4.90,.04,z,7,.1,.18,white)
  for(let y of [2.52,3.83])box(0,y,z,B*3,.09,.14,white,12)
  let x=side*B*1.5
  quad(tr(x,.08,-3.34),tr(x,.08,3.34),tr(x,3.96,3.34),tr(x,3.96,-3.34),0x71a3ac,10)
  for(let z=-3.34;z<3.4;z+=1.67)box(x,.01,z,.1,3.94,.08,white)
  for(let y of [.08,2.53,3.85])box(x,y,0,.14,.095,6.69,white)
  obstacle(x,0,.1,6.68,false)
  for(let d of [-1,1])obstacle(d*4.91,z,7.04,.12,false)
  for(let o of [3.35,6.47]){
   let xx=o*side
   post(xx,0,.05,.69,.09,0x916444);post(xx,0,.69,.075,.7,0xd2a679,0,16)
   obstacle(xx,0,1.75,2.5,false)
   for(let f of [-1,1]){
    box(xx,.45,f*.97,.58,.075,.56,0xae8050)
    box(xx,.52,f*1.22,.58,.42,.067,wood)
    for(let a of [-1,1])for(let b of [-1,1])box(xx+a*.22,.02,f*.97+b*.22,.046,.44,.046,steel)
   }
   post(xx,0,2.78,1.4,.017,steel)
   beam([xx,2.73,0],[xx,2.98,0],.37,.11,0xffe4a5,12,9,true)
  }
 }
 plane(0,.033,0,16.98,6.72,0xbd935e,8)
 // Slender roof seams
 for(let x=-2*B;x<2*B;x+=B/8)box(x,wave((x/B-floor(x/B))*2-1)+.56,0,.022,.055,11.48,metal)
 // Roof ribs, glazing caps and recessed lamps in the covered passage
 for(let i=0;i<4;i++){
  const x=(i-1.5)*B
  box(x,4.546,0,.21,.076,11.48,0x475158,4)
  for(let a of [-1,1]){
   box(x,3.838,a*4.42,1.68,.038,.093,0xfff0ce,9)
   lights.push([WP[0]+x,3.79,WP[1]+a*4.42,.72])
   for(let k=1;k<=3;k++)box(x+k*.59*a,3.939+k*k*.035,0,.025,.036,11.18,0xccc6b9,4)
  }
 }
 // Small door pulls, a fine threshold and a separate mullion on each jamb.
 for(let a of [-1,1])for(let k of [-1,1]){
  const x=a*1.37,z=k*3.34
  box(x,.049,z,.058,2.47,.143,0xe6e1d3,4)
  post(x-a*.063,z+k*.118,.69,.93,.021,0x9d8e70,4,8)
  for(let y of [.75,1.54])box(x-a*.063,y,z+k*.058,.027,.027,.123,0x9d8e70,4)
 }
 rot()
 // Building types and façade details
 function vol(x,z,w,d,y,h,col=stone,mat=1,block=true){
  box(x,y,z,w,h,d,col,mat)
  if(block)obstacle(x,z,w,d)
 }
 function wall(x,z,w,d,y,h,n,sty=0,sz=3,c=stone){
   // stylings: stone piers, ribbon panels, continuous curtain wall, fins, glass laboratory
   start()
   let f=h/n
   vol(x,z,w-.2,d-.2,y,h,sty==3?0x263f50:teal,sty==3?3:2,y<=.1)
   box(x,y+h,z,w+.3,.35,d+.3,c,1);plane(x,y+h+.36,z,w-.8,d-.8,0xa2abae,26)
   if(w>10&&d>8){
    for(const k of [-1,1]){
     box(x,y+h+.35,z+k*(d*.5-.13),w,.29,.27,0xc5cbc8,1)
     box(x+k*(w*.5-.13),y+h+.35,z,.27,.29,d-.45,0xc5cbc8,1)
    }
   }
   let A=ct,S=st,O=ox,P=oz
   for(let i=0;i<4;i++){
    let ww=i%2?d:w,dd=i%2?w:d,cal=i*PI/2
    rot(O+x*A-z*S,P+x*S+z*A,Math.atan2(S,A)+cal)
    start()
    let cnt=Math.round(ww/sz),step=ww/cnt
    if(sty==0||sty==3){
     box(0,y+h-.38,dd/2,ww+.05,.42,.48,c,1)
     box(0,y,dd/2,ww+.1,.34,.47,concrete)
     for(let k=0;k<=cnt;k++){
      let s=k==0||k==cnt?1.26:sty==3?.27:step*(k%4==2?.54:.36)
      box((k-cnt*.5)*step,y,dd/2,s,h,.54,c,1)
     }
    }else{
     for(let s of [-1,1])box(s*(ww/2-.13),y,dd/2,.34,h,.36,c,1)
    }
    for(let j=1;j<n;j++){
     box(0,y+j*f-(sty==1?.47:.13),dd/2,ww,sty==1?.89:sty==2?.1:.42,sty==2?.17:.43,sty==2?metal:c,sty==2?4:1)
    }
    start(168)
    for(let k=0;k<=cnt;k++){
      let p=(k-cnt*.5)*step+.5*step
      if(k<cnt)box(p,y,dd/2-.01,sty<2?.083:.078,h,.17,sty==3?0x627380:metal,4)
      if(sty>0)box(p-.5*step,y,dd/2,.074,h,.17,sty==3?steel:metal,4)
    }
    if(sty==4||sty==2)for(let j=0;j<n;j++)box(0,y+j*f+f*.71,dd/2,ww,.073,.15,metal)
    if(sty==4)for(let j=1;j<=n;j++)for(let a=1;a<=4;a++)box(0,y+j*f-a*.34,dd/2+.09,ww,.116,.43,0xaebac1,4)
   }
   rot(O,P,Math.atan2(S,A));start()
 }
 function roof(x,z,w,d,h){
  start(1400);box(x,h,z,w,.65,d,concrete,1);box(x,h+.65,z,w-1.5,.12,d-1.5,steel)
  const rows=max(2,Math.round(w/5.3))
  for(let i=0;i<rows;i++){
   const X=x-w*.5+w*(i+.5)/rows,W=w/rows*.79
   box(X,h+.77,z,W,.175,d*.82,0x485e6a,4)
   for(let j=-1;j<=1;j++)box(X+j*W*.48,h+.923,z,.068,.074,d*.818,0xb5bab8,4)
   let n=Math.ceil(d/2.37)
   for(let j=0;j<=n;j++)box(X,h+.931,z+d*.82*(j/n-.5),W,.053,.06,0xb6bab8,4)
  }
 }
 function port(x,z,w,h,ang=0,c=stone){
  rot(x,z,ang);start()
  box(0,h,0,w,.68,3.7,c,1)
  for(let s of [-1,1])box(s*(w-.51)/2,0,1.36,.51,h,.53,c,1)
  for(let k=0;k<=6;k++)box((k/6-.5)*(w-.67),0,-.4,.083,h,.15,0xc1c8c4)
  box(0,2.82,-.43,w,.12,.2,concrete);box(0,h-.07,.84,w-.9,.06,.26,0xffedbd,9)
  rot()
 }
 function label(x,y,z,ang,cn,en,width,flag=false){
  signs.push([x,y*baseY,z,ang,cn,en,width,flag])
 }
 // Window recesses, dark fins and pale structural frames facing local +Z
 function portal(x,z,w,h,t,ang=0,y=0,soffit=0xac7043){
  start();rot(x,z,ang)
  for(let s of [-1,1]){
   box(s*(w-t)*.5,y,0,t,h,1.6,stone,1)
   box(s*(w*.5-t-.07),y,0,.14,h-t,1.55,soffit)
  }
  box(0,h-t+y,0,w,t,1.62,white,1)
  box(0,y+h-t-.045,0,w-t*2,.09,1.6,soffit)
  box(0,y+h-t-.1,.61,w-t*2,.035,.042,0xffefb8,9)
  rot()
 }
 function slats(x,z,w,y,h,n,ang=0,dark=0x536776){
  start(260);rot(x,z,ang)
  for(let j=0;j<n;j++)box(0,y+j*h/n,0,w,.119,.5,dark,4)
  rot()
 }
 function split(x,z,w,h,units,ang=0,y=0,c=metal,depth=.49){
  start(252);rot(x,z,ang)
  for(let j=0;j<=units;j++)box(-w/2+j*w/units,y,0,.113,h,depth,c,4)
  rot()
 }
 function door(x,z,w,ang,text,id){
  port(x,z,w,3.76,ang)
  label(x-1.89*sin(ang),4.03,z+1.89*cos(ang),ang,text,id,w*.77)
 }
 // Profiles surveyed visually from the university's campus gallery. Stone and
 // metal returns are solids. Glass, reveals and shadow joints are separate.
 function screen(x,z,y,w,h,num,depth,ang=0,panel=0x9aa8ae){
   rot(x,z,ang);start(190)
   for(let q=0;q<num;q++){
    const p=(q+.5)/num
    box(0,y+p*h,.04,w,.052,depth,panel,4)
    if(q%3===1)box(0,y+p*h-.023,.04+depth*.5,w,.026,.047,0xdbe0e1,4)
   }
   for(let u=-w/2;u<=w/2+.1;u+=w/Math.ceil(w/2.1))box(u,y,0,.047,h,.154,0x748895,4)
   rot()
 }
 function lobby(x,z,y,w,h,ang=0,panes=7){
   start(165);rot(x,z,ang)
   box(0,y,.1,w,.12,.75,0xaaaead,1)
   box(0,y+h,0,w+.44,.2,1.46,0x8393a0,4)
   box(0,y+h-.04,.65,w,.06,.065,0xfff1cc,20)
   box(0,y+.11,0,w,h-.11,.095,0x2e4657,25)
   box(0,y+h*.76,.11,w,.09,.14,0xc5d0d1,4)
   for(let i=0;i<=panes;i++)box((i/panes-.5)*w,y,.09,.072,h,.14,0xc5cccb,4)
   for(let i=0;i<panes-1;i+=2){
    let u=(i+1)*w/panes-w/2
    for(let t of [-1,1]){
     let b=u+.105*t
     post(b,.255,y+.83,.83,.021,0xd8d4c9,4,6)
     for(let k of [.855,1.63])box(b,y+k,.193,.027,.03,.13,0xc4c2b8,4)
    }
   }
   rot()
 }
 function lines(x,z,y,w,h,n,ang=0){
   start(178);rot(x,z,ang)
   for(let i=0;i<=n;i++)box((i/n-.5)*w,y,.025,.049,h,.11,0x969fa4,4)
   for(let i=1;i<h/1.17;i++)box(0,y+i*1.17,.025,w,.034,.07,0x7a8a96,4)
   rot()
 }

 section('Academic Building')
 // West atrium, projecting toward the water, north bar and glazed academic wing
 wall(90,-.53,65,15.6,0,13.8,3,1,3.22)
 wall(83,21,64,24,0,13.2,3,2,3.3)
 wall(68,21,43,25,0,12.1,3,2,3.16)
 wall(113,26,51,44,0,17.7,4,1,3.9)
 wall(112,82,26,75,0,17.65,4,0,3.8)
 wall(94,42,16,15,0,14.5,3,2,3.4)
 wall(97,70,7,38,0,12.8,3,1)
 wall(98,106,8,23,0,13,3,2)
 start()
 box(68,12.1,21,49,1.08,27.5,white,1)
 box(65,12.05,21,43,.08,25.8,0xcfa978)
 for(let s of [-1,1]){
  box(67,0,21+12.78*s,44.7,12.21,1,stone,1)
  box(57,3.6,21+13.3*s,20,5.2,.17,0x41657b,3)
 }
 split(46.37,21,24.7,12.1,14,PI/2,0,0x86999d,.28)
 slats(46.18,21,24.5,9.31,2.28,7,PI/2,0xb0b6b2)
 portal(45.7,21,27.4,13.12,1.1,PI/2,0,0xb58b60)
 roof(82,21,25,7,13.56)
 lines(46.27,21,.012,24.03,12.02,14,PI/2)
 start()
 box(46.22,3.83,21,.57,.48,24.51,0x788587,4)
 box(46.22,8.02,21,.57,.4,24.51,0x677477,4)
 for(let j=0;j<14;j++){let z=8.88+j*1.856;box(45.79,3.72,z,.7,.12,.031,0xc3cdc9,4);box(45.49,11.44,z,2.32,.093,.083,0xafb6b0,4)}
 lobby(46.07,21,0,7.4,3.49,PI/2,6)
 door(98,72,14,PI/2,'学术楼','ACADEMIC BUILDING')
 door(76,34.6,13,0,'学术楼','ACADEMIC BUILDING')
 // Concave eastern curtain wall and the cantilevered roof, including the
 // visible openings between the projecting ribs. 37 bays along Main Street.
 function arcX(z){return 133+8.1*((z-62)/60)**2}
 function arcY(z){return 20.3+2.8*((z-65)/62)**2}
 start()
 for(let i=0;i<38;i++){
  let z=5+114*i/38,Z=z+114/38,a=arcX(z),b=arcX(Z),y=arcY(z),Y=arcY(Z)
  const long=(x,X,lo,hi,c,m=2)=>quad([x,lo,z],[x,hi,z],[X,hi,Z],[X,lo,Z],c,m)
  const deck=(x,X,e,E,k,c,m)=>quad([x,y+k,z],[X,Y+k,Z],[E,Y+k,Z],[e,y+k,z],c,m)
  long(a,b,0,19.98,0x548394)
  quad([a,19.98,z],[a,y,z],[b,Y,Z],[b,19.98,Z],0x5c8fa7,2)
  box(a+.06,0,z,.23,y,.105,0xc4cbc7,4)
  box((a+b)/2,0,z+1.5,.13,y,.045,0x9caaac,4)
  for(let j=1;j<=4;j++){long(a+.08,b+.08,j*4.6-.18,j*4.6,0x93a4ad,4);long(a+.035,b+.035,j*4.6-1.14,j*4.6-.18,0x708b9b,4)}
  let rise=a+10.1,R=b+10.1
  deck(109,109,a+.74,b+.74,0,0xe6decf,1);deck(109,109,a+.8,b+.8,.92,0xb7c1c4,4)
  deck(rise-1.34,R-1.34,rise,R,0,0xe8e3d8,1);deck(rise-1.34,R-1.34,rise,R,.92,0xb3bdbd,4)
  quad([rise,y,z],[rise,y+.92,z],[R,Y+.92,Z],[R,Y,Z],0xf5f1e4,1)
  quad([109,y,z],[109,y+.92,z],[109,Y+.92,Z],[109,Y,Z],0xd9dada,1)
  box(a+5.13,y-.08,z,10.38,.87,.48,white,1)
  box(a+5.05,y+.03,z+1.48,10.05,.33,.12,0xb8c3c6,4)
  for(let k of [1.7,4.6,7.55])box(a+k,y+.12,z+1.5,.12,.13,3.08,0xdddcd5,4)
  box(a+8.74,y-.01,z+1.5,.13,.19,3.1,0xfff7ce,20)
  obstacle((126+(a+b)*.5)/2,z+1.5,(a+b)*.5-124,3.03,false)
  if(i===0||i===37){
   box(125,0,i?Z:z,32,y,.25,0x44647c,2)
   box(131,y-.08,i?Z:z,37,1.05,.86,white,1)
   for(let k=0;k<14;k++)box(111+k*2.23,0,i?Z+.16:z-.16,.065,y,.16,0xa9b6b8,4)
  }
 }
 footprints.push([129,62,16,114,0,name])
 for(let i=0;i<13;i++)box(121,18.25,10+i*8,15,.61,5.7,0x637984,4)
 start()
 for(let j=0;j<18;j++)box(133.71+j*.459,4.7,62,.14,.24,18.44,0xbfc7c5,4)
 for(let z of [52.7,71.3])box(137.44,4.5,z,8.52,.44,.35,stone,1)
 lobby(133.28,62,.025,14.51,3.92,-PI/2,10)
 door(133.82,62,16,-PI/2,'学术楼','ACADEMIC BUILDING')
 // The tall cool-blue banners and terrace steps
 for(let i=0;i<4;i++)box(48+i*.42,-.46+i*.136,38,1,.52,10.4,0xc1c2b9,1)
 start(190)
 for(let j=0;j<32;j++){
  let a=1.56+j*PI/32,b=1.56+(j+1)*PI/32
  const p=(a,y,r=5.7)=>tr(47.1+cos(a)*r,y,20.2+sin(a)*r)
  quad(p(a,-.6),p(b,-.6),p(b,.22),p(a,.22),0xb0aca1,1)
  tri(p(a,.223),p(b,.223),tr(47.1,.223,20.2),0xc2bdb4,7)
  beam(p(a,1.01),p(b,1.01),.029,.029,metal,5,4)
  if(j%2===0)beam(p(a,.19),p(a,1.01),.018,.018,metal,4,4)
 }
 section('Conference Center')
 rot(-42.4,65,-.186)
 wall(0,0,22.7,112,0,15.95,4,0,3.33,0xe9dfcb)
 wall(-.5,0,19.2,110,16.36,2.91,1,2,4,metal)
 for(let z of [-45,-13,18,47]){
  start();box(11.58,.18,z,.7,15.94,6.2,0x365975,2)
  for(let s of [-1,1])box(12,0,z+s*3.13,1,16.37,.41,white)
 }
 start()
 for(let k of [-33,2,32]){
  let w=k===-33?17:21
  box(12.18,0,k,1.27,15.98,w,0xebe5d8,1)
  for(let f=0;f<4;f++){
   const y=.42+4.01*f
   box(12.86,y,k,.14,f?2.63:3.2,w-2,0x4c6b7e,25)
   box(13.10,y+2.61,k,.77,.118,w-1.87,0xeee9db,1)
   for(let l=0;l<=12;l++)box(12.98,y,k+(l/12-.5)*(w-2),.175,2.62,.069,0x8f9b9c,4)
   box(12.99,y+1.91,k,.23,.052,w-1.91,0x9da8aa,4)
  }
  for(let s of [-1,1])box(12.84,.051,k+(w/2-.62)*s,.95,16.05,1.03,0xf3efdf,1)
 }
 roof(0,0,9.3,38,19.7)
 rot()
 wall(-78,17.7,49,22,0,16.9,4,1,4.3)
 wall(-3,120,49,21.3,0,13.4,3,2,3.7)
 start();box(-5,13.61,120,52,1.14,23,white,1)
 for(let i=-4;i<=4;i++)box(-4+i*5.1,0,109.1,.48,13.5,.91,stone,1)
 door(-4,108,15,PI,'会议中心','CONFERENCE CENTER')
 label(-43,9.13,32.2,-1.756,'会议中心','CONFERENCE CENTER',10)
 section('West Residences')
 for(let s of [-1,1]){
  wall(s*44.5,-40.5,58.3,14,0,11.9,3,0,3.35)
  wall(s*44.5,-40.5,58.2,14,12.31,3.4,1,2,3,steel)
  wall(s*25,-42,16,16,0,12.3,3,0,3.5)
  start();box(s*25,12.37,-42,17,3.52,16.6,0x2c5870,2)
  for(let k of [-1,1])box(s*25+k*8.2,0,-33,.6,15.9,.63,0x475464)
  box(s*25,15.86,-42,17.6,.61,17.2,0x4f5b64)
  wall(s*30,-71,56,14,0,15.2,4,1,3.44)
  wall(s*29,-56,6,17,3.88,7.92,2,2,3)
  port(s*48,-33.5,6,3.14)
 }
 wall(0,-71,12,18,0,16,4,2)
 for(let i=0;i<3;i++)wall(-116+i%2*7,-39-i*19,35,13,0,12,3,0,3.6)
 section('Innovation Building')
 wall(90,180,111,25,0,17.8,4,1,2.92)
 wall(-4,176,36,45,0,17.65,4,1,3.5)
 wall(82,162,117,10,0,15.6,3,2,3.32)
 wall(26,174,27,29,0,17.2,4,2,3.5)
 wall(40,189,22,14,0,15.3,3,1,3.6)
 portal(86,155.1,117,16.1,1.66,PI,0,0xa65f32)
 start()
 for(let x of [40,79,108,131]){
  box(x,0,156,9.2,15.5,2.8,stone,1)
  for(let j=0;j<3;j++)box(x+1.05,3+3.91*j,154.53,4.71,1,.17,0x395569,3)
 }
 box(86,14.18,155.96,112,.34,4.4,0xac6d3d)
 for(let j=0;j<38;j++)if(j<5||j>11)box(45+j*2.77,1,156.44,.148,13.2,1.02,0x6191a6,4)
 start()
 box(81,16.04,162.8,112,2.88,10.6,0xe7e6dd,1)
 box(81,16.59,157.47,109,1.93,.11,0x355269,3)
 for(let j=0;j<31;j++)box(27.2+3.55*j,16.55,157.34,.08,2.08,.29,0xd2d7d7,4)
 box(81,18.59,157.5,110,.56,.41,0xe7e7e0,1)
 box(58,15.38,154.21,32,.59,5.8,0x98552a)
 for(let j=0;j<54;j++)box(42.2+j*.59,15.32,154,.041,.08,5.3,0xcc9851)
 lobby(59.7,156.76,0,10.8,4,PI,8)
 roof(90,183,45,13,18.23);door(60,156.11,13,PI,'创新楼','INNOVATION BUILDING')
 section('Library')
 // Two masses turn across one another. The bottom is recessed under
 // closely spaced vertical blades, the upper lantern uses horizontal ones.
 start()
 vol(281,102,74.1,43,0,4.46,0x263f49,25)
 box(278.96,4.44,102,80,1.22,48,0x354653,4)
 box(278.96,4.44,102,79.4,.096,47.6,0xab8762)
 box(279,5.43,102.5,79.06,6.08,47.1,0x2b4051,25)
 box(279,11.49,102.5,80,.25,48,0x6e807f,4)
 box(281,11.73,102.5,68.9,.82,40.2,0x182b37,4)
 box(287,12.55,100,72.58,.43,45.7,0x455866,4)
 box(287,12.53,100,72.1,.072,45.25,0x997c58)
 box(287,12.98,100,72,9.98,45,0x588499,25)
 box(287,22.96,100,71.8,1.16,44.7,0x162e43,3)
 box(287,24.12,100,72.25,4.86,45.3,0x8ca8b1,25)
 box(287,28.94,100,72.6,.17,45.73,0xced3d2,4)
 plane(287,29.116,100,71.92,45.04,0xafb7b9,26)
 for(let k of [-1,1]){
  box(287+k*36.15,29.11,100,.3,.3,45.7,0xb6c2c4,4)
  box(287,29.11,100+22.69*k,72.6,.3,.35,0xb6c2c4,4)
 }
 for(let L=0;L<4;L++){
  const a=PI*.5*L,s=sin(a),c=cos(a),w=L%2?48:80,hw=L%2?45:72,H=L%2?36:22.5
  const u=279-s*(L%2?39.63:23.65),v=102.5+c*(L%2?39.63:23.65)
  rot(u,v,a);start(274)
  for(let i=0,N=L%2?42:72;i<=N;i++){
   const X=(i/N-.5)*(w-.16),len=(i%5===1?.63:.505)
   box(X,5.12,.22,.122,6.55,len,0x515e5c,4)
   box(X-.042,5.12,.23+len/2,.053,6.55,.055,0xa8a694,4)
  }
  box(0,5.09,.22,w,.13,.78,0x97a19e,4)
  for(let i=0;i<3;i++)box(0,5.78+i*1.87,.0,w,.068,.125,0x71838b,4)
  rot()
  const X=287-s*(H+.04),Z=100+c*(H+.04)
  lines(X,Z,13,hw,9.94,Math.round(hw/1.55),a)
  screen(X-s*.17,Z+c*.17,18.84,hw+.25,4.08,10,.47,a,0x9daeb3)
  screen(X-s*.29,Z+c*.29,24.09,hw+.56,4.84,15,.43,a,0xc3cdcc)
  const ww=L%2?43:74,hh=L%2?37.1:21.52
  lines(281-s*hh,102+c*hh,0,ww,4.44,Math.round(ww/1.62),a)
 }
 roof(285,99,23,28,29.12)
 lobby(318.34,101,0,8.52,3.55,-PI/2,6)
 label(319.11,4.05,101,-PI/2,'图书馆','LIBRARY',8)
 ground(322,101,9,14)
 start(156)
 // Fine reveal under the projecting lower storey.
 for(let s of [-1,1])for(let z=83.8;z<121;z+=5.15)post(281+36.8*s,z,0,4.52,.14,0x89999a,4,8)

 section('Research Institute')
 for(let x of [187,225])wall(x,164,14.5,70,0,17.6,3,3,2.7)
 wall(206,136,25,16,0,17.4,3,2,3.2)
 // Narrow joints between the laboratory wings, and a recess on the south.
 wall(191,193,12,12.6,0,17.4,3,2,3.2)
 for(let x of [187,225])for(let z of [154,173,191])for(let k=0;k<3;k++){
  start(170)
  for(let a of [-1,1])box(x,5.86*k+4.34,z+a*4.87,14.87,.16,8.63,0xa3a9aa,4)
 }
 start();box(225,17.94,164,10.6,2.41,49,0x89969c,26)
 door(232.5,165,11,-PI/2,'武大-杜克研究院','WDR',9)
 section('Community Center')
 wall(283,33,72,20.4,0,18,4,2,3.2)
 wall(361,29,60,29.8,0,19.64,4,2,3.25)
 wall(339,17,15,13,0,20,4,1,3.7)
 // Enclosed overhead link with an open walk beneath
 start()
 // Third-floor link: a ribbon of glazing between two banks of fine louvres.
 box(325,8.91,37.53,13.26,7.53,8.59,0x385a70,25)
 box(325,8.74,37.53,13.33,.23,8.72,0xc3aa88,4)
 for(let s of [-1,1]){
  let z=37.53+s*4.34
  for(let i=0;i<11;i++)box(318.75+i*1.25,8.85,z+s*.09,.069,7.71,.186,0xb7bfbe,4)
  for(let k of [8.91,10.23,13.24,16.39])box(325,k,z,12.76,.106,.24,0xb4bfc0,4)
  for(let k=0;k<26;k++){
   let y=k<8?9.02+k*.15:13.36+(k-8)*.169
   box(325,y,z+s*.032,12.69,.09,.127,0x9ba9b0,4)
  }
 }
 for(let i=0;i<27;i++)box(318.65+i*.493,8.682,37.55,.057,.071,8.53,0x786146,4)
 for(let i=0;i<5;i++)box(286,12.2+i*.52,43.8,62,.12,.82,0x52616c,4)
 portal(283,43.55,72.5,18.6,1.41)
 portal(361,44.52,60.6,20.2,1.7)
 portal(366,46.38,33,11.1,1.44)
 slats(361,44.98,57.4,12.4,3.3,7)
 screen(283,43.82,7.25,69,8.3,15,1.18,0,0x798489)
 screen(360,44.52,8.7,57,8.2,13,.96,0,0x626f73)
 start()
 box(303.7,8.72,44.67,1.18,9.04,1.05,0xd0cec4,1)
 box(355.55,0,45.44,3.16,19.1,1.03,0xe6dfcc,1)
 lobby(308,43.26,0,9.1,3.84,0,8)
 door(308,43.7,12,0,'社区中心西楼','CCT WEST')
 door(371,44.64,13,0,'社区中心东楼','CCT EAST')
 section('Administration')
 wall(420,103,33,53,0,20.6,4,2,3.05,0xa8b4bf)
 start()
 vol(402,103,4.43,52.96,0,20.62,0x3f5d72,25)
 box(411,21,92,17.37,2.24,25,stone,1)
 box(410,21.72,94,17.42,.85,20,0x31434c,3)
 for(let j=0;j<13;j++)box(401.21,21.72,84.4+j*1.55,.12,.95,.038,metal,4)
 // Interlocking steps of white fins fold around a tall glazed lobby.
 rot(399.72,103,PI/2)
 for(let j=1;j<4;j++)box(0,5.15*j-.54,0,53,.78,.142,0x69798a,4)
 for(let j=0;j<=40;j++)box(-26.48+1.324*j,.01,.07,.065,20.6,.219,0x758793,4)
 function finBlock(left,right,y,H,N){
  const w=right-left
  box(left+w*.5,H-.47,.48,w+.365,.51,1.36,0xf5f6f0,1)
  if(y>0)box(left+w*.5,y-.16,.45,w+.41,.39,1.31,0xe9e8e2,1)
  for(let j=0;j<=N;j++)box(left+w*j/N,y,.48,.38,H-y,1.27,0xf0f0e9,1)
 }
 finBlock(-26.36,-9.6,0,20.99,8)
 finBlock(-9.6,8.895,10.78,20.99,9)
 finBlock(11.3,24.45,0,14.29,6)
 finBlock(2.2,11.32,0,6.58,4)
 box(25.38,0,.56,2.13,14.29,1.3,stone,1)
 box(10.07,14.31,-.053,2.18,6.46,.31,0x203c56,25)
 rot()
 lobby(399.42,99.6,.038,9.18,4.12,PI/2,6)
 label(398.93,4.9,99.6,PI/2,'行政楼','ADB',8.4)
 portal(414,130.2,21,16.83,1.22,0)
 section('Visitor Center')
 start()
 vol(422,177,38.7,22,0,6.85,0x556675,25)
 box(422,6.8,177,39.55,.66,23.5,0xc8c9c2,1)
 plane(422,7.474,177,38.6,22.46,0x657079,4)
 for(let s of [-1,1]){
  box(422,0,177+s*11,40,.39,1,stone,1)
  box(422,5.88,177+s*11.09,39.99,1.53,.89,stone,1)
  box(416,.12,177+s*11.14,9.7,6.76,.92,0xe6e4da,1)
  box(438,0,177+s*11.16,7.83,6.82,.94,stone,1)
  lines(407,177+s*11.12,0,8.4,6.1,6,s<0?PI:0)
  lines(427.8,177+s*11.12,0,13.6,6.1,9,s<0?PI:0)
 }
 start()
 for(let z of [166.7,187.3])box(402.44,.01,z,1.31,7.45,2.28,stone,1)
 box(402.49,.01,179.96,.586,7.42,4.04,stone,1)
 for(let i=0;i<=14;i++)box(402.56,0,166+i*22/14,.21,6.81,.087,metal,4)
 // Slender branching steel columns support a flat, partly open sun screen,
 // separate from the reflective wall. The cross beams have exposed ends.
 for(let j=0;j<76;j++)box(398.18,7.62,163.12+j*.375,12.46,.102,.061,0x65737b,4)
 for(let j=0;j<=8;j++){
  let z=163.32+j*3.49
  box(398.02,7.28,z,14.82,.39,.196,0x768083,4)
  box(398.02,7.65,z,14.97,.063,.264,0x99a0a1,4)
  if(j%2===0)continue
  let x=394.8
  box(x,.04,z,.28,5.38,.265,0x798484,4)
  obstacle(x,z,.39,.39,false)
  for(let t of [-1,1])for(let k=0;k<11;k++){
   function fork(i){let a=i/11*PI/2;return [x,5.32+1.97*sin(a),z+t*1.815*(1-cos(a))]}
   beam(fork(k),fork(k+1),.145,.143,0x747f82,8,4)
  }
  box(x,7.16,z,.31,.209,3.76,0x738086,4)
 }
 for(let j=0;j<=8;j++)box(392.08+j*1.46,7.157,177.25,.086,.126,28.33,0x64727b,4)
 for(let z of [167.3,184.66]){
  box(394.79,0,z,2.177,.64,5.34,0xd9d7cc,1)
  box(394.79,.645,z,1.76,.25,4.84,0x78874d,6)
  obstacle(394.79,z,2.23,5.34,false)
 }
 for(let k=0;k<4;k++)box(398.07+k*.52,.015,174.56,6.82-k*.82,.058+.054*k,7.36,stone,1)
 lobby(402.38,174.6,.18,5.9,4.43,PI/2,4)
 label(401.8,5.17,174.6,PI/2,'访客中心','VISITOR CENTER',5.3)

 section('Sports Complex')
 wall(450,26,74,36,0,17.34,4,2,3.46)
 wall(448,22,73,26,9.6,11.1,2,3,2.1)
 wall(523,26,70,36,0,15.76,3,2,3.9)
 wall(525,19,65,19,16.15,3.7,1,2,3.3,0x798d98)
 roof(440,22,44,14,21.1)
 portal(448,44.5,69,21.46,1.67,0,0,0xb98751)
 slats(448,45,65,11.6,6.8,13,0,0x445973)
 portal(510,44.5,32,16.2,.91,0)
 split(539,44.33,34,14.9,24,0,0,0x8b98a0,.56)
 start()
 box(454,6.8,46,79,.65,6,0xf2eee4,1)
 for(let i=0;i<16;i++){
  let x=416+i*5
  post(x,48,0,6.85,.14,metal)
  obstacle(x,48,.28,.28,false)
 }
 start()
 box(436.5,7.41,44.99,5.36,13.18,.39,0xe4e2d7,1)
 box(472.55,7.41,44.99,3.69,13.18,.39,0xe4e2d7,1)
 box(413.36,7.44,24,1.9,13.86,39.8,stone,1)
 for(let j=0;j<=31;j++)box(411.95,8.04,4.5+j*1.24,1.22,13.2,.12,0xe7e8de,1)
 screen(448,44.89,8.53,65.31,10.35,16,.9,0,0x616d73)
 lobby(450,44.13,0,14.8,4.13,0,12)
 door(450,44.56,19,0,'综合体育馆','SPORTS COMPLEX')
 section('Athletics')
 start()
 ground(502,-83,92,170,0x478756,5,.036)
 function track(rx,rz,color,h){
  for(let j=0;j<2;j++)for(let i=0;i<44;i++){
   let t=(j+i/44)*PI,t1=t+PI/44,z=j?-125.2:-40.8
   quad(tr(502+cos(t)*rx,h,z+sin(t)*rx),tr(502+cos(t1)*rx,h,z+sin(t1)*rx),tr(502+cos(t1)*rz,h,z+sin(t1)*rz),tr(502+cos(t)*rz,h,z+sin(t)*rz),color)
  }
  for(let s of [-1,1])plane(502+s*(rx+rz)*.5,h,-83,rz-rx,84.4,color)
 }
 track(36.5,46.31,0xb85944,.065)
 for(let j=0;j<=8;j++)track(36.5+j*1.22,36.58+j*1.22,0xfff6e8,.082)
 for(let i=0;i<13;i++)plane(502,.042,-131+i*8,64,8,i%2?0x499454:0x55a356,5)
 for(let k of [-1,1]){
  plane(502+k*31.9,.051,-83,.13,104,white);plane(502,.051,-83+52*k,64,.15,white)
  for(let t of [-1,1]){
   post(502+3.65*t,-83+k*52,0,2.4,.067,white)
   plane(502+20.12*t,.05,-83+k*43.8,.14,16.5,white)
   plane(502+9.18*t,.052,-83+k*49.22,.12,5.5,white)
  }
  plane(502,.05,-83+35.56*k,40.3,.14,white);plane(502,.05,-83+46.5*k,18.45,.14,white)
  box(502,2.37,-83+k*52,7.4,.12,.12,white)
  for(let j=-11;j<=11;j++)box(502+j*.32,0,-83+k*53.2,.019,2.35,.02,white)
  for(let j=0;j<9;j++)box(502,j*.29,-83+k*53.2,7.3,.018,.02,white)
 }
 plane(502,.05,-83,64,.14,white)
 for(let i=0;i<54;i++){
  let a=i*TAU/54,b=(i+1)*TAU/54
  path(502+cos(a)*9.15,-83+sin(a)*9.15,502+cos(b)*9.15,-83+sin(b)*9.15,.16,white,0,.061)
 }
 for(let z of [-141,-104,-51,-15])for(let x of [454,559]){
  post(x,z,0,22,.17,metal,4)
  box(x,21.43,z,.33,1.4,5.24,steel)
  box(x+(x<500?.18:-.18),21.51,z,.045,1.1,4.95,white,9)
 }
 for(let i=0;i<8;i++)box(549.7+i,0,-83,1,.4+i*.36,65,i%2?0x4083b0:0x2e5984)
 obstacle(553.2,-83,8,65,false);box(553.7,5.58,-83,10,.33,65,white)
 for(let z of [-143,-18]){
  ground(446,z,17.6,32.5,0x389282,7,.059)
  plane(446,.069,z,11.8,24,0x2775a6)
  for(let i of [-1,1]){
   plane(446,.072,z+11.9*i,11.8,.085,white)
   plane(446+i*5.84,.073,z,.095,24,white)
   plane(446,.074,z+6.4*i,9,.09,white)
   plane(446+i*4.5,.075,z,.09,24,white)
  }
  plane(446,.072,z,.095,12.8,white)
  box(446,.09,z,13,.96,.04,0x263f48);box(446,.99,z,13,.052,.076,white)
  obstacle(446,z,13,.08,false)
 }
 section('Graduate Center')
 wall(205,-15.2,52,17.2,0,20.2,5,3,2.21)
 portal(205,-6.44,53,20.56,1.42)
 section('Student Residences')
 function court(x,z,w,side,accent,tall){
  const floors=tall?5:4,drop=tall?0:2.66
  baseY=tall?24.6/17.13:20.7/(17.13-drop)
  start()
  const stoneLite=0xe6e5dd,alloy=0x868f96
  // Courtyard ends rise one floor above the inner bars. Each bay
  // has a reveal, an outer sill, a flush spandrel and a smaller opening sash.
  vol(x,z,w-.4,13.6,0,3.19,0x365060,25)
  box(x,3.17,z,w,13.79-drop,13.81,stoneLite,1)
  box(x,16.95-drop,z,w+.17,.17,13.96,0xbdbfbc,4)
  plane(x,17.13-drop,z,w-.65,13.25,0x90999c,4)
  for(let s of [-1,1]){
   const Z=z+s*6.95
   const num=Math.round(w/3.22)
   start(280)
   for(let j=0;j<num;j++){
    let X=x+(j+.5-num*.5)*w/num
    if(j%2==0)box(X,.01,Z,.44,3.36,.5,0xdad9d0,1)
    box(X,.03,Z,.078,3.22,.17,alloy,4)
    for(let k=0;k<floors-1;k++){
     let Y=3.8+k*3.27
     box(X,Y,Z+s*.036,2.42,2.26,.106,0x5d6873,4,false)
     box(X,Y+.078,Z+s*.115,2.29,2.102,.068,0x476172,25,false)
     if(k===0||k===floors-2||iClose(x,z)){
      for(let t of [-1,1])box(X+t*1.161,Y,Z+s*.211,.077,2.22,.37,0xaab0af,4,false)
      box(X,Y+2.19,Z+s*.211,2.46,.089,.382,0xc6c6bf,4)
      box(X,Y+.025,Z+s*.209,2.46,.099,.382,0x879199,4)
      box(X,Y+.75,Z+s*.17,2.36,.035,.065,alloy,4)
      box(X+.482,Y+.02,Z+s*.17,.04,2.18,.065,alloy,4)
     }
    }
   }
   wall(x+s*(w/2-6.1),z+side*7,12.2,s===-1?22:19,0,16.98-drop,floors,0,3.4)
  }
  function iClose(X,Z){return Z>-75||X<310}
  // The common room projects from floors 2–4. Deep crimson sides,
  // three glazed floors and paired supports, with space underneath.
  start()
  for(let s of [-1,1]){
   let X=x+8*s,Z=z+8.52*s,outer=Z+2.43*s
   box(X,3.42,Z,8.52,10.86,4.83,accent,0)
   box(X,4.07,outer,7.3,9.63,.1,0x365375,25)
   for(let j=1;j<3;j++)box(X,3.72+j*3.24,outer+s*.083,7.4,.63,.12,0x333e4c,4)
   for(let j=0;j<6;j++)box(X+(j-2.5)*1.455,4.07,outer+s*.13,.053,9.69,.094,0x596776,4)
   for(let j=0;j<3;j++)box(X,5.08+j*3.26,outer+s*.118,7.33,.053,.084,0x849290,4)
   for(let k of [-1,1]){
    box(X+3.953*k,3.42,outer+s*.167,.62,10.86,.41,accent)
    box(X,8.85+5.151*k,outer+s*.167,8.51,.56,.41,accent)
    for(let b of [-1,1])beam([X+k*2.39,.025,Z+s*1.49],[X+2.39*k+1.14*b,3.46,Z+s*1.49],.146,.144,0xadb5b6,9,4)
    obstacle(X+k*2.39,Z+s*1.49,.49,.49,false)
   }
   for(let j=0;j<8;j++)box(X+4.28,3.46,Z+(j-3.5)*.61,.04,10.78,.03,rgb(accent,.73),4)
  }
 }
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
  let x=j?397:293,z=-133+i*36-(j?7:0)
  court(x,z,82-3*j,i%2?-1:1,j?0xd52732:0xcc2026,i===0||i===3)
 }
 section('Employee Center')
 for(let z of [85,138])for(let x of [479,535]){
  let s=x<510?1:-1
  wall(x,z,24,12,0,14.8,4,0,3.55,0xd6ccb9)
  wall(x-6*s,z+16,12,24,0,15,4,1,4)
  wall(x+3*s,z+32,30,12,0,14.8,4,0,3.4)
 }
 for(let z of [84,118,139,172])wall(507,z,22,11,0,14.22,4,1,3.3)
 section('Service buildings')
 wall(105,-114,75,25,0,9.7,2,1,3.83)
 wall(204,-112,48,25,0,7.04,1,1,3.83)
 section('Kunshan Square')
 start()
 // The 28.24-metre tapering blades, the reflecting pool and the southern entrance.
 let [SX,SZ]=SCULPT
 ground(362,184,57,26,0xd4c7b1,7,.075)
 // Low stepped stone edge and sculpted reflective panels at the base.
 function rim(rx,rz,y,h,c,m){
  for(let j=0;j<60;j++){
   const u=j*TAU/60,v=(j+1)*TAU/60
   let edge=(a,Y)=>tr(SX+rx*cos(a),Y,SZ+rz*sin(a))
   quad(edge(u,y),edge(v,y),edge(v,y+h),edge(u,y+h),c,m)
   tri(edge(u,y+h),[SX,y+h,SZ],edge(v,y+h),c,m)
  }
 }
 rim(12.63,9.87,.079,.127,0x414c50,4)
 rim(12.22,9.46,.205,.131,0x626a6e,4)
 rim(11.91,9.15,.336,.011,0x367587,13)
 rim(5.37,3.85,.351,.161,0x838c93,4)
 obstacle(SX,SZ,24,18,false)
 // Polished, undulating relief on either side of the central opening.
 for(let side of [-1,1])for(let i=0;i<58;i++){
  const a=TAU*i/58
  function tile(t){
   let r=2.9+.82*sin(3*t)+.56*cos(5*t)+.48*sin(9*t)
   return tr(SX+side*(6.1+cos(t)*r),.72+.11*sin(t*6)+.062*cos(7*t),SZ+3.65+.74*r*sin(t))
  }
  const p=tile(a),q=tile(a+TAU/58)
  tri(p,q,tr(SX+side*6.1,.91,SZ+3.65),0xa7becb,4)
  quad(p,q,[q[0],.35,q[2]],[p[0],.35,p[2]],0x637888,4)
 }
 // A fluted double arch. The centre line remains visible all the way up.
 for(let side of [-1,1])for(let face of [-1,1]){
  function fluting(i,u){
   const v=i/24
   let h0=4.36*(1-Math.pow(v,1.64))+.52
   const Y=h0+(28.24-h0)*u,t=(Y-.52)/27.72
   let inner=.11+.18*Math.pow(1-t,3)
   let outer=.73+3.84*Math.pow(max(0,1-t),1.45)-.12*Math.pow(t,30)
   let depth=(.5+1.6*(1-t))*(.25+.75*Math.sin(Math.PI*v)**.63)
   return tr(SX+side*(inner+(outer-inner)*v),Y,SZ+face*depth)
  }
  for(let j=0;j<22;j++)for(let i=0;i<24;i++){
   const u=j/22,v=(j+1)/22,A=fluting(i,u),B=fluting(i+1,u),C=fluting(i+1,v),D=fluting(i,v)
   quad(A,B,C,D,rgb(0xd9dfe0,.8+.132*Math.sin(i*.225)+.07*(i%2)),4)
   beam(A,D,.032,.032,0xf0f1eb,4,4)
   if(j===21)quad(D,C,[C[0],C[1],SZ],[D[0],D[1],SZ],0xbfc6c7,4)
   if(i===0||i===23){
    const p=i===0?A:B,q=i===0?D:C
    quad(p,q,[q[0],q[1],SZ],[p[0],p[1],SZ],0xaab1b8,4)
   }
  }
 }

 for(let s of [-1,1])box(362+s*25,.12,202,13,.48,1.9,0x74787c,1)
 for(let k=0;k<3;k++)post(336+k*2.8,202,.5,10,.081,metal)
 // Looping garden south of the library
 function garden(i){let a=i*TAU/94;return [282+28*cos(a),164+14*sin(2*a)]}
 for(let j=0;j<94;j++)path(...garden(j),...garden(j+1),3.7,0xe9d3a8,7,.037)
 for(let [x,z,w,d] of POOLS){
  start()
  box(x,.088,z,w,.22,d,0x354448,4)
  plane(x,.318,z,w-.77,d-.77,0x308694,13)
  obstacle(x,z,w,d,false)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   box(x+i*2.61,.321,z+j*2.2,.3,.08,.3,0xeffcff,9)
  }
 }
 // Western basketball courts
 section('West Court');start()
 ground(-70,166,19,35,0x328a81,7,.059)
 plane(-70,.07,166,15,28,0xb16b4a)
 for(let s of [-1,1]){
  plane(-70+s*7.46,.08,166,.125,28,white);plane(-70,.08,166+14*s,15,.122,white)
  box(-70,0,166+13*s,.19,3.22,.22,metal);box(-70,3.11,166+12.6*s,2,1.07,.09,white)
  plane(-70,.076,166+11*s,5,5.9,0x236d73)
 }
 plane(-70,.078,166,15,.12,white)


 section('Walks & lighting')
 function lamp(x,z,small=false){
  start(small?122:210)
  let h=small?.64:4.15
  post(x,z,.01,h,small?.084:.065,0x374651)
  if(!small){
   post(x,z,0,.4,.132,steel)
   beam([x,h-.1,z],[x,h+.36,z],.095,.33,0xffefbc,8,9)
   beam([x,h+.36,z],[x,h+.47,z],.52,.11,0x506170,8,4,true)
  }else post(x,z,h-.06,.13,.087,0xffdfa5,9)
  lights.push([x,h+(small?0:.16),z,small?1:2])
 }
 for(let x=-58;x<78;x+=12)if(abs(x)>3)lamp(x,-28.3)
 for(let z=5;z<101;z+=15)lamp(-37+(z+2)*.19-1.1,z)
 for(let s of [-1,1])lamp(1.81*s,-21,true)

 for(let x=172;x<=549;x+=22.6)if(x<326||x>416)lamp(x,71.7)
 for(let x of [166.6,237.34,329.31,395.68])for(let z=51;z<152;z+=19.7)lamp(x,z)
 function bench(x,z,angle=0){
   rot(x,z,angle);start(123)
   for(let s of [-1,1])box(s*.85,.015,0,.095,.4,.54,steel)
   for(let i=-2;i<=2;i++)box(0,.41,.125*i,2.44,.092,.107,wood)
   for(let i=0;i<3;i++)box(0,.57+.123*i,-.31,2.44,.106,.062,wood)
   for(let s of [-1,1])box(s*.85,.38,-.33,.067,.47,.062,steel)
   obstacle(0,0,2.35,.58,false);rot()
 }
 for(let i of [12,30,52,66])bench(i,-30.8)
 for(let i of [-14,-31,-51,-68])bench(i,-30.8)
 for(let i of [-8.7,-13.6])bench(i,12.97,PI)
 for(let z of [56,81,124,139]){
  bench(72,z,PI/2);bench(173,z,-PI/2);bench(237,z,PI/2);bench(327,z,-PI/2)
 }
 function banner(x,z,a=0){
  start(160);rot(x,z,a);post(0,0,0,5.8,.05,metal)
  box(.59,5.53,0,1.29,.053,.06,steel)
  box(.65,3.08,0,1.05,2.44,.06,navy)
  for(let j=0;j<4;j++)box(.63,3.23+j*.07,0,1.02-j*.14,.028,.067,0x8bcae2)
  for(let s of [-1,1]){let [x,y,z]=tr(.65,4.48,.04*s);label(x,y,z,a+(s==1?0:PI),'DKU','',.88)}
  rot()
 }
 for(let x of [-39,-25,25,39,61])banner(x,-28.7)
 for(let x of [52,87,131,168,245,312,395,413])banner(x,74.1)
 for(let x of [328,395])for(let z of [70,92,116,140])banner(x,z)
 // miniatures for scale, backpacks, poses and bicycles
 section('Campus life')
 function person(x,z,a,t=1){
  rot(x,z,a);start(112)
  const top=pick([0xd3ac52,0xf7e6d6,0x233d6f,0xf2eee2,0xc67657,0x4b7e8a]),pants=pick([0x3d506a,0x2e3441,0x6c857d])
  const alt=sin(x*53+z*11),mark=abs(alt),scale=.912+.1*mark,step=.16+.065*alt
  const skin=rgb(0xf5bd95,.87+.12*alt),hair=alt<.4?0x302524:0x402f2d,bag=alt<-.5?0x925338:0x27384d
  // Horizontal profiles allow the shoulders, clothing and head to taper
  // independently. Each person is oriented in the local +Z direction.
  const p=(X,Y,Z)=>[X,.036+Y*scale,Z]
  function form(C,bands,n=10){
   let prev
   for(let [y,u,v,zc=0,xc=0] of bands){
    let ring=[]
    for(let j=0;j<n;j++)ring.push(tr(...p(xc+u*cos(TAU*j/n),y,zc+v*sin(TAU*j/n))))
    if(prev)for(let j=0;j<n;j++){let k=(j+1)%n;quad(prev[j],prev[k],ring[k],ring[j],C)}
    prev=ring
   }
  }
  function ball(x,y,z,w,h,d,col,n=8){
   form(col,[[-1,0],[-.7,.714],[0,1],[.7,.714],[1,0]].map(([u,v])=>[y+h*u,w*v,d*v,z,x]),n)
  }
  for(let s of [-1,1]){
   let knee=s*step*.5+.056,heel=step*s,ankle=.093+(s<0?.048:0)
   form(pants,[[ankle,.061,.063,heel,s*.104],[.31,.077,.081,.68*heel,s*.10],[.47,.072,.083,knee,s*.094],[.71,.088,.092,knee*.38,s*.087],[.90,.095,.106,0,s*.081]],9)
   form(stone,[[0,.057,.119,heel+.055,s*.104],[.029,.061,.132,heel+.055,s*.104],[.069,.058,.128,heel+.055,s*.104],[ankle+.045,.045,.056,heel,s*.104],[ankle+.052,0,0,heel,s*.104]],9)
   let el=[s*.242,1.099,-s*.091-.028],hand=[s*.234,.85,-s*step+.068]
   beam(p(s*.174,1.354,.022),p(...el),.079,.063,top,8)
   ball(...el,.063,.071,.063,top)
   beam(p(...el),p(...hand),.061,.045,top,8)
   ball(hand[0],.808,hand[2]+.015,.036,.074,.049,skin)
   ball(s*.102,1.572,.065,.025,.038,.025,skin)
  }
  form(top,[[.816,.137,.079],[.833,.191,.132],[.9,.19,.133],[1.044,.16,.106],[1.2,.18,.121,.026],[1.326,.216,.113,.032],[1.382,.185,.091,.029],[1.427,.084,.066,.035],[1.427,0,0,.035]],12)
  beam(p(0,1.385,.037),p(0,1.529,.06),.069,.058,skin,10)
  form(skin,[[1.458,.031,.048,.105],[1.5,.084,.093,.072],[1.573,.103,.109,.063],[1.64,.106,.106,.058],[1.693,.078,.097,.067],[1.729,0,0,.055]],14)
  ball(0,1.558,.167,.015,.029,.021,rgb(skin,.945))
  for(let s of [-1,1])ball(.043*s,1.59,.165,.016,.006,.005,hair,6)
  form(hair,[[1.518,.074,.044,-.013],[1.582,.107,.083,.022],[1.629,.117,.122,.05],[1.664,.117,.127,.055],[1.713,.092,.113,.049],[1.738,.056,.079,.047],[1.754,0,0,.045]],14)
  if(alt<-.44)ball(0,1.477,-.044,.077,.152,.062,hair)
  if(t&&alt<.72){
   form(bag,[[.878,.06,.04,-.159],[.9,.14,.075,-.161],[.989,.16,.097,-.172],[1.226,.155,.091,-.142],[1.318,.119,.069,-.121],[1.346,0,0,-.102]],12)
   form(rgb(bag,1.28),[[.947,.113,.032,-.245],[1.067,.108,.029,-.247],[1.09,0,0,-.245]],10)
   for(let s of [-1,1]){
    beam(p(.114*s,1.37,-.106),p(.106*s,1.406,.053),.027,.023,bag,6)
    beam(p(.106*s,1.406,.053),p(.117*s,1.232,.125),.024,.024,bag,6)
    beam(p(.117*s,1.232,.125),p(.174*s,1.032,-.019),.023,.02,bag,6)
   }
  }
  rot()
 }
 for(let p of [[-15,34.2,.9],[28,34.2,-1.3],[-6.69,35.53,.4],[-10.7,4.27,1.3],[-11.58,4.6,-1.3],[-12,-28,1.6],[-34,-31,-1],[40,-29,1],[44,23,0],[44,24,3],[86,47,2],[177,38,.5],[181,40,2],[241,48,-1],[325,89,1],[322,89,-2],[339,104,2],[342,104,-1],[193,90,0],[387,45,1],[365,146,0],[369,149,2.1],[396,118,1],[434,52,-.45],[128,154,2]])person(...p)
 function bike(x,z,a){
  rot(x,z,a);start(70)
  let col=pick([0xe5ad37,navy,0x406157,0x94bec8])
  for(let s of [-1,1]){
   let xx=s*.49
   for(let j=0;j<12;j++){
    let t=j*TAU/12,U=(j+1)*TAU/12
    quad(tr(xx+.33*cos(t),.36+.33*sin(t),0),tr(xx+.33*cos(U),.36+.33*sin(U),0),tr(xx+.287*cos(U),.36+.287*sin(U),0),tr(xx+.287*cos(t),.36+.287*sin(t),0),0x263136)
   }
   beam([xx,.36,0],[0,.34,0],.025,.025,col,4)
   beam([xx,.36,0],[xx-.18*s,.87,0],.03,.03,col,4)
   beam([0,.34,0],[xx-.18*s,.83,0],.026,.026,col,4)
  }
  box(-.31,.87,0,.21,.06,.14,black);box(.33,.9,0,.054,.05,.458,black)
  rot()
 }
 for(let j=0;j<8;j++)for(let x of [81,212,260,401])bike(x+j*.94,50.6,r(.89,1.12))

 section('Planting')
 function blob(x,y,z,w,h,d,c,n=6){
  let top=tr(x+w*r(-.22,.22),y+h,z+d*r(-.22,.22)),bt=tr(x,y-h*.83,z),phase=r(0,TAU)
  let up=[],lo=[]
  for(let j=0;j<n;j++){
   let a=phase+TAU*j/n
   up.push(tr(x+cos(a)*w*r(.6,.96),y+h*r(.23,.72),z+sin(a)*d*r(.62,.96)))
   lo.push(tr(x+cos(a+.45)*w*r(.75,1.1),y-h*r(.13,.51),z+sin(a+.45)*d*r(.67,1.08)))
  }
  for(let j=0;j<n;j++){
   let k=(j+1)%n
   tri(up[j],top,up[k],rgb(c,r(1.05,1.24)),6)
   tri(up[j],up[k],lo[j],rgb(c,r(.81,1.02)),6)
   tri(up[k],lo[k],lo[j],rgb(c,r(.69,.95)),6)
   tri(lo[k],bt,lo[j],rgb(c,r(.51,.75)),6)
  }
 }
 const summer=[0x315e4c,0x8a9941,0x48783f,0x386955,0x49734c,0x4e6034,0xa0ad55,0x7b893d,0xb65f2f,0x819245]
 const gold=[0xbd4722,0xd69c2b,0xc77731,0xdba83a,0xa2391d,0xc8562d]
 function tree(x,z,h=7,c=pick(summer),kind=0){
  let width=h*(kind==1?.214:r(.27,.387)),ht=h*(kind==1?.37:.32),y=h-ht
  let t=h*.015
  if(blocks.some(([X,Z,W,D,a])=>W>3&&D>3&&Math.abs(x-X)<W+D&&Math.abs(z-Z)<W+D&&Math.abs((x-X)*cos(a)+(z-Z)*sin(a))<W*.5+.38&&Math.abs((z-Z)*cos(a)-(x-X)*sin(a))<D*.5+.38))return
  start(450)
  beam([x,.01,z],[x,h*.75,z],t*1.41,t*.35,0x645240,6)
  mapTrees.push([x,z,width])
  if(x>-150&&x<570&&z>-171&&z<235)obstacle(x,z,t*1.6,t*1.6,false)
  const treeDetail=x<129&&x>-98&&z>-59&&z<167?161:119
  start(1290,treeDetail);blob(x,y,z,width,ht,width,rgb(c,.87),7)
  // An irregular inner canopy, tapered boughs and small, overlapping sprays.
  // Sprays use a separate masked material and a geometry-only LOD in the GLB.
  start(treeDetail)
  blob(x,y,z,width*.61,ht*.70,width*.57,rgb(c,.68),8)
  const rich=x>-90&&x<120&&z>-55&&z<125
  for(let j=0;j<9;j++){
   const a=j*2.39996+r(-.32,.32),vertical=(j+.75)/9,radial=width*(.88-vertical*vertical*.42)
   const X=x+cos(a)*radial,Z=z+sin(a)*radial,Y=y+ht*(vertical*1.5-.79)+r(-.15,.16)
   const J=[x+cos(a)*radial*.52,h*(.379+vertical*.29),z+sin(a)*radial*.42]
   beam([x,h*(.24+vertical*.28),z],J,t*.66,t*.321,0x615543,4)
   beam(J,[X,Y,Z],t*.33,.015,0x564835,3)
   const col=rgb(c,.73+.29*vertical+r(-.098,.075))
   blob(X,Y,Z,width*.387,ht*.36,width*.36,col,5)
   const N=rich?29:12
   for(let k=0;k<N;k++){
    const theta=k*2.399+r(-.17,.17),bp=r(-.84,1.2),b=cos(bp),R=width*r(.38,.59)
    const xx=X+cos(theta)*b*R,zz=Z+sin(theta)*b*R,yy=Y+sin(bp)*ht*.49
    const radius=width*r(.102,.258),dd=radius*r(.47,1.57)
    const tilt=theta+r(-1.1,1.1),dx=cos(tilt)*radius,dz=sin(tilt)*radius
    let A=[xx-dx,yy-.36*dd,zz-dz],B=[xx+dx,yy-.4*dd,zz+dz],C=[xx-dz*.31,yy+dd,zz+dx*.31]
    tri(A,B,C,rgb(col,r(.84,1.33)+.11*sin(bp)),24)
    if(!rich||k%3)continue
    tri([xx-.74*dz,yy+.53*dd,zz+.74*dx],[xx+.74*dz,yy+.41*dd,zz-.74*dx],[xx,yy-dd*.68,zz],rgb(col,r(.74,1.18)),24)
   }
  }

 }
 for(let x=-58;x<76;x+=5.25)if(abs(x)>6&&abs(abs(x)-26)>4)tree(x,-29.4,r(4.4,7.3),pick(rand()<.44?gold:summer),1)
 for(let x of [-69,-54,-43,-22,-15,-10,10,15,22,34,40,52,66,78])tree(x,-27.8,r(4.6,7),pick(rand()<.42?gold:summer))
 for(let x of [-6,6])for(let z=-39;z>-64;z-=5.3)tree(x,z,6.4,pick(gold),1)
 for(let z=0;z<100;z+=7.5)if(z<26||z>40)tree(-39.2+z*.196,z,r(5.7,8.2),pick(rand()<.4?gold:summer))
 for(let z of [-4,3,48])tree(z<0?44:43+max(0,z-36)*.255,z,r(5.3,7.5),pick(gold))
 for(let z=52;z<132;z+=9.1)for(let x of [64,88])if(z<105||x>70)tree(x,z,r(5.9,8.3),pick(rand()<.32?gold:summer))
 for(let x=8;x<31;x+=5.9)tree(x,104,r(4,7),pick(rand()<.4?gold:summer))
 for(let x of [154,174,227,237,326,395,444,456])for(let z=8;z<184;z+=8.6){
  if(z>=42&&z<81||x>=323&&z<75||x===326&&(z<136||z>160)||x===395&&z>148||x===444&&z>159||x===174&&z<115||x===227&&z>122||x===237&&z>151)continue
  tree(x,z,r(5.2,7.3),pick((x===174||x===227)?gold:summer),1)
 }
 for(let x=242;x<551;x+=8.55){
  if(x<304||x>422)tree(x,71,r(5.8,8.4),pick(rand()<.3?gold:summer),1)
  if((x<310||x>420)&&abs(x-450)>7)tree(x,49.4,r(4.5,7.1),pick(rand()<.38?gold:summer),1)
 }
 for(let x=248;x<317;x+=7.1)for(let z=142;z<195;z+=8.4)if(rand()>.35&&abs(z-164)>5)tree(x+r(-1.1,1.1),z,r(4.5,8.8),pick(rand()<.47?gold:summer))
 for(let x=188;x<435;x+=9.1)for(let z of [-82,-5.3,5])if((x<342||x>350)&&!(x>=278&&x<=332&&z<0&&z>-8))tree(x,z,r(4.7,7.9),pick(rand()<.35?gold:summer),1)
 for(let i=0;i<4;i++)for(let j=0;j<(i%2?31:64);j++){
   let x=i%2?(i==1?-143:564)+r(-6,6):r(-146,550),z=i%2?r(-153,225):(i==0?-164:229)+r(-4,4)
   if(abs(x-362)>42||z<0)tree(x,z,r(9,17),pick(summer))
 }
 for(let x=-100;x<548;x+=8.6)if(abs(x-360)>47)tree(x,212,r(5.8,10.1))
 for(let x of [-90,-64,113,135])for(let z=-62;z<0;z+=11)tree(x,z,r(4,7),pick(summer))
 for(let z=105;z<209;z+=9.2)tree(-47,z,r(6,10),pick(summer))
 // Planted timber seating islands and perennial borders
 function border(x,z,w,d,count,palette){
  start(165);box(x,.05,z,w,.16,d,0x7f6352,1)
  box(x,.2,z,w-.12,.1,d-.12,0x456c3e,6)
  for(let i=0;i<count;i++){
   let u=x+r(-.47,.47)*w,v=z+r(-.47,.47)*d,H=r(.43,.81),W=r(.104,.216)
   let a=pick(palette)
   tri([u,.27,v],[u-.042,.28,v+.022],[u,H,v-.035],0x43844a,6)
   for(let k=0;k<4;k++){
    let t=k*PI/2+i,T=t+1.45
    tri([u,H,v],[u+W*cos(t),H+.073,v+W*sin(t)],[u+W*cos(T),H+.086,v+W*sin(T)],k%2?a:rgb(a,.87),18)
   }
  }
 }
 const poppy=[0xff7152,0xff9b21,0xef4737,0xffc931,0xffefae],violet=[0xba7bf3,0xf88ca9,0xa862bf,0xffdad7,0xd64384]
 for(let s of [-1,1]){
  border(s*10.7,-11.7,8.1,.72,95,poppy)
  border(s*13.7,-7,4.2,.7,65,violet)
  border(s*22.5,-26.8,30,1.48,190,s<0?poppy:violet)
  border(s<0?-21:33,36.67,14,.54,67,s<0?violet:poppy)
 }
 for(let [x,z,w,d] of [[152,44,1.6,28],[152,83,1.6,34],[171,60,1.4,28],[251,74,22,1.1],[391,175,1.13,20],[433,48,17,1.28],[200,43,39,1.21],[413,141,24,1.33],[320,152,1.44,22],[63,96,1.43,43]])border(x,z,w,d,125,pick([violet,poppy]))
 for(let x of [258,277,298,443,468,493])for(let z of [50,70]){
  start();box(x,.12,z,15,.31,1.35,0x906149);box(x,.42,z,14.8,.09,1.25,0xac8057);obstacle(x,z,15,1.35,false)
 }


 function hedge(x,z,w,d,n=14){
  start(237)
  box(x,.04,z,w,.51,d,0x416044,6)
  for(let i=0;i<n;i++){
   let X=x+r(-.48,.48)*w,Z=z+r(-.49,.49)*d
   blob(X,.52,Z,r(.44,.9),r(.26,.63),r(.42,.78),pick([0x60813e,0x426738,0x798d34,0x31573b]),4)
  }
 }
 for(let x of [-53,-32,-12,18,44,65])hedge(x,-27.7,14,1.2,19)
 for(let z=61;z<150;z+=17){hedge(77,z,1.9,15,20);hedge(241,z,1.4,12,12);hedge(172,z,1.3,13)}
 hedge(43.6,14,1.08,8);hedge(187,119,22,1.8);hedge(300,130,28,1.8)
 // Lily pads and rushes sit on separate beds around the pavilion and lake edges
 for(let x=-11;x<31;x+=4.8)tree(x,106.7,r(6.3,9.2),pick(summer))
 for(let x=37;x<98;x+=6.4)tree(x,147.61,r(6.5,9.1),pick(summer))
 for(let side of [-1,1])for(let j=0;j<(side<0?5:4);j++){
  const X=side*4.7,Z=-10.45+j*5.13
  tree(X,Z,5.6+1.1*rand(),pick([0xa99c48,0x799445,0x547544,0xb99e48]),1)
  start(90)
  for(let f of [1,-1])for(let t of [1,-1])beam([X+f*1.12,.117,Z+t*.82],[X+f*.065,2.18,Z+t*.065],.036,.023,0x907c60,5)
 }
 for(let x of [389.4,392.1])for(let z of [167.2,184.8]){tree(x,z,4.36+r(.12,.66),pick(summer),1);hedge(x,z,1.25,3.25,8)}
 for(let z of [82.6,87,91.6,115.4,120,124.6])tree(395,z,5.6,pick(summer),1)
 for(let x of [258,264,271,284,290,306,318,324]){tree(x,-11.38,4.4,pick(summer),1);hedge(x,-11.45,3.91,1.26,10)}
 for(let z of [85,90.9,113.9,118.9])hedge(321,z,2.84,4.71,15)
 for(let x=246;x<320;x+=4.56)hedge(x,76,4.46,1.15,7)
 section('Water garden')
 function lilies(x,z,w,d,N){
  start(135)
  for(let j=0;j<N;j++){
   let a=r(0,TAU),R=sqrt(rand()),X=x+R*cos(a)*w,Z=z+R*sin(a)*d,y=water+r(.009,.044),s=r(.071,.287)
   if(!inside(lake,X,Z))continue
   let c=pick([0x6d9644,0x498452,0x437857,0x6a9a59,0x92b758,0x7f9850,0x89ad59])
   let p=tr(X,y,Z)
   for(let j=0;j<7;j++){
    let t=a+j*.85
    tri(p,tr(X+s*cos(t+.85),y+.022,Z+s*sin(t+.85)),tr(X+s*cos(t),y+.018,Z+s*sin(t)),c,6)
   }
   if(rand()<.034){
    const R=r(.076,.146),h=y+r(.072,.145)
    for(let k=0;k<13;k++){
      let t=TAU*k/13+1.81*k,ar=k<8?R:R*.61,high=k<8?.054:.107
      const radius=ar*.55
      let u=tr(X+radius*cos(t-.52),h+.026,Z+radius*sin(t-.52)),v=tr(X+radius*cos(t+.52),h+.026,Z+radius*sin(t+.52))
      const tip=tr(X+ar*cos(t),h+high,Z+ar*sin(t)),base=tr(X,h-.046,Z)
      tri(base,u,v,0xd35370,18);tri(u,tip,v,k%2?0xffb5c3:0xffdae0,18)
    }
    post(X,Z,h-.04,.069,.029,0xfbc547,18,5)
   }
  }
 }
 function rush(x,z,w,d,N,high=1){
  start(132)
  for(let j=0;j<N;j++){
   let X=x+r(-w,w)/2,Z=z+r(-d,d)/2,Y=water+.012,H=r(.26,1.03)*high
   let a=r(0,TAU),col=pick([0xa1b846,0x738d30,0x51793c,0x377451,0xc7bd54,0x92a745])
   for(let k=0;k<4;k++){
    let t=a+k*1.52,b=r(.1,.48)*high
    tri(tr(X-.046,Y,Z),tr(X+.047,Y,Z+.036),tr(X+b*cos(t),Y+H*r(.58,1.24),Z+b*sin(t)),rgb(col,r(.72,1.19)),6)
   }
  }
 }
 rush(10.65,48.35,22.28,1.12,580,1.23)
 for(let j=0;j<10;j++)lilies(r(-10,37),r(52,94),r(6,11),r(4,9),322)
 for(let s of [-1,1]){
   for(let z of [17,24.4,29.5]){
    lilies(s*4.08,z,2.2,3.45,101);rush(s*2.42,z,1.15,4.81,118,.9)
   }
 }
 lilies(27.1,10.3,8,11.5,382);lilies(34.8,23.7,6.31,6,206)
 lilies(17,12,3.6,2.7,66);lilies(8.3,10.48,3.2,2.3,58)
 for(let s of [[24,26,5,4,231],[29,29,7,2.7,188],[31,15,6,4,142],[-21,27.2,4.4,4,210],[-14.5,28.8,4.2,2.7,177],[-9,30,4,2,117],[-4,30.9,2.8,1.23,89],[19,29,7,3,133],[-23,6,7,4,163],[32,-14,11,9,201],[-41,-16,19,7,252],[45,112,10,20,195]])lilies(...s)
 for(let a of [[-21,31,8,1.68,214,1],[-5,31.4,5,1.2,159,1.06],[19,31,12,1.2,189,.9],[-30,-6,6,3,175,1.1],[39,-20,17,3,217,1.6],[29,-25,39,2,255,1.3],[-30,-25,44,2,245,1.3],[56,114,1.5,39,214,1.2]])rush(...a)
 for(let j=0;j<8;j++)rush(-35+j*2.35,2+12*j,2.2,7.3,97,1.06)
 section('Distant skyline')
 // Soft peripheral tree belts, outside the mapped part of campus. These
 // frame long sight lines and stay out of the navigable model and GLB.
 const backup=seed
 for(let k=0;k<4;k++){
  let span=k%2?650:1010
  for(let row=0;row<4;row++)for(let u=0;u<span;u+=r(7.3,15.5)){
   if(rand()<.08)continue
   let edge=r(15,36)+row*34,sign=k>1?1:-1
   let X=k%2?208+sign*(360+edge):u-292
   let Z=k%2?u-258:33+sign*(204+edge)
   if(row===0&&abs(X-362)<26)continue
   const H=r(7,16)+row*.5,W=r(6,12)
   start(1260)
   blob(X,H*.48,Z,W,H*.638,W*.9,pick([0x365844,0x467151,0x557342,0x728947,0x427461]),5)
  }
 }
 seed=backup
 for(let j=0;j<46;j++){
  let x=rand()<.4?r(-345,105):r(300,730),z=rand()<.66?r(-525,-343):r(423,540),h=r(31,75)
  start()
  let w=r(17,36),d=r(18,33)
  box(x,0,z,w,h,d,pick([0x94a8b2,0x8094a4,0xbcbbb3]),14,false)
  for(let k=2;k<h-1;k+=3.5) box(x,k,z,w+.14,1.75,d+.14,0x8295a4,14,false)
  for(let sign of [-1,1]) for(let u=-.41;u<.5;u+=.17)box(x+w*u,0,z+sign*d*.5,.86,h,.24,0xa5adb2,14,false)
  box(x,h,z,9,2,10,0x91a5b2,14,false)
 }
 seal()
 return {batches:batches.filter(t=>t.d.length>0),blocks,bridges,footprints,paths,lights,signs,mapTrees}
}
export function inside(poly,x,z){
 let ok=false
 for(let [i,j]=[0,poly.length-1];i<poly.length;j=i++){
   let [a,b]=poly[i],[c,d]=poly[j]
   if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)ok=!ok
 }
 return ok
}
export function canWalk(w,x,z,pad=.21,glide=false){
 if(x<district[0]+3||z<district[1]+4||x>district[2]-3||z>district[3]-3)return false
 // Test the union of adjoining deck slabs, including the shoreline, before
 // applying the walker's clearance. Separate insets would leave false gaps.
 if(!glide&&x<81&&x> -66&&z>=-26&&z<=138&&inside(lake,x,z)){
  const dry=(u,v)=>!inside(lake,u,v)||w.bridges.some(([X,Z,W,D])=>Math.abs(u-X)<=W/2&&Math.abs(v-Z)<=D/2)
  if(!dry(x,z)||!dry(x-pad,z)||!dry(x+pad,z)||!dry(x,z-pad)||!dry(x,z+pad))return false
 }
 if(!w.cells){
  const cells=w.cells=new Map()
  for(let block of w.blocks){
   let [X,Z,W,D,a]=block,u=.6+.5*(Math.abs(W*Math.cos(a))+Math.abs(D*Math.sin(a))),v=.6+.5*(Math.abs(D*Math.cos(a))+Math.abs(W*Math.sin(a)))
   for(let i=Math.floor((X-u)/8);i<=Math.floor((X+u)/8);i++)for(let j=Math.floor((Z-v)/8);j<=Math.floor((Z+v)/8);j++){
    const key=i+j*512
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(block)
   }
  }
 }
 for(const [X,Z,W,D,a] of w.cells.get(Math.floor(x/8)+512*Math.floor(z/8))||[]){
   let u=x-X,v=z-Z
   if(Math.abs(u)>W+D+1||Math.abs(v)>W+D+1)continue
   if(Math.abs(u*Math.cos(a)+v*Math.sin(a))<W/2+pad&&Math.abs(v*Math.cos(a)-u*Math.sin(a))<D/2+pad)return false
 }
 return true
}
