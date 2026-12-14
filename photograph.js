import {stops} from './scene.js'
import {$,icon,popup} from './ui.js'
import {isEnglish,t,stopName} from './locale.js'
export const seasons=['春樱','盛夏','金秋','初雪']
const seasonName=i=>t(seasons[i],['Spring','Summer','Autumn','Winter'][i])
const palettes=['#ffe4eb,#ff9cab 64%,#d9648c','#b8eb79,#2ab279 60%,#0f7585','#fde38c,#f88c3c 60%,#d94932','#fff,#b7ddef 60%,#6a8cbd']
function refreshSeason(){
 const season=$('season')
 $('seasonText').textContent=seasonName(Number(season.dataset.current??2))
}
window.addEventListener('dku-language',refreshSeason)
refreshSeason()
export function selectSeason(current,on){
 const items=seasons.map((_,i)=>'<button class="choice" aria-pressed="'+(i===current)+'" data-season="'+i+'"><i style="background:linear-gradient(120deg,'+palettes[i]+')"></i>'+seasonName(i)+'</button>').join('')
 popup(t('Four seasons','Campus scenery'),t('校园四季','Seasons'),'<div id="choices">'+items+'</div>')
 document.querySelectorAll('[data-season]').forEach(node=>node.onclick=()=>{
  const i=Number(node.dataset.season)
  $('season').dataset.current=i
  refreshSeason()
  $('season').firstElementChild.style.background='linear-gradient(120deg,'+palettes[i]+')'
  $('sheet').close();on(i)
 })
}
// Copy the active WebGL framebuffer in the same paint task as the draw call.
export function takePhoto(scene,i,season,sky){
 const cn=document.createElement('canvas'),w=cn.width=scene.width,h=cn.height=scene.height,c=cn.getContext('2d')
 c.drawImage(scene,0,0,w,h)
 for(const id of ['overlay','fx'])c.drawImage($(id),0,0,w,h)
 const grad=c.createLinearGradient(0,h*.66,0,h)
 grad.addColorStop(0,'#031c3700');grad.addColorStop(1,'#041d3ac9');c.fillStyle=grad;c.fillRect(0,0,w,h)
 const s=Math.min(w/720,h/620),pad=s*35
 const spot=stops[i],time=t(['日间','夕照','月夜'],['Day','Sunset','Night'])[sky]
 const moment=seasonName(season)+'  ·  '+time
 c.save();c.translate(pad,h-pad);c.scale(s,s)
 c.fillStyle='#adede8';c.fillRect(0,-78,31,2)
 c.font='500 12px Arial,sans-serif';c.fillStyle='white'
 c.fillText('D U K E   K U N S H A N   U N I V E R S I T Y',41,-73)
 c.font='600 37px "Songti SC","Noto Serif CJK SC",serif'
 c.fillText(t('昆山杜克大学 · ','')+stopName(spot),0,-19,w/s-70)
 c.font='15px Arial,sans-serif';c.fillText(isEnglish()?moment:spot.en+'    /    '+moment,1,8,w/s-70)
 c.restore()
 const jpg=cn.toDataURL('image/jpeg',.96)
 popup('From Duke Kunshan',t('水岸明信片','Campus postcard'),'<img id="postcard"><a class="action" id="save">'+icon('down')+t('保存明信片','Save postcard')+'</a>','photo')
 $('postcard').alt=stopName(spot)+' · '+moment
 $('postcard').src=$('save').href=jpg
 $('save').download='DKU-'+spot.id+'-'+seasonName(season)+'-'+time+'.jpg'
}
