import {isEnglish,t as tr,stopName,stopDescription} from './locale.js'
import {arrivalCamera} from './arrival.js'
import {setupPlayer} from './player.js'
import {route,routeLength,volumes,pickRay,wet} from './walk.js'
import {pickPool,ripple,burst,fxPass} from './fx.js'
import {selectSeason,takePhoto} from './photograph.js'
let goal=-1,span=0,bridgeWalk=false,areas,season=2
import {entryDefaults,wheelGesture,viewportSize,qualityNames,aerialDelta,grab,dragTurns,nextFov,groundPoint,pair,landing,inspection,focusHeight,minOrbit,turn} from './navigation.js'
import {rasterWorker} from './software.js'
import {build,stops,canWalk,district,WP} from './scene.js'
import wasm from './dist/lake.wasm'
import {fullReflections,mount,draw,view,aerial,projector,focal,fromTo} from './engine.js'
import {$,initUI,press,label,icon,popup,notice,displayStop,mapDraw,showMap,guide} from './ui.js'
import {createGPU} from './gpu.js'
const {min,max,cos,sin,PI,hypot,exp,atan2}=Math
const clip=(x,a,b)=>min(b,max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,delta=(a,b)=>atan2(sin(b-a),cos(b-a))
const dialog=$('sheet'),overlay=$('overlay'),paint=overlay.getContext('2d')
let scene=$('scene'),ctx,gpu,g,world
let W=max(1,innerWidth),H=max(1,innerHeight),cur=0,sky=0,orbit=false,inspect=false,tour=false
let cam,fly,auto=[],target,routeTimer=0,tourCam,fwd=0,side=0,stepTime=0,keys=new Set()
let savedQuality
try{savedQuality=localStorage.getItem('dku-quality3')}catch{}
const entry=entryDefaults(navigator,matchMedia('(pointer: coarse)').matches,matchMedia('(pointer: fine)').matches,savedQuality)
let quality=entry.quality
let dirty=true,quick=false,last=0,lastMotion=-1e4,lastWater=0,stuck=-2000
let contacts=new Map(),joystick=null
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const request=()=>{dirty=true}
const current=()=>performance.now()
function preset(i,air){
 let a=air?inspect?inspection(i,W/H):aerial(i):view(i)
 if(!air&&i===0&&W/H<.89)a=fromTo([11.9,1.88,1.24],[10.64,1.52,41.85],44)
 if(W/H<1.15)a.fov=min(81,a.fov+min(33,(1.15-W/H)*50))
 if(W/H>2)a.fov=max(33,a.fov-4)
 return a
}
// A short, skippable approach to the same starting point as a normal visit.
// The flight clock starts after the first image is visible, even on the worker.
// A cached pre-flight HTML page may briefly load a newer script during deploy.
const hasArrival=!!$('arrival')
let arriving=false,elapsed=0,tipTimer,awaitingDeck=false,showTips=true
function updateArrival(progress){
 cam=arrivalCamera(preset(0,false),W/H,progress)
 $('arrivalProgress').style.transform='scaleX('+progress+')'
 request()
}
function trackPavilion(eye){
 const [x,y]=projector(eye,W,H)(WP[0],4,WP[1])
 const pin=$('arrivalPin')
 pin.style.left=x+'px';pin.style.top=y+'px'
 pin.style.opacity=clip((eye.y-22)/50,0,1)
}
function dismissSteps(){
 if(!hasArrival)return
 clearTimeout(tipTimer)
 if(entry.touch)$('firstSteps').hidden=true
 else $('stage').classList.remove('desktopGuide')
}
function showSteps(){
 if(!hasArrival||!showTips)return
 dismissSteps()
 if(entry.touch)$('firstSteps').hidden=false
 else $('stage').classList.add('desktopGuide')
 tipTimer=setTimeout(dismissSteps,10000)
}
function land(){
 if(!arriving)return
 arriving=false;cam=preset(0,false)
 awaitingDeck=true;request()
}
// Do not place the walking controls over a stale aerial frame on slow devices.
function revealDeck(){
 if(!awaitingDeck)return
 awaitingDeck=false
 $('stage').classList.remove('arriving')
 $('arrival').hidden=true
 showSteps()
}
function beginVisit(){
 if(!hasArrival)return
 $('stage').addEventListener('pointerdown',e=>{
  if(!$('language').contains(e.target))dismissSteps()
 },true)
 if(motion.matches)return
 arriving=true
 $('stage').classList.add('arriving')
 $('arrival').hidden=false
 $('skipArrival').onclick=land
 updateArrival(0)
}
// A wide view opened from the atlas. Lens adjustment preserves north at the top.
function showCampus(){
 const ratio=W/H
 const r=ratio<1?775:620
 const lens=2*Math.atan(max(.49,465/(ratio*(r-86))))*180/PI
 const view=fromTo([207,r*.8660254,34+r*.5],[207,0,34],lens)
 go(4,true,false,view,false)
}
let panorama=false
const markers=[]
function initMarkers(){
 for(const i of [0,5,7,10,11,3,6,14,1,2,8,13,4,12]){
  const s=stops[i],b=document.createElement('button')
  b.className='pin';b.type='button'
  b.onclick=()=>go(i,false)
  $('campusPins').appendChild(b)
  const [x,z]=i===10?[341,-76]:s.anchor
  markers.push({b,s,x,z,y:[4,18,15,16,2,23,9,23,22,1,16,1,7,19,22][i],width:0})
 }
}
function translateMarkers(){
 const names=tr({RH:'本科生公寓',SPC:'体育馆',WDR:'研究院'},
  {RH:'Residence Halls',SPC:'Sports Complex',WDR:'WHU–Duke',SQ:'DKU Square',ADB:'Administration'})
 paint.save()
 paint.font='500 13px system-ui, sans-serif'
 for(const marker of markers){
  const {s,b}=marker
  b.textContent=names[s.id]||stopName(s)
  label(b,tr('前往','Go to ')+stopName(s))
  marker.width=Math.ceil(paint.measureText(b.textContent).width)+25
 }
 paint.restore()
}
function pins(eye){
 let active=orbit&&!fly&&!inspect&&eye.y>236
 if(panorama!==active){
  panorama=active
  $('stage').classList.toggle('panorama',active)
  if(!active&&!fly&&orbit&&!inspect&&target)nearest(target.x,target.z,true)
 }
 if(!active)return
 let P=projector(eye,W,H),shown=[]
 for(let {b,x,y,z,width} of markers){
  let [u,v,d]=P(x,y,z)
  v-=13
  let blocked=d<0||u<width*.5+5||u>W-width*.5-5||v<(W>690?91:126)||v>H-124
    ||u>W-210&&v>H-245||shown.some(([X,Y,L])=>Math.abs(X-u)<(L+width)/2+4&&Math.abs(Y-v)<34)
  b.hidden=blocked
  if(blocked)continue
  shown.push([u,v,width])
  b.style.left=Math.round(u)+'px';b.style.top=Math.round(v)+'px'
 }
}

function pickFocus(){
 let y=inspect?focusHeight(cur):0,l=(cam.y-y)/-sin(cam.pitch)
 target={x:cam.x+sin(cam.yaw)*cos(cam.pitch)*l,z:cam.z-cos(cam.yaw)*cos(cam.pitch)*l,r:l,y}
}
function placeOver(){
 let d=target.r*cos(cam.pitch)
 cam.x=target.x-sin(cam.yaw)*d;cam.z=target.z+cos(cam.yaw)*d;cam.y=target.y-sin(cam.pitch)*target.r
}
function halt(){
 stopRoute();fwd=side=0
 if(tour)toggleTour(false)
 if(fly){
  // Finish the chosen view before applying the new drag, even mid-flight.
  cam=fly.end
  if(orbit)pickFocus()
  fly=null;markFocus(orbit&&!inspect);setLook(lookMode);request()
 }
}
function cleanInput(){wheelInput.reset();lastFloorTap=null;pinch=null;scrollAmount=0;coast=null;safariScale=0;keys.clear();contacts.clear();fwd=side=0;joystick=null;$('stick').firstElementChild.style.transform='none'}
let freeFocus=false
function markFocus(on){
 freeFocus=on
 $('walk').innerHTML=icon('walk')+(on?tr('落地','Land'):tr('漫游','Walk'))
 $('walk').title=on?tr('在画面中心附近落地','Land near the center of the view'):tr('切换至地面漫游，或回到本站起点','Walk on the ground or return to this stop')
 $('reticle').hidden=!on
}
function switchLevel(toAir){
 if(inspect){go(cur,toAir,false,null,false);return}
 if(toAir&&!orbit&&!fly){
  let s=preset(cur,false)
  if(hypot(s.x-cam.x,s.z-cam.z)>.45){
   const pos={x:cam.x-sin(cam.yaw)*69,z:cam.z+cos(cam.yaw)*69,y:90,pitch:-atan2(90,69),yaw:cam.yaw,fov:preset(cur,true).fov}
   go(cur,true,false,pos);return
  }
 }
 if(!toAir&&orbit&&freeFocus&&!fly&&target){
  // Back away from a building along the line of sight until there is
  // room to stand in front of it. Preserve heading and local context.
  let x=target.x,z=target.z
  let safe=(u,v)=>canWalk(world,u,v,.36,true)
  let end
  for(let i=0;i<93;i+=.8){
   let X=x-sin(cam.yaw)*i,Z=z+cos(cam.yaw)*i
   if(!safe(X,Z))continue
   if(i>0&&i<86&&safe(X-sin(cam.yaw)*5.2,Z+cos(cam.yaw)*5.2)){
    X-=sin(cam.yaw)*5.2;Z+=cos(cam.yaw)*5.2
   }
   end={x:X,z:Z,y:1.78,yaw:cam.yaw,pitch:i>0?.11:-.017,fov:clip(preset(cur,false).fov,56,82)};break
  }
  if(!end){notice(tr('这里没有合适的落点，请移到开阔处','Move the center dot to an open area to land.'));return}
  nearest(end.x,end.z,false);go(cur,false,false,end);return
 }
 go(cur,toAir)
}
function go(i,air=orbit,byGuide=false,custom=null,around=air&&inspect){
 inspect=!!(air&&around)
 cleanInput();if(!byGuide&&tour)toggleTour(false)
 stopRoute();cur=(i+stops.length)%stops.length;let end=custom||preset(cur,air),start={...cam}
 let L=hypot(end.x-start.x,end.z-start.z),t=clip(.55+L/139,.67,2.1)
 let bump=!orbit&&!air?(L>44?min(105,35+L*.17):L>12?8:0):air&&orbit?min(L*.2,56):max(10,L*.17)
 orbit=air;markFocus(!!(custom&&air));setLook(inspect?true:preferredTurn)
 if(motion.matches){cam=end;fly=null;if(orbit)pickFocus()}
 else fly={start,end,t,bump,p:0}
 routeTimer=0;tourCam=end
 press($('air'),air&&!inspect);press($('circle'),inspect);press($('walk'),!air)
 $('stick').style.visibility=air?'hidden':''
 displayStop(cur);request()
}
function tourLabel(){
 $('tour').innerHTML=tour?icon('pause')+tr('暂停导览','Pause tour'):icon('play')+tr('自动导览','Auto tour')
}
function toggleTour(v){
 tour=v;press($('tour'),v);tourLabel()
 if(v){
  stopRoute();routeTimer=0;tourCam={...(fly?.end||cam)}
  if(!fly&&hypot(cam.x-preset(cur,orbit).x,cam.z-preset(cur,orbit).z)>18)go(cur,orbit,true)
  notice(tr('自动导览中 · 拖动即可暂停','Tour in progress · Drag to pause'))
 }
}
function tickFlight(dt){
 fly.p+=dt/fly.t;const {p,start:a,end:b,bump}=fly
 if(p>=1){cam=b;fly=null;if(orbit)pickFocus();request();return}
 let u=p*p*(3-2*p),v=u*u*(3-2*u)
 let j=sin(PI*u)
 cam={x:lerp(a.x,b.x,v),y:lerp(a.y,b.y,u)+j*bump,z:lerp(a.z,b.z,v),
  pitch:clip(lerp(a.pitch,b.pitch,u)-j*min(.72,bump*.017),-1.46,1.4),yaw:a.yaw+delta(a.yaw,b.yaw)*u,
  fov:lerp(a.fov,b.fov,u)+j*max(0,68-max(a.fov,b.fov))}
 request()
}
function step(dx,dz,glide=false){
 let n=Math.ceil(hypot(dx,dz)/.19),x=cam.x,z=cam.z
 for(let j=0;j<n;j++){
  let X=x+dx/n,Z=z+dz/n
  if(canWalk(world,X,Z,.21,glide)){x=X;z=Z}
  else if(canWalk(world,X,z,.21,glide))x=X
  else if(canWalk(world,x,Z,.21,glide))z=Z
 }
 let d=hypot(x-cam.x,z-cam.z)
 if(!glide&&d<.002&&current()-stuck>2600){
   stuck=current();notice(tr('前方无法通行，请沿步道移动','Path blocked. Follow the walkway.'))
 }
 if(d>0){cam.x=x;cam.z=z;nearest(x,z,false);stepTime+=d*2.45;if(!glide)cam.y=lerp(cam.y,1.71+(motion.matches?0:sin(stepTime)*.022),min(.8,d*.88));request()}
 return d
}
function nearest(x,z,air){
 if(goal>=0||tour||fly||inspect)return
 const distance=i=>{
  const point=air?stops[i].anchor:stops[i].pos
  const a=air?point[1]:point[2]
  return hypot(x-point[0],z-a)
 }
 let id=cur,d=distance(id)-10
 for(let i=0;i<stops.length;i++){
  const k=distance(i)
  if(k<d&&k<65){id=i;d=k}
 }
 if(id!==cur){cur=id;displayStop(id)}
}
function pan(dx,dz){
 if(hypot(dx,dz)>.01&&!inspect)markFocus(true)
 target.x=clip(target.x+dx,district[0],district[2]);target.z=clip(target.z+dz,district[1],district[3]);nearest(target.x,target.z,true);placeOver();request()
}
function movement(dt,wallDt){
 if(arriving){
  if(first)return
  elapsed+=wallDt
  if(motion.matches||elapsed>=3.5)land()
  else updateArrival(elapsed/3.5)
  return
 }
 if(fly){tickFlight(dt);return}
 if(coast)kinetic(dt)
 if(tour){
  routeTimer+=dt
  if(routeTimer>=6.4){go(cur+1,orbit,true);return}
  if(gpu&&!motion.matches){
   cam.yaw=tourCam.yaw+sin(routeTimer*PI/6.4)*(orbit?.185:.075)
   if(orbit)placeOver()
   request()
  }
  return
 }
 let u=side+Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft')),
     v=fwd+Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'))
 let speed=keys.has('ShiftLeft')||keys.has('ShiftRight')?10.2:4.65
 if(u||v){
  stopRoute();let d=dt*(orbit?speed*target.r*.046:speed)/max(1,hypot(u,v)),dx=d*(cos(cam.yaw)*u+sin(cam.yaw)*v),dz=d*(sin(cam.yaw)*u-cos(cam.yaw)*v)
  if(orbit)pan(dx,dz)
  else step(dx,dz,wet(world,cam.x,cam.z))
 }else if(auto.length){follow(dt)
 }else if(!orbit&&cam.y<1.78&&Math.abs(cam.y-1.71)>.001){cam.y=lerp(cam.y,1.71,min(1,dt*14));request()}
}
function minRadius(){
 if(!inspect)return 28/-sin(cam.pitch)
 // Keep the camera above adjoining roofs when moving out beyond the quad.
 return max(minOrbit(cur),cur===0||cur===6||cur===12?0:(24-target.y)/-sin(cam.pitch))
}
function rotate(x,y){
 Object.assign(cam,turn(cam,W,H,x,y,orbit,inspect))
 if(orbit){
  if(inspect&&cur!==0&&cur!==6&&cur!==12)cam.pitch=min(cam.pitch,-Math.asin(clip((24-target.y)/target.r,0,.97)))
  target.r=max(minRadius(),target.r);placeOver()
 }
 request()
}
function zoom(d){
 if(orbit){target.r=clip(target.r*exp(d),minRadius(),inspect?255:920);placeOver()}
 else cam.fov=nextFov(cam.fov,d)
 request()
}
function clearTip(){$('tip').hidden=true;scene.style.cursor=''}
function stopRoute(){
 auto=[];coast=null;goal=-1;$('journey').hidden=true;clearTip()
}
function journeyLabel(){
 $('toText').innerHTML=icon('walk')+(goal<0?tr('自由步行','Free walk'):tr('前往','Walking to ')+stopName(stops[goal]))
}
function beginRoute(x,z,i=-1,bridge=false){
 cleanInput();halt()
 if(orbit){
  orbit=false;inspect=false;press($('circle'),false);markFocus(false);setLook(preferredTurn);cam=preset(cur,false);press($('walk'),true);press($('air'),false);$('stick').style.visibility='';request()
 }
 const start=landing(world,cam.x,cam.z)
 let pts=start&&route(world,...start,x,z)
 if(!pts){notice(tr('这里无法步行到达，请换个落点','No walking route here. Choose another spot.'));return}
 if(hypot(cam.x-start[0],cam.z-start[1])>.002)pts.unshift([...start,true])
 goal=i;auto=pts;span=routeLength(cam,pts);bridgeWalk=bridge
 if(i!==-1||span>15){
  journeyLabel()
  $('arrive').hidden=i<0||bridge;$('progress').style.transform='scaleX(0)';$('journey').hidden=false
 }
 request()
}
function walkTo(i){
 const [x,y,z]=stops[i].pos
 beginRoute(x,z,i)
}
function follow(dt){
 let [x,z,glide]=auto[0],dx=x-cam.x,dz=z-cam.z,L=hypot(dx,dz)
 let speed=bridgeWalk?5.4:span>180?13.8:span>60?9.1:5.15,r=min(dt*speed/max(.001,L),1)
 let turn=atan2(dx,-dz)
 if(L>.23)cam.yaw+=delta(cam.yaw,turn)*(1-exp(-dt*5.4))
 cam.pitch=lerp(cam.pitch,-.03,1-exp(-dt*2.4))
 if(!bridgeWalk)cam.fov=lerp(cam.fov,max(56,cam.fov),1-exp(-dt*3))
 if(L>.002){
  let d=step(dx*r,dz*r,!!glide)
  if(d<.0001&&L>.04){stopRoute();return}
 }
 if(r===1||L<.005){cam.x=x;cam.z=z;auto.shift()}
 if(!$('journey').hidden)$('progress').style.transform='scaleX('+clip(1-routeLength(cam,auto)/max(.001,span),0,1)+')'
 if(!auto.length){
  let done=goal,bridge=bridgeWalk
  stopRoute()
  if(done>=0){
   cur=done;displayStop(done)
   let end=bridge?fromTo([WP[0],1.71,WP[1]],[WP[0]+1.2,1.63,77],max(cam.fov,61)):preset(cur,false)
   if(motion.matches)cam=end
   else fly={start:{...cam},end,t:.83,bump:0,p:0}
  }
  request()
 }
}
function story(i,info=false,enterPavilion=false){
 cleanInput();halt()
 const s=stops[i]
 const galleryTitle=({AQ:'Academic Building',SQ:'Administrative Building & Visitor Center',ADB:'Administrative Building & Visitor Center',VCT:'Administrative Building & Visitor Center',RH:'Students Residence',SF:'Sports Complex & Soccer Field',SPC:'Sports Complex & Soccer Field',WDR:'WHU-Duke Research Institute'})[s.id]||s.en
 const photo='https://www.dukekunshan.edu.cn/photo-gallery/#:~:text='+encodeURIComponent(galleryTitle).replaceAll('-','%2D')
 const link='<a class="photoRef" target="_blank" rel="noopener noreferrer" href="'+photo+'">'+icon('camera')+tr('查看校方实拍图库','See official campus photos')+'</a>'
 const second=info?icon('map')+tr('校园地图','Campus map'):icon('air')+tr('地面视角','Ground view')
 popup(tr(s.en,'Campus landmark'),stopName(s),'<p>'+stopDescription(s)+'</p>'+link+'<button class="action" id="orbitHere">'+icon('orbit')+tr('环绕查看','Orbit this landmark')+'</button><div class="actions"><button id="walkHere" class="action alt">'+icon('walk')+tr('步行前往','Walk here')+'</button><button id="nextHere" class="action alt">'+second+'</button></div>','landmark')
 $('orbitHere').onclick=()=>{dialog.close();go(i,true,false,null,true)}
 if(enterPavilion)$('walkHere').innerHTML=icon('walk')+tr('走进湖心亭','Enter pavilion')
 $('walkHere').onclick=()=>{dialog.close();if(enterPavilion)beginRoute(...WP,0,true);else walkTo(i)}
 $('nextHere').onclick=()=>{dialog.close();if(info)$('mapBtn').click();else go(i,false)}
}
function cast(x,y){
 let k=focal(cam,W,H),u=(x-W/2)/k,v=(H/2-y)/k
 let dy=sin(cam.pitch)+cos(cam.pitch)*v,l=cos(cam.pitch)-sin(cam.pitch)*v
 let dx=sin(cam.yaw)*l+cos(cam.yaw)*u,dz=-cos(cam.yaw)*l+sin(cam.yaw)*u
 let hit=pickRay(areas,cam,dx,dy,dz),pool=pickPool(cam,W,H,x,y)
 let aim=hit===0&&!orbit&&hypot(cam.x-WP[0],cam.z-WP[1])<100
 let xw=cam.x-dx*(cam.y+.6)/dy,zw=cam.z-dz*(cam.y+.6)/dy
 let wetHit=!orbit&&dy<-.004&&wet(world,xw,zw)&&wet(world,cam.x-dx*cam.y/dy,cam.z-dz*cam.y/dy)
 return {hit,pool,aim,dx,dy,dz,xw,zw,wetHit}
}
function hover(x,y){
 if(arriving||awaitingDeck||fly||tour||auto.length||dialog.open||keys.size)return clearTip()
 let {hit,pool,aim,wetHit}=cast(x,y)
 let s=pool>=0?tr('轻触喷泉','Tap the fountain'):aim?stopName(stops[0]):hit>=0?stopName(stops[hit]):''
 if(!s){clearTip();if(wetHit)scene.style.cursor='pointer';return}
 let tip=$('tip');tip.hidden=false;tip.textContent=s
 const edge=min(W/2,tip.offsetWidth/2+8)
 tip.style.left=clip(x,edge,W-edge)+'px';tip.style.top=max(56,y-16)+'px';scene.style.cursor='pointer'
}
function tap(x,y,mouse=false){
 let {hit,pool,aim,dx,dy,dz,xw,zw,wetHit}=cast(x,y)
 if(pool>=0){burst(pool,current()*.001)}
 else if(aim){
  if(mouse){story(0,false,true);return}
  beginRoute(...WP,0,true)
 }
 else if(hit>=0){story(hit);return}
 else if(wetHit){ripple(xw,zw,current()*.001);return}
 else if(dy<-.02){
  // A tap on the trackpad must not start an unintended walk.
  if(mouse){
   const t=current(),prev=lastFloorTap
   lastFloorTap={x,y,t}
   if(!prev||t-prev.t>425||hypot(x-prev.x,y-prev.y)>10)return
   lastFloorTap=null
  }
  let length=-cam.y/dy
  let X=cam.x+dx*length,T=cam.z+dz*length
  if(inspect)go(cur,true,false,null,true)
  else if(orbit)pan(X-target.x,T-target.z)
  else if(canWalk(world,X,T))beginRoute(X,T)
  else{notice(tr('请点击步道或草坪','Tap a path or lawn.'));return}
 }else return
 let a=$('tap');a.style.left=(x-8)+'px';a.style.top=(y-8)+'px';a.animate([{transform:'scale(.6,.25)',opacity:1},{transform:'scale(3.2,1.28)',opacity:0}],{duration:520})
}

let preferredTurn=entry.touch,lookMode=preferredTurn,pinch=null,coast=null,safariScale=0,lastPinch=-1000,nextIdle=0
const wheelInput=wheelGesture()
let lastFloorTap=null
let scrollAmount=0,scrollX=0,scrollY=0
function setLook(on){
 lookMode=on
 press($('panMode'),!on);press($('turnMode'),on)
 $('dragAction').textContent=tr('转向','Turn')
 scene.style.cursor=''
 scene.classList.toggle('looking',on)
 if(entry.touch){
  const turnHint=orbit?tr('单指滑动环绕地标','Drag with one finger to orbit'):tr('单指滑动环顾四周','Drag with one finger to look around')
  const panHint=tr('单指拖动平移','Drag with one finger to pan')
  $('panMode').title=panHint
  $('turnMode').title=turnHint
  $('dragHint').textContent=on?turnHint:panHint
  $('swipeHint').textContent=tr('双指平移','Pan with two fingers')
  $('otherHint').textContent=''
  scene.setAttribute('aria-label',(on?turnHint:panHint)+tr('，双指平移或捏合缩放','. Drag with two fingers to pan or pinch to zoom.'))
  return
 }
 const rot=orbit?tr('环绕','orbit'):tr('转向','turn')
 $('dragHint').textContent=on?tr('左键','Left drag to ')+rot:tr('左键拖动平移','Left drag to pan')
 $('swipeHint').textContent=orbit?tr('双指横滑旋转','Swipe to orbit'):tr('双指横滑转头','Two-finger swipe to turn')
 $('otherHint').textContent=on?tr('右键拖动平移','Right drag to pan'):tr('右键拖动','Right drag to ')+rot
 $('turnMode').title=orbit?tr('左键绕中心旋转 (Q)','Left drag to orbit (Q)'):tr('左键转向 (Q)','Left drag to turn (Q)')
 const hints=['swipeHint','dragHint','otherHint'].map(id=>$(id).textContent)
 hints.push(tr('双指捏合或滚轮缩放','Pinch or scroll to zoom'))
 scene.setAttribute('aria-label',hints.join(tr('，','. ')))
}
function chooseLook(on){
 cleanInput();halt()
 if(!inspect)preferredTurn=on
 setLook(on)
 if(entry.touch){notice($(on?'turnMode':'panMode').title,1200);return}
 notice(on?tr('左键改变角度 · 右键平移','Left drag to look around · Right drag to pan'):tr('左键拖动平移 · 右键改变角度','Left drag to pan · Right drag to look around'),1200)
}
function dragView(x,y,dx,dy,look){
 if(look)rotate(dx,dy)
 else if(orbit)pan(...aerialDelta({...cam,y:cam.y-target.y},W,H,x-dx,y-dy,x,y,target.r))
 else step(...grab(cam,W,H,dx,dy),true)
}
function kinetic(dt){
 if(!coast)return
 let c=coast,t=min(dt,.05),v=exp(-t*14)
 const dx=c.vx*(1-v)/14,dy=c.vy*(1-v)/14
 dragView(c.x+dx,c.y+dy,dx,dy,c.look)
 c.x+=dx;c.y+=dy;c.vx*=v;c.vy*=v
 if(hypot(c.vx,c.vy)<18||hypot(dx,dy)<.24)coast=null
}
function zoomAt(d,x,y){
 let a=orbit&&!inspect?groundPoint(cam,W,H,x,y):null
 zoom(d)
 if(a){
  const b=groundPoint(cam,W,H,x,y)
  if(b&&hypot(a[0]-b[0],a[1]-b[1])<target.r*.76)pan(a[0]-b[0],a[1]-b[1])
 }
 nextIdle=current()+155
}
function applyPinch(moment){
   if(!pinch?.pending)return
   const after=pinch.pending;pinch.pending=null
   if(after.d>10&&pinch.d>10){
    // Anchor zoom to the initial span to prevent cumulative rounding drift.
    // Small unintended twists and midpoint noise must not turn the camera.
    const scale=Math.log(pinch.d/after.d)
    const mx=after.x-pinch.x,my=after.y-pinch.y
    const shift=hypot(mx,my)>7||pinch.moving
    if(shift)pinch.moving=true
    if(orbit){
     target={...pinch.focus};placeOver()
     zoomAt(scale,pinch.x,pinch.y)
     if(shift&&!inspect)pan(...aerialDelta(cam,W,H,pinch.x,pinch.y,after.x,after.y,target.r))
    }else{
     cam.fov=nextFov(pinch.camera.fov,scale)
     if(shift){
      const [sx,sz]=grab(pinch.camera,W,H,mx,my)
      step(pinch.camera.x+sx-cam.x,pinch.camera.z+sz-cam.z,true)
     }
     nextIdle=moment+155;request()
    }
   }
}
function controls(){
 scene.onpointerdown=e=>{
  if(e.button>2||contacts.size>=2)return
  const skipped=arriving||awaitingDeck
  if(skipped)land()
  e.preventDefault();wheelInput.reset();scrollAmount=0;halt()
  scene.setPointerCapture(e.pointerId)
  let moment=current()
  const other=e.button!==0||e.shiftKey||e.ctrlKey
  contacts.set(e.pointerId,{x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,start:moment,last:moment,dragging:false,pinched:skipped,other,look:dragTurns(lookMode,e.button,e.shiftKey,e.ctrlKey),vx:0,vy:0})
  if(contacts.size===2){
   for(let a of contacts.values()){a.pinched=true;a.vx=a.vy=0}
   pinch={...pair(contacts),camera:{...cam},focus:orbit?{...target}:null}
   lastPinch=moment
  }
 }
 scene.onpointermove=e=>{
  let p=contacts.get(e.pointerId)
  if(!p){if(e.pointerType==='mouse'&&!contacts.size&&!coast)hover(e.clientX,e.clientY);return}
  const moment=current(),dt=clip((moment-p.last)*.001,.008,.061)
  let dx=e.clientX-p.x,dy=e.clientY-p.y
  p.x=e.clientX;p.y=e.clientY;p.last=moment
  if(contacts.size===2){
   // Coalesce both pointer updates before taking the gesture midpoint.
   if(pinch)pinch.pending=pair(contacts)
   lastPinch=moment;return
  }
  if(!p.dragging){
   if(hypot(p.x-p.ox,p.y-p.oy)<(e.pointerType==='touch'?5:3))return
   if(awaitingDeck)showTips=false
   dismissSteps();lastFloorTap=null;dx=p.x-p.ox;dy=p.y-p.oy;p.dragging=true
   scene.style.cursor=p.look?'crosshair':'grabbing'
  }
  p.vx=lerp(p.vx,clip(dx/dt,-1430,1430),.42)
  p.vy=lerp(p.vy,clip(dy/dt,-1430,1430),.42)
  dragView(p.x,p.y,dx,dy,p.look)
 }
 function release(e,cancel){
  let p=contacts.get(e.pointerId)
  if(!p)return
  if(!cancel)applyPinch(current())
  contacts.delete(e.pointerId);pinch=null;scene.style.cursor=''
  if(scene.hasPointerCapture?.(e.pointerId))scene.releasePointerCapture(e.pointerId)
  if(contacts.size){
   for(let a of contacts.values()){a.ox=a.x;a.oy=a.y;a.dragging=false;a.pinched=true;a.vx=a.vy=0}
   return
  }
  if(cancel||p.pinched)return
  if(!p.dragging&&!p.other&&current()-p.start<610){tap(p.x,p.y,e.pointerType==='mouse');return}
  if(p.dragging&&e.pointerType==='touch'&&!motion.matches&&current()-p.last<63&&hypot(p.vx,p.vy)>110){
   const factor=p.look?.14:orbit?.45:.38
   coast={...p,vx:p.vx*factor,vy:p.vy*factor}
  }
 }
 scene.onpointerup=e=>release(e,false)
 scene.onlostpointercapture=scene.onpointercancel=e=>release(e,true)
 scene.onpointerleave=clearTip
 scene.addEventListener('wheel',e=>{
  e.preventDefault()
  const now=current()
  if(contacts.size||joystick!==null||safariScale||now-lastPinch<75)return
  const action=wheelInput.read(e,now)
  if(!action)return
  land();if(awaitingDeck)showTips=false
  dismissSteps();halt();lastFloorTap=null
  if(action.kind==='turn'){
   // Ground-level look changes only yaw. Never send a wheel event to grab().
   scrollAmount=0
   rotate(action.amount,0)
   return
  }
  const pinching=action.kind==='pinch'
  const amount=clip(action.amount*(pinching?.006:.00125),-.34,.34)
  if(gpu&&!pinching&&!motion.matches){
   if(scrollAmount*amount<0)scrollAmount=0
   scrollX=e.clientX;scrollY=e.clientY;scrollAmount=clip(scrollAmount+amount,-1.25,1.25)
  }else{
   scrollAmount=0;zoomAt(amount,e.clientX,e.clientY)
  }
 },{passive:false})
 // Safari has separate, non-standard trackpad events. Safari touch devices
 // already using two Pointer Events must not apply the scale a second time.
 scene.addEventListener('gesturestart',e=>{e.preventDefault();if(!contacts.size){land();dismissSteps();wheelInput.reset();scrollAmount=0;halt();safariScale=e.scale||1}},{passive:false})
 scene.addEventListener('gesturechange',e=>{e.preventDefault();if(contacts.size<2&&safariScale&&e.scale){
  zoomAt(Math.log(safariScale/e.scale),e.clientX||W/2,e.clientY||H/2);safariScale=e.scale
 }},{passive:false})
 scene.addEventListener('gestureend',e=>{e.preventDefault();safariScale=0;lastPinch=current()},{passive:false})
 scene.oncontextmenu=e=>e.preventDefault()
 $('panMode').onclick=()=>chooseLook(false)
 $('turnMode').onclick=()=>chooseLook(true)
 $('circle').onclick=()=>go(cur,true,false,null,true)
 $('resetCam').onclick=()=>{if(panorama)showCampus();else go(cur,orbit)}
 setLook(lookMode)
 $('quality').onclick=()=>{
  cleanInput();clearTip()
  let desc=gpu?['优先保持移动流畅','适配高分屏，拖动时保持清晰','提高采样分辨率，适合看建筑细节']:['降低移动时的渲染负担','为当前设备平衡清晰度与响应','细节优先，移动速度可能变慢']
  if(isEnglish())desc=gpu?['Smoother motion','Sharp detail during movement','More detail for close-up views']:['Lower processing load','Balance image quality and speed','More detail with slower movement']
  let html=qualityLabels().map((s,i)=>{
   const [w,h]=viewportSize(W,H,devicePixelRatio||1,!!gpu,i)
   return '<button class="renderOption" data-level="'+i+'" aria-pressed="'+(quality===i)+'"><span>'+s+'<small>'+desc[i]+'</small></span><b>'+w+' × '+h+'</b></button>'
  }).join('')
  const explanation=gpu?tr('当前使用硬件渲染，移动和静止时采用相同的画面尺寸。','Hardware rendering keeps the same resolution as you move.'):tr('当前使用软件渲染。缩放、移动和静止时均保持上方所选尺寸。','Software rendering keeps the selected resolution when you move or zoom.')
  const more=tr(' 明信片会单独以高分辨率渲染。如果拖动不流畅，可选「流畅」，或直接浏览静态图集。',' Postcards render separately at high resolution. If movement feels slow, choose Lite or view the gallery.')
  popup(tr('Image quality','Display'),tr('画面清晰度','Image quality'),html+'<p class="small">'+explanation+more+'</p><button id="albumBtn" class="action">'+icon('camera')+tr('轻量图集','View gallery')+'</button>')
  $('albumBtn').onclick=()=>window.openAlbum(false)
  document.querySelectorAll('[data-level]').forEach(el=>el.onclick=()=>{
   quality=+el.dataset.level
   try{localStorage.setItem('dku-quality3',quality)}catch{}
   $('qualityText').textContent=qualityLabels()[quality];dialog.close()
   quick=false;request()
  })
 }
 $('qualityText').textContent=qualityLabels()[quality]

 let stick=$('stick')
 stick.onpointerdown=e=>{halt();joystick=e.pointerId;stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
 stick.onpointermove=e=>{
  if(joystick!==e.pointerId)return
  let r=stick.getBoundingClientRect(),x=e.clientX-r.x-r.width*.5,y=e.clientY-r.y-r.height*.5,l=max(28,hypot(x,y))
  side=x/l;fwd=-y/l;stick.firstElementChild.style.transform='translate('+side*28+'px,'+-fwd*28+'px)'
 }
 stick.onpointerup=stick.onpointercancel=()=>{joystick=null;fwd=side=0;stick.firstElementChild.style.transform='none'}
 window.onkeydown=e=>{
  if(dialog.open||$('dkuAlbum')||e.ctrlKey||e.metaKey||e.altKey)return
  const k=e.code
  if(arriving){
   if(k==='Tab'||k==='ShiftLeft'||k==='ShiftRight')return
   land()
   if(k==='Escape'||k==='Enter'||k==='Space'){e.preventDefault();return}
  }
  dismissSteps()
  if(['ShiftLeft','ShiftRight','KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(k)){
   e.preventDefault();if(!e.repeat){stopRoute();if(tour)toggleTour(false);if(fly)halt()}keys.add(k);return
  }
  if(e.repeat)return
  if(/^Digit[1-9]$/.test(k))go(+k[5]-1)
  if(k==='KeyQ')chooseLook(!lookMode)
  if(k==='KeyP')$('snap').click()
  if(k==='KeyC')$('season').click()
  if(k==='KeyM')$('mapBtn').click()
  if(k==='KeyR')$('resetCam').click()
  if(k==='KeyO')$('circle').click()
  if(k==='KeyH')document.body.classList.toggle('clean')
  if(k==='Escape'){document.body.classList.remove('clean');halt()}
  if(k==='KeyF')$('full').click()
  if(k==='Slash')$('help').click()
 }
 window.onkeyup=e=>keys.delete(e.code)
 window.onblur=cleanInput
 document.onvisibilitychange=()=>{cleanInput();last=0}
 window.onresize=()=>{let old=preset(cur,orbit),fresh=(!fly&&hypot(cam.x-old.x,cam.z-old.z)<.05&&Math.abs(cam.pitch-old.pitch)<.001&&Math.abs(cam.yaw-old.yaw)<.001)
 W=max(1,innerWidth);H=max(1,innerHeight);if(arriving)updateArrival(elapsed/3.5);else if(fresh){cam=preset(cur,orbit);if(orbit)pickFocus()}if(panorama)showCampus();quick=false;request()}
 document.querySelectorAll('[data-sky]').forEach(b=>b.onclick=()=>{
  sky=+b.dataset.sky;document.querySelectorAll('[data-sky]').forEach(x=>press(x,b===x));request()
 })
 $('season').onclick=()=>{
  cleanInput();clearTip()
  selectSeason(season,i=>{season=i;world.recolor(i);gpu?.recolor(i);quick=false;request()})
 }
 $('snap').onclick=()=>{
  cleanInput();clearTip();quick=false
  try{renderFrame(current(),false,true);takePhoto(scene,cur,season,sky)}
  catch{renderFrame(current());takePhoto(scene,cur,season,sky)}
  request()
 }
 $('cancel').onclick=halt;$('arrive').onclick=()=>{if(goal>=0)go(goal,false)}
 $('brand').onclick=()=>go(0,false)
 $('next').onclick=()=>go(cur+1);$('prev').onclick=()=>go(cur-1)
 $('walk').onclick=()=>switchLevel(false);$('air').onclick=()=>switchLevel(true)
 $('tour').onclick=()=>toggleTour(!tour)
 $('show').onclick=()=>document.body.classList.remove('clean')
 $('mapBtn').onclick=()=>{cleanInput();clearTip();world.itinerary=auto;showMap(world,orbit&&target?{x:target.x,z:target.z,yaw:cam.yaw}:cam,cur,(i)=>go(i,panorama?false:orbit),walkTo,showCampus)}
 $('info').onclick=()=>story(cur,true)
 $('help').onclick=()=>{cleanInput();guide(entry.touch)}
 $('full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{document.body.classList.add('clean');notice(tr('已隐藏界面，点右上角可恢复','Controls hidden. Tap the top right to show them.'))}
 }
 document.onfullscreenchange=fullLabel
}
function fullLabel(){
 const on=!!document.fullscreenElement
 $('full').innerHTML=icon(on?'fold':'full')
 label($('full'),on?tr('退出全屏','Exit full screen'):tr('全屏','Full screen'))
}
function qualityLabels(){return tr(qualityNames,['Lite','HD','Ultra'])}
function refreshLanguage(){
 // Only repaint labels. Preserve camera, tour timers, itinerary and drag mode.
 clearTip();$('notice').classList.remove('on')
 displayStop(cur);translateMarkers();markFocus(freeFocus);setLook(lookMode)
 tourLabel();fullLabel()
 if(!$('journey').hidden)journeyLabel()
 $('qualityText').textContent=qualityLabels()[quality]
 if(panorama&&cam)pins(cam)

}

function overlayPass(w,h,camView=cam,skyView=sky,occlusion){
 if(arriving){trackPavilion(camView);return}
 pins(camView)
 let P=projector(camView,w,h),c=paint
 if(gpu){
  if(overlay.width!==1){overlay.width=1;overlay.height=1}
  mapDraw($('mini'),world,orbit&&target?{x:target.x,z:target.z,yaw:cam.yaw}:cam,true,auto)
  return
 }
 if(overlay.width!==w||overlay.height!==h){overlay.width=w;overlay.height=h}else c.clearRect(0,0,w,h)
 const seen=(x,y,d)=>x>=0&&x<w&&y>=0&&y<h&&(occlusion?occlusion.get((x|0)+(y|0)*w):g.visible(x|0,y|0,d))
 if(skyView!==0){
  c.globalCompositeOperation='lighter'
  for(let [X,Y,Z,r] of world.lights){
   let [x,y,d,k]=P(X,Y,Z)
   if(d<.5||d>132||!seen(x,y,d))continue
   let s=clip(k*r*.94,3,h*.28),b=sky===2?1:.64
   let col=c.createRadialGradient(x,y,0,x,y,s)
   col.addColorStop(0,'rgba(255,206,118,'+.8*b+')');col.addColorStop(.26,'rgba(255,168,76,'+.23*b+')');col.addColorStop(1,'rgba(255,146,69,0)')
   c.fillStyle=col;c.fillRect(x-s,y-s,s*2,s*2)
  }
  c.globalCompositeOperation='source-over'
 }
 for(let [X,Y,Z,a,cn,en,len,flag] of world.signs){
  let [x,y,d,k]=P(X,Y,Z)
  if(d<.55||d>100||k*len<(cn==='DKU'?18:53))continue
  let face=((camView.z-Z)*cos(a)-(camView.x-X)*sin(a))/hypot(camView.x-X,camView.z-Z)
  if(face<.22||!seen(x,y,d))continue
  let [l,u]=P(X-cos(a)*len/2,Y,Z-sin(a)*len/2),[r,v]=P(X+cos(a)*len/2,Y,Z+sin(a)*len/2)
  c.save();c.translate(x,y);c.rotate(atan2(v-u,r-l));c.scale(face,1);c.textAlign='center';c.textBaseline='middle'
  c.fillStyle=flag||!en?'white':'#103552'
  if(flag){
   c.font='500 '+k*len*.72+'px sans-serif'
   for(let j=0;j<cn.length;j++)c.fillText(cn[j],0,(j-2.5)*k*len*.84)
  }else{
   c.font='600 '+k*(en?.42:.425)+'px sans-serif';c.fillText(en?cn+'   '+en:cn,0,0,k*len*.92)
  }
  c.restore()
 }
 mapDraw($('mini'),world,orbit&&target?{x:target.x,z:target.z,yaw:cam.yaw}:cam,true,auto)
}
let oldSky=-1,first=true,lastCost=10,worker=null,cameraShown=null
function softwareFrame(now,w,h,low,light){
 const eye={...cam},mode=sky,stamp=season,probes=[],inFlight=arriving
 if(!light){
  const P=projector(eye,w,h)
  function sample(a){
   const [x,y,z]=P(a[0],a[1],a[2])
   if(x>=0&&y>=0&&x<w&&y<h&&z>0)probes.push([x|0,y|0,z])
  }
  if(mode)world.lights.forEach(sample)
  world.signs.forEach(sample)
 }
 const params=[eye.x,eye.y,eye.z,eye.yaw,eye.pitch,focal(eye,w,h),+(mode===1),+(mode===2),now*.001,+low]
 worker.send({w,h,probes,params,shimmer:light},stamp,({pixels,visible})=>{
   if(inFlight&&!arriving)return
   if(scene.width!==w||scene.height!==h){scene.width=w;scene.height=h}
   ctx.putImageData(new ImageData(pixels,w,h),0,0)
   if(!light){
     const bits=new Map(probes.map(([x,y],i)=>[x+y*w,visible[i]]))
     overlayPass(w,h,eye,mode,bits)
   }
   cameraShown=eye
   fxPass($('fx'),world,eye,W,H,current(),stamp,mode,motion.matches,true)
   revealDeck()
   if(first){first=false;ready()}
   oldSky=mode;lastWater=current();lastCost=lastWater-now
 })
}
function renderFrame(now,light=false,photo=false){
 // Only the automated flight uses the software renderer's preview pass.
 // Restore the chosen HD/Ultra grid before showing any walking controls.
 const low=arriving&&!gpu&&!photo
 let [w,h]=viewportSize(W,H,devicePixelRatio||1,!!gpu,quality,low,photo)
 if(low){
  const scale=min(1,Math.sqrt(430000/(W*H)))
  w=max(1,Math.round(W*scale));h=max(1,Math.round(H*scale))
 }
 if(worker&&!photo){
  softwareFrame(now,w,h,low,light&&w===scene.width&&h===scene.height&&!first)
  return
 }
 if(w!==scene.width||h!==scene.height){scene.width=w;scene.height=h;light=false}
 if(gpu){
  try{gpu.draw(cam,w,h,sky,now*.001,light)}
  catch(err){console.warn('Falling back to software',err);fallback();renderFrame(current());return}
 }
 else {
  let a=draw(g,cam,w,h,sky===1?1:0,sky===2?1:0,now*.001,low?1:0,light)
  ctx.putImageData(new ImageData(a,w,h),0,0)
 }
 if(!light)overlayPass(w,h)
 fxPass($('fx'),world,cam,W,H,now,season,sky,motion.matches,true)
 revealDeck()
 first=false;oldSky=sky;lastWater=current();lastCost=lastWater-now
}
function frame(){
 // A long GPU frame must not turn a short intro into a prolonged wait.
 const now=current(),wallDt=last?max(0,(now-last)/1000):.016,dt=clip(wallDt,.001,.18)
 last=now
 if(!dialog.open&&!document.hidden&&!$('dkuAlbum')){
  applyPinch(now)
  if(scrollAmount){
   const part=Math.abs(scrollAmount)<.001?scrollAmount:scrollAmount*(1-exp(-dt*25))
   scrollAmount-=part;zoomAt(part,scrollX,scrollY)
  }
  let past=dirty;movement(dt,wallDt)
  let moving=!!(arriving||fly||tour&&gpu&&!motion.matches||auto.length||coast||now<nextIdle||contacts.size||joystick!==null||keys.size)
  if(moving||dirty&&!past){lastMotion=now;quick=true}
  if(quick&&now-lastMotion>130&&!moving)quick=false
  if(worker?.busy){
    if(cameraShown)fxPass($('fx'),world,cameraShown,W,H,now,season,sky,motion.matches)
  }else if(dirty){
    if(!moving&&(sky!==oldSky))quick=false
    renderFrame(now);dirty=false
  }else if(!quick&&!motion.matches&&now-lastWater>(gpu?41:max(188,min(410,lastCost*1.1)))&&cam.x<192&&cam.pitch<.63&&cam.z<253&&cam.z>-183)renderFrame(now,true)
  else fxPass($('fx'),world,worker&&cameraShown||cam,W,H,now,season,sky,motion.matches)
 }
 requestAnimationFrame(frame)
}
function fallback(){
 if(!gpu)return
 const next=scene.cloneNode();scene.replaceWith(next);scene=next;gpu=null
 ctx=scene.getContext('2d',{alpha:false});controls();request()
}
function ready(){
 if(!document.body.classList.contains('boot'))return
 if(hasArrival&&!arriving)showSteps()
 last=0
 document.body.classList.remove('boot')
 window.dispatchEvent(new Event('dku-ready'))
 // Only the glass reflections use this optional detail layer. Never gate input on it.
 if(navigator.connection?.saveData)return
 requestAnimationFrame(()=>requestAnimationFrame(async()=>{
  try{
   const response=await fetch('./reflections.bin?v=1',{priority:'low'})
   if(!response.ok)return
   const rgba=fullReflections(g,await response.arrayBuffer())
   gpu?.setReflections(rgba)
   worker?.setReflections(rgba)
   request()
  }catch{ /* The built-in atlas also works offline. */ }
 }))
}
async function start(){
 initUI();initMarkers();setupPlayer(()=>sky)
 window.addEventListener('dku-language',refreshLanguage)
 refreshLanguage()
 if(!window.WebAssembly||!window.PointerEvent||typeof dialog.showModal!=="function"){window.openAlbum(true);return}
 const bin=wasm.buffer
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 world=build()
 await new Promise(requestAnimationFrame)
 cam=preset(0,false);g=mount(world,bin)
 await new Promise(requestAnimationFrame)
 try{
  let candidate=document.createElement('canvas');gpu=createGPU(candidate,world,g)
  if(gpu){
    candidate.id='scene';candidate.tabIndex=0;candidate.setAttribute('aria-label',scene.getAttribute('aria-label'))
    scene.replaceWith(candidate);scene=candidate
    scene.addEventListener('webglcontextlost',e=>{
     e.preventDefault();fallback()
    })
  }
 }catch(err){console.warn('Switching to software rendering',err)}
 // Both renderers now have their own geometry. Release the construction buffers
 // before allocating the optional worker's copy of WASM memory.
 world.batches=null
 if(!gpu){
   ctx=scene.getContext('2d',{alpha:false})
   worker=rasterWorker(g,bin,world.rasterLayout,()=>{
    worker=null;quick=false;renderFrame(current());dirty=false;ready()
   })
 }
 areas=volumes(world);controls();beginVisit();renderFrame(current());dirty=false;if(!worker)ready()
 requestAnimationFrame(frame)
}
start().catch(err=>{
 if(window.openAlbum){window.openAlbum(true);return}
 console.error(err);$('boot').innerHTML='<span>'+tr('水岸昆杜','DKU Waterwalk')+'</span><button class="glass round" style="width:140px" onclick="location.reload()">'+tr('重新载入校园','Reload campus')+'</button>'
})
