import {tracks,playMusic} from './music.js'
import {t} from './locale.js'
import {$,ambience,press,icon,notice} from './ui.js'

// Use an actual media element in the input event. The synthesizer remains
// available for browsers which cannot decode the bundled recordings.
export function setupPlayer(sky) {
 const menu=$('player'),trigger=$('audio'),range=$('musicLevel'),nature=$('nature')
 const audio=$('score'),sources=[audio.dataset.first||audio.getAttribute('src'),audio.dataset.second]
 let selected=0,loaded=-1,birds=false,sequence=0,started=false,wanted=false,failed=false,backup=false
 let level=.61,resumeAfterHide=false
 try{const saved=localStorage.getItem('waterwalk-volume');if(saved&&+saved>0&&+saved<=1)level=+saved}catch{}
 range.value=Math.round(level*100)
 const title=i=>t(tracks[i],['First Light','Ginkgo Waltz'][i])
 const choices=tracks.map((_,i)=>{
  const b=document.createElement('button')
  b.className='tune'
  b.innerHTML=icon('play')+'<span></span><small></small>'
  b.onclick=()=>wanted&&i===selected?pause():play(i)
  $('tunes').append(b)
  return b
 })
 const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
 function timing(){
  $('musicTime').textContent=backup?'':clock(audio.currentTime||0)+(Number.isFinite(audio.duration)?' / '+clock(audio.duration):'')
 }
 function sync(){
  const active=wanted&&(backup||(!audio.paused&&audio.readyState>=2))
  press(trigger,active||birds);press(nature,birds)
  choices.forEach((b,i)=>{press(b,wanted&&selected===i);b.firstElementChild.outerHTML=icon(wanted&&selected===i?'pause':'play')})
  $('nowPlaying').textContent=failed?t('点播放音乐重试','Press Play to try again.'):
    !level&&wanted?t('音乐已静音，请调高音量','Turn up the volume to hear music.'):
    active?title(selected)+t(' · 循环播放',' · On repeat'):
    wanted?t('正在载入音乐…','Loading music…'):
    birds?t('仅播放自然声','Nature sounds only'):
    started?t('音乐已暂停','Music paused'):t('点此播放音乐','Press Play to listen.')
  $('musicState').textContent=failed?t('点播','Retry'):!level&&wanted?t('静音','Muted'):
    active?t('播放中','On'):wanted?t('载入中','Wait'):t('音乐','Music')
  $('musicToggle').textContent=wanted?t('暂停音乐','Pause'):t('播放音乐','Play')
  $('levelText').textContent=range.value+'%'
  timing()
 }
 function pause(){
  sequence++;started=true;wanted=false;failed=false;resumeAfterHide=false
  audio.pause()
  if(backup)playMusic(-1)
  backup=false;sync()
 }
 function blocked(token){
  if(token!==sequence)return
  pause();failed=true;sync()
  notice(t('请点右上角的音符，再点「播放音乐」','Open Music and tap Play.'),3600)
 }
 async function play(i,resuming=false){
  const token=++sequence
  started=true;selected=i;wanted=true;failed=false;resumeAfterHide=false
  if(!resuming&&!level){level=.61;range.value=61}
  if(backup){playMusic(-1);backup=false}
  if(loaded!==i||audio.error){
   audio.pause();loaded=i;audio.src=sources[i];audio.load()
  }
  try{
   audio.volume=level;audio.muted=!level
   const pending=audio.play()
   sync()
   await pending
   if(token===sequence)sync()
  }catch(error){
   if(token!==sequence)return
   if(error.name==='NotAllowedError'){blocked(token);return}
   audio.pause()
   try{
    await playMusic(i,level)
    if(token===sequence){backup=true;sync()}
   }catch{blocked(token)}
  }
 }
 audio.ontimeupdate=timing
 audio.onloadedmetadata=timing
 audio.onplaying=sync
 audio.onpause=()=>{if(!document.hidden&&!backup&&!resumeAfterHide)sync()}
 function show(on){
  menu.hidden=!on;trigger.setAttribute('aria-expanded',String(on))
  if(on&&(!started||failed))play(selected)
 }
 trigger.onclick=()=>show(menu.hidden)
 $('closeMusic').onclick=()=>{show(false);trigger.focus()}
 $('musicToggle').onclick=()=>wanted?pause():play(selected)
 range.oninput=()=>{
  level=+range.value/100
  try{localStorage.setItem('waterwalk-volume',level)}catch{}
  audio.volume=level;audio.muted=!level
  if(backup)playMusic(selected,level).catch(()=>blocked(sequence))
  sync()
 }
 nature.onclick=async()=>{
  birds=!birds;sync()
  try{await ambience(birds,sky)}
  catch{birds=false;sync();notice(t('当前浏览器未能播放自然声','Nature sounds are unavailable in this browser.'))}
 }
 document.addEventListener('visibilitychange',()=>{
  if(birds)ambience(!document.hidden,sky).catch(()=>{})
  if(document.hidden){
   if(wanted&&!backup){resumeAfterHide=true;sequence++;audio.pause()}
  }else if(resumeAfterHide&&wanted)play(selected,true)
 })
 function unlock(e){
  if(started||document.body.classList.contains('boot')||document.hidden||trigger.contains(e.target)||menu.contains(e.target)||$('dkuAlbum'))return
  if(e.type==='pointerdown'&&(e.pointerType!=='mouse'||e.button!==0))return
  if(e.type==='keydown'&&!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD'].includes(e.code))return
  play(selected)
 }
 for(const e of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(e,unlock,{capture:true,passive:true})
 document.addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!trigger.contains(e.target)&&!$('language')?.contains(e.target))show(false)},true)
 document.addEventListener('keydown',e=>{
  if(menu.hidden)return
  if(e.key==='Escape'){e.stopPropagation();show(false);trigger.focus()}
  else if(e.target===range&&e.key.startsWith('Arrow'))e.stopPropagation()
  else if(['KeyH','KeyM','KeyP','Slash'].includes(e.code))show(false)
 },true)
 function refreshLanguage(){
  choices.forEach((button,i)=>{
   button.querySelector('span').textContent=title(i)
   button.querySelector('small').textContent=i?t('钢琴圆舞曲','Piano waltz'):t('钢琴与弦乐','Piano & strings')
  })
  sync()
 }
 window.addEventListener('dku-language',refreshLanguage)
 refreshLanguage()
}
