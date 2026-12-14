import {stops} from './scene.js'
import {$,icon,popup} from './ui.js'
export const seasons=['春樱','盛夏','金秋','初雪']
const palettes=['#ffe4eb,#ff9cab 64%,#d9648c','#b8eb79,#2ab279 60%,#0f7585','#fde38c,#f88c3c 60%,#d94932','#fff,#b7ddef 60%,#6a8cbd']
export function selectSeason(current,on){
 let items=seasons.map((s,i)=>'<button class="choice" aria-pressed="'+(i===current)+'" data-season="'+i+'"><i style="background:linear-gradient(120deg,'+palettes[i]+')"></i>'+s+'</button>').join('')
 popup('Four seasons','校园四季','<div id="choices">'+items+'</div>')
 document.querySelectorAll('[data-season]').forEach(node=>node.onclick=()=>{
  let i=Number(node.dataset.season)
  $('seasonText').textContent=seasons[i];$('season').firstElementChild.style.background='linear-gradient(120deg,'+palettes[i]+')'
  $('sheet').close();on(i)
 })
}
// Copy the active WebGL framebuffer in the same paint task as the draw call.
export function takePhoto(scene,i,season,sky){
 let cn=document.createElement('canvas'),w=cn.width=scene.width,h=cn.height=scene.height,c=cn.getContext('2d')
 c.drawImage(scene,0,0,w,h)
 for(let id of ['overlay','fx'])c.drawImage($(id),0,0,w,h)
 let grad=c.createLinearGradient(0,h*.66,0,h)
 grad.addColorStop(0,'#031c3700');grad.addColorStop(1,'#041d3ac9');c.fillStyle=grad;c.fillRect(0,0,w,h)
 let s=Math.min(w/720,h/620),pad=s*35,times=['日间','夕照','月夜']
 c.save();c.translate(pad,h-pad);c.scale(s,s)
 c.fillStyle='#adede8';c.fillRect(0,-78,31,2)
 c.font='500 12px Arial,sans-serif';c.fillStyle='white'
 c.fillText('D U K E   K U N S H A N   U N I V E R S I T Y',41,-73)
 c.font='600 37px "Songti SC","Noto Serif CJK SC",serif'
 c.fillText('昆山杜克大学 · '+stops[i].name,0,-19)
 c.font='15px Arial,sans-serif';c.fillText(stops[i].en+'    /    '+seasons[season]+'  ·  '+times[sky],1,8)
 c.restore()
 const jpg=cn.toDataURL('image/jpeg',.96)
 popup('From Duke Kunshan','水岸明信片','<img id="postcard" alt="当前的校园风景"><a class="action" id="save">'+icon("down")+'保存明信片</a>','photo')
 $('postcard').src=$('save').href=jpg;$('save').download='DKU-'+stops[i].id+'-'+seasons[season]+'-'+times[sky]+'.jpg'
}
