import {stops,lake,POOLS,WP} from './scene.js'
export const $=id=>document.getElementById(id)
const paths={
 music:'M9 17V6l11-2v11M9 9l11-2M9 17.5a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0M20 15.5a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0',
 orbit:'M2 13c0-4 20-11 20-6 0 4-20 12-20 6zm1-4-1 4 4 1M17.5 11a6 6 0 1 1-11 0 6 6 0 0 1 11 0Z',
 reset:'M4 4v6h6M4 10a8.6 8.6 0 1 1 .9 7',
 pan:'M12 2v20M2 12h20M9 5l3-3 3 3M5 9l-3 3 3 3m4 4 3 3 3-3m4-10 3 3-3 3',
 camera:'M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 pointer:'M5 3 20 12 13 13 10 20Z M13 13l6 7',
 down:'M12 3v13M7 12l5 5 5-5M4 17v4h16v-4',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9 6.3 6.3m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16.3 12A4.3 4.3 0 1 1 7.7 12a4.3 4.3 0 0 1 8.6 0',
 dusk:'M2 16h20M5 20h14M7 16a5 5 0 0 1 10 0M12 3v4M4 8l1.7 1.7M20 8l-1.7 1.7',
 moon:'M20.8 14A9 9 0 1 1 10 3.25a7.4 7.4 0 0 0 10.8 10.75ZM18 3v5m-2.5-2.5h5',
 mute:'M11 4 6 8H3v8h3l5 4ZM16 9l6 6m0-6-6 6',
 sound:'M11 4 6 8H3v8h3l5 4ZM15 8q3 4 0 8M18.5 4.7q6 7 0 14.6',
 full:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
 fold:'M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9.5 9.2a2.6 2.6 0 1 1 4.1 2.3c-1.2.7-1.6 1.1-1.6 2m0 3h.01',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.3',
 prev:'M14.5 6.5 9 12l5.5 5.5',next:'M9.5 6.5 15 12l-5.5 5.5',
 mouse:'M5 8a7 7 0 0 1 14 0v7a7 7 0 0 1-14 0ZM12 6v4',
 keys:'M2 5h20v14H2ZM6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M9 15h6',
 zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6M7 10h6m-3-3v6',
 walk:'M15.7 4a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0ZM5 12l1-3 5-2 3.5 3.8L19 12M11.2 7l-1.5 6.3L15 16l1.8 5M10 13.7l-1.5 4L5 21',
 air:'M3 11 12 4l9 7-9 6ZM3 15l9 6 9-6M12 4v5m-4.8 5.3L12 9l4.8 5.3',
 play:'M7 4.8c0-.8.9-1.2 1.6-.8l11 7.15c.75.45.75 1.25 0 1.7l-11 7.15c-.7.4-1.6 0-1.6-.8Z',
 pause:'M8 5v14m8-14v14',
 expand:'M13 4h7v7m0-7-7 7m-2 9H4v-7m0 7 7-7',
 map:'M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 x:'M6 6l12 12M6 18 18 6'
}
export function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" class="ico"><path d="'+paths[k]+'" '+(k==='play'?'fill="currentColor"':k==='pause'?'style="stroke-width:3.5"':'')+'/></svg>'}
export function initUI(){
 document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)))
 $('close').onclick=()=>$('sheet').close()
 $('sheet').onclick=e=>{if(e.target===$('sheet')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}}
}
export function popup(en,title,content,mode=''){
 $('sheet').className=mode;$('subtitle').textContent=en;$('sheetTitle').textContent=title;$('body').innerHTML=content
 if(!$('sheet').open)$('sheet').showModal()
 $('sheet').scrollTop=0
}
export function press(el,p){el.setAttribute('aria-pressed',String(p))}
export function label(el,text){el.title=text;el.setAttribute('aria-label',text)}
const official=new Set(['AB','CC','IB','LIB','CCT','SPC','VCT','WDR','ADB'])
export function displayStop(i){
 let spot=stops[i];$('loc').classList.toggle('long',spot.name.length>4);$('num').textContent=String(i+1).padStart(2,'0');$('name').textContent=spot.name;$('en').textContent=(official.has(spot.id)?spot.id+' · ':'')+spot.en
}
let tm
export function notice(txt,ms=1800){clearTimeout(tm);$('notice').textContent=txt;$('notice').classList.add('on');tm=setTimeout(()=>$('notice').classList.remove('on'),ms)}
export function guide(){
 const rows=[['原地左右转头','触控板双指横滑'],['移动位置','按住触控板或左键拖动'],['调整方向和俯仰','右键拖动或 Shift + 左键'],['绕建筑旋转','O'],['切换拖动方式','Q'],['步行','W A S D'],['快速移动','Shift'],['缩放视野','滚轮或双指捏合'],['打开地图','M'],['切换前九站','1 ~ 9'],['四季风景','C'],['拍摄明信片','P'],['回到当前地点起点','R'],['隐藏或显示界面','H']]
 let tips=rows.map(([action,key])=>'<div class="row">'+action+'<span>'+(key.includes('或')||key.includes('拖动')||key.includes('横滑')?key:key.split(' ').map(v=>'<kbd>'+v+'</kbd>').join(''))+'</span></div>').join('')
 popup('How to explore','漫游操作',tips+'<p class="small">打开校园地图，选「全校鸟瞰」查看全校布局，点击空中地名即可抵达。首次点击或拖动会开启轻音乐。点右上角「音乐」可以暂停、换曲、调音量或叠加自然声。在「漫游」中，用两根手指轻轻左右滑动触控板即可原地转头。按住触控板或鼠标左键拖动可以平移，捏合或张开两指可缩放。想看其他角度，按住右键或 Shift 加左键拖动，左右转向、上下调整俯仰。也可在右下角选「转向」或按 Q 让左键转向，此时右键改为平移。触屏可用双指平移和捏合缩放。选「环绕」后左键默认绕地标旋转。选「鸟瞰」后可以拖动地图，对准中心圆点再点「落地」。电脑上双击地面、触屏上轻点地面可以沿路走过去。点击建筑，选「环绕查看」就能绕到侧面和背面，也可以选「步行前往」。点水面会泛起涟漪，点博学大道的喷泉会升高水柱。触屏可以用左侧摇杆，拖动画面可中断行走与导览。</p><p class="small">校园外景参考学校发布的<a target="_blank" rel="noopener" href="https://www.dukekunshan.edu.cn/about/maps-directions/">校园地图</a>与<a target="_blank" rel="noopener" href="https://www.dukekunshan.edu.cn/zh-hans/photo-gallery/">建筑照片</a>。楼层与外观参考<a target="_blank" rel="noopener" href="https://news.dukekunshan.edu.cn/zh-hans/campus-news/a-look-inside-duke-kunshans-bigger-and-better-campus/">二期校园介绍</a>、<a target="_blank" rel="noopener" href="https://www.sz-epia.cn/ab03/%E7%8E%AF%E5%A2%83%E5%BD%B1%E5%93%8D%E6%8A%A5%E5%91%8A%E8%A1%A8%EF%BC%88%E6%98%86%E5%B1%B1%E6%9D%9C%E5%85%8B%E5%A4%A7%E5%AD%A6%E4%BA%8C%E6%9C%9F%E5%BB%BA%E8%AE%BE%E5%B7%A5%E7%A8%8B%E9%A1%B9%E7%9B%AE%EF%BC%89.pdf#page=6">建设资料</a>与<a target="_blank" rel="noopener" href="https://athletics.dukekunshan.edu.cn/sport-complex/facilities/">体育设施介绍</a>。楼高、步道与绿化为近似还原，现场通行请以校方指引为准。</p><button id="hide" class="action">'+icon('eye')+'隐藏界面</button>')
 $('hide').onclick=()=>{$('sheet').close();document.body.classList.add('clean')}
}
const mapX=-166,mapZ=-182,mapW=756,mapH=432
export function mapDraw(canvas,world,cam,small,itinerary=[]){
 let c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,S=w/mapW
 c.setTransform(S,0,0,S,-mapX*S,h*.5-(mapZ+mapH*.5)*S)
 c.fillStyle=small?'#26495c':'#d9e8dc';c.fillRect(-200,-300,900,800)
 function rect([x,z,w,d,a=0],color){
  c.save();c.translate(x,z);c.rotate(a);c.fillStyle=color;c.fillRect(-w*.5,-d*.5,w,d);c.restore()
 }
 for(let path of world.paths)rect(path,small?'#527383':'#f9f8ed')
 c.beginPath()
 for(let [x,z] of lake)c.lineTo(x,z)
 c.closePath();c.fillStyle=small?'#60bcd1':'#8ccfdf';c.fill()
 c.strokeStyle=small?'#89c8da':'#f5f9fa';c.lineWidth=2.7;c.stroke()
 for(let b of POOLS)rect(b,'#359cb8')
 for(let b of [[361,116,57,84],[282,60,67,9],[361,60,41,8],[502,-79,69,103]])rect(b,small?'#5c9487':'#a2cf94')
 for(let b of world.bridges)rect(b,small?'#cee0de':'#fff')
 for(let [x,z,r] of world.mapTrees){c.fillStyle=small?'#649c93':'#a0c6aa';c.beginPath();c.arc(x,z,r*1.5,0,Math.PI*2);c.fill()}
 for(let [x,z,w,d,a] of world.footprints){rect([x+3,z+4,w,d,a],small?'#1f3c50':'#adc3c5');rect([x,z,w,d,a],small?'#9cb3bd':'#fdfdfb')}
 c.lineWidth=9.7;c.strokeStyle=small?'#c98f7c':'#d58769';c.beginPath()
 c.arc(502,-125.2,41.4,Math.PI,2*Math.PI);c.arc(502,-40.8,41.4,0,Math.PI);c.closePath();c.stroke()
 for(let z of [-143,-18])rect([446,z,17.6,32.5],'#62a3b2')
 if(itinerary.length){
  c.beginPath();c.moveTo(cam.x,cam.z)
  for(let p of itinerary)c.lineTo(p[0],p[1])
  c.lineCap='round';c.lineJoin='round';c.strokeStyle='#174266';c.lineWidth=10;c.stroke()
  c.strokeStyle='#fddd91';c.lineWidth=6;c.stroke()
 }
 rect([...WP,23,12],small?'#ffd090':'#d89b5a')
 if(small){
  c.save();c.translate(cam.x,cam.z);c.rotate(cam.yaw);c.beginPath();c.moveTo(0,0);c.arc(0,0,91,-2.1,-1.04);c.closePath()
  let g=c.createRadialGradient(0,0,0,0,0,91);g.addColorStop(0,'#fff');g.addColorStop(1,'#acfff200')
  c.fillStyle=g;c.fill();c.restore()
  c.beginPath(); c.arc(cam.x,cam.z,18,0,Math.PI*2);c.fillStyle='#237ae7';c.strokeStyle='#fff';c.lineWidth=6;c.fill();c.stroke()
  c.beginPath();c.arc(cam.x,cam.z,7,0,Math.PI*2);c.fillStyle='#fff';c.fill()
  c.setTransform(1,0,0,1,0,0);let g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,'#061b3815');g2.addColorStop(.5,'#0e254200');g2.addColorStop(1,'#081b33fa');c.fillStyle=g2;c.fillRect(0,0,w,h)
 }else{
  c.save();c.translate(cam.x,cam.z);c.rotate(cam.yaw)
  c.beginPath();c.moveTo(0,0);c.arc(0,0,49,-2.1,-1.04);c.closePath()
  let field=c.createRadialGradient(0,0,0,0,0,49)
  field.addColorStop(0,'#1b7ee3de');field.addColorStop(1,'#338de608')
  c.fillStyle=field;c.fill()
  c.beginPath();c.arc(0,0,7.5,0,Math.PI*2);c.fillStyle='#1378db';c.strokeStyle='white';c.lineWidth=2.25;c.fill();c.stroke();c.restore()
  c.textAlign='center';c.lineJoin='round';c.lineWidth=3.5;c.strokeStyle='#f8fbf5ee'
  c.fillStyle='#304d5a';c.font='bold 11.4px system-ui,sans-serif'
  for(let [text,x,z] of [['研究生中心',204,-11],['一期学生公寓',0,-50],['教师公寓',-115,-49],['主草坪',360,124],['南门',362,230],['员工中心',510,119],['SVB I',106,-110],['SVB II',204,-110]]){
   c.strokeText(text,x,z);c.fillText(text,x,z)
  }
  c.fillStyle='#315467';c.font='bold 12px Arial';c.textAlign='center';c.fillText('N',-121,-142);c.beginPath();c.moveTo(-121,-137);c.lineTo(-128,-115);c.lineTo(-121,-119);c.lineTo(-114,-115);c.fill()
 }
}
export function showMap(world,cam,index,go,walkTo,showCampus){
 let dots='',list=''
 const anchors={CC:[-53,74],AVE:[283,60],SF:[502,-84],CCT:[345,24],SQ:[361,196],VCT:[427,169],RH:[347,-82],WP:[10,37]}
 const names={WDR:'研究院',RH:'二期本科生公寓',SPC:'体育馆'}
 const colors={AB:'study',IB:'study',WDR:'study',LIB:'study',SPC:'sport',SF:'sport',RH:'sport',AQ:'place',AVE:'place',SQ:'place'}
 stops.forEach((s,i)=>{
  const [x,z]=anchors[s.id]||s.anchor
  const a=index===i?'active':'',l=(x-mapX)/mapW*100,t=(z-mapZ)/mapH*100
  const cls=colors[s.id]||'venue'
  dots+='<button data-dest="'+i+'" class="spot '+cls+' '+a+'" style="left:'+l+'%;top:'+t+'%" aria-label="前往'+s.name+'" title="'+s.name+'">'+(names[s.id]||s.name)+'</button>'
  list+='<button class="'+cls+' '+a+'" data-dest="'+i+'"><span></span>'+s.name+'<small>'+(official.has(s.id)?s.id:'')+'</small></button>'
 })
 const orient='<div class="orientation">上北下南，西侧为一期湖区，东侧为二期。从南门向北看，主草坪左侧是图书馆，右侧是行政楼。 <a href="https://dnas.dukekunshan.edu.cn/wp-content/uploads/2024/05/DKU-campus-map-PDF.pdf" target="_blank" rel="noopener noreferrer">校方总图 ↗</a></div>'
 const key='<div class="legend"><span class="study">教学科研</span><span class="venue">公共服务</span><span class="sport">生活运动</span><span class="place">广场道路</span></div>'
 popup('Campus map','校园地图','<div class="mapMode"><button id="jumpMode" aria-pressed="true">'+icon("air")+'切换视角</button><button id="pathMode" aria-pressed="false">'+icon("walk")+'步行前往</button><button id="overviewBtn">全校鸟瞰</button></div>'+orient+'<div class="atlasLayout"><div class="mapBox"><div class="scroller" id="atlasScroll"><div id="plan"><canvas width="1890" height="1080" id="chart"></canvas>'+dots+'</div></div>'+key+'</div><div id="list">'+list+'</div></div>','atlas')
 mapDraw($('chart'),world,cam,false,world.itinerary)
 const sc=$('atlasScroll')
 sc.scrollLeft=$('plan').querySelector('.active').offsetLeft-sc.clientWidth*.5
 $('overviewBtn').onclick=()=>{$('sheet').close();showCampus()}
 let walk=false
 function mode(v){walk=v;press($('jumpMode'),!v);press($('pathMode'),v)}
 $('jumpMode').onclick=()=>mode(false);$('pathMode').onclick=()=>mode(true)
 document.querySelectorAll('[data-dest]').forEach(b=>b.onclick=()=>{$('sheet').close();(walk?walkTo:go)(+b.dataset.dest)})
}
let audio,master,timer
export async function ambience(on,sky){
 if(!on){
  clearTimeout(timer);master?.gain.setTargetAtTime(0,audio.currentTime,.1)
  if(audio)timer=setTimeout(()=>audio.suspend(),680)
  return
 }
 if(!audio){
  audio=new (window.AudioContext||window.webkitAudioContext)()
  master=audio.createGain();master.gain.value=0;master.connect(audio.destination)
  let b=audio.createBuffer(2,audio.sampleRate*6,audio.sampleRate)
  for(let i=0;i<2;i++){let a=b.getChannelData(i),k=0;for(let j=0;j<a.length;j++){k=.93*k+.056*(Math.random()*2-1);a[j]=k}}
  let src=audio.createBufferSource();src.buffer=b;src.loop=true
  let filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=820
  let lfo=audio.createOscillator(),amp=audio.createGain();amp.gain.value=320;lfo.frequency.value=.17;lfo.connect(amp);amp.connect(filter.frequency);lfo.start()
  src.connect(filter);filter.connect(master);src.start()
 }
 clearTimeout(timer);await audio.resume();master.gain.setTargetAtTime(.27,audio.currentTime,.26)
 function chirp(){
  let night=sky()===2,t=audio.currentTime,f=night?3940:1960+Math.random()*1300
  for(let k=0;k<(night?4:3);k++){
   let a=t+k*(night?.092:.175),l=night?.065:.14,s=audio.createOscillator(),g=audio.createGain()
   s.frequency.setValueAtTime(f*(night?.98:.76),a);s.frequency.exponentialRampToValueAtTime(f,a+l*.35);s.frequency.exponentialRampToValueAtTime(f*(night?1.01:.63+Math.random()*.2),a+l)
   g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(night?.007:.017,a+.023);g.gain.exponentialRampToValueAtTime(.0001,a+l)
   s.connect(g);g.connect(master);s.start(a);s.stop(a+l+.02)
  }
  timer=setTimeout(chirp,3200+Math.random()*6600)
 }
 timer=setTimeout(chirp,410)
}
