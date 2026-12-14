// Original instrumental miniatures for the campus walk. No remote samples,
// network calls, streaming codec or audio worklet required.
export const tracks=['水岸晨光','银杏慢舞']

function synthesize(index){
// Each bar is a bass and a voicing followed by melody in eighth notes.
// An empty melody lets the strings or the piano's resonance take the lead.
const morning={
 beat:60/78, meter:4,
 harmony:{
  D:[38,45,54,57,62,64], A:[37,45,52,57,61,64], B:[35,42,50,54,57,62],
  G:[31,43,50,54,59,62], F:[42,50,54,57,62,66], E:[40,47,50,55,59,62],
  V:[33,45,52,55,61,64], S:[33,45,52,55,62,64], M:[42,49,52,57,61,64],
  C:[36,43,52,55,59,64], H:[43,50,55,59,62,69], T:[38,45,50,54,57,62]
 },
 bars:[
  'D 0:2 69 71 74:3 76','A 73:3 71 69:4','B 66:2 69 71 74:2 73 71','G 69:4 67:2 66:2',
  'F 64 66 69:4 66:2','E 67:3 69 71:2 74:2','S 76:3 74 71:2 69:2','V 73:4 0:2 69 71',
  'D 74:3 76 78:2 76 74','A 76:4 73:2 69:2','B 71:2 74 76 78:3 81','G 79:4 78:2 74:2',
  'F 76 74 69:3 66 69:2','E 71:3 69 67:2 64:2','V 69:2 73:2 76:3 73','D 74:6 0:2',
  'B 66:3 69 71:2 73:2','G 74:3 71 69:2 67:2','D 66:2 64 62 66:2 69:2','A 64:4 0:2 64 66',
  'C 67:2 71:2 76:3 74','G 71:2 69 67 74:4','E 76:3 78 79:2 76:2','S 74:3 73 71:2 69:2',
  'M 73:2 74 76 78:2 81:2','B 78:3 76 74:2 71:2','H 74:2 76 78 79:3 78','S 76:4 0:2 69 71',
  'D 74:3 76 78:2 76 74','A 73:3 71 69:4','B 66:2 69 71 74:2 73 71','G 69:4 67:2 66:2',
  'F 64 66 69:4 62:2','E 67:3 66 64:2 67:2','V 69:3 64 61:2 57:2','T 62:6 0:2'
 ]
}
const waltz={
 beat:60/86,meter:3,
 harmony:{
  E:[39,46,55,58,63,67], B:[38,46,53,58,62,65], C:[36,43,51,55,58,63],
  A:[32,44,51,55,60,63], G:[31,43,51,55,58,63], F:[41,48,51,56,60,63],
  D:[34,46,53,56,62,65], S:[34,46,53,56,63,65], M:[43,50,53,58,62,65],
  H:[35,43,50,53,59,62], T:[39,46,51,55,58,63], L:[37,44,53,56,61,65]
 },
 bars:[
  'E 67:3 65 63:2','B 65:2 70:4','C 72:3 70 67:2','A 63:4 60 62',
  'G 63:2 67 70 75:2','F 72:3 68 65:2','S 63:2 65:2 68:2','D 70:4 0 65',
  'E 67:3 65 63:2','B 65 67 70:4','C 72:2 75:2 79:2','A 77:3 75 72:2',
  'G 70:3 67 63:2','F 65:2 68:2 72:2','D 70:2 68 65 62:2','E 63:4 0:2',
  'C 0 60 63:2 67:2','H 71:3 67 65:2','C 63:2 67:2 72:2','M 70:4 67:2',
  'A 68:3 70 72:2','E 75:2 70:2 67:2','L 68:2 73:2 77:2','D 74:4 0 70',
  'E 79:3 77 75:2','B 77:2 74:2 70:2','C 72:2 75 74 72:2','A 68:4 0 65',
  'G 67:2 63:2 58:2','F 60:3 63 65:2','D 62:2 58:2 56:2','T 55:4 0:2'
 ]
}
function random(seed){
 return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
function arrange(index){
 const song=index?waltz:morning,rand=random(883+index)
 const events=[]
 let time=0
 for(let i=0;i<song.bars.length;i++){
  const [key,...notes]=song.bars[i].split(' '),ch=song.harmony[key]
  const end=i===song.bars.length-1,j=i%8
  const tempo=song.beat*(1+.016*Math.cos(i*.89)+(j===7?.064:0)+(end?.135:0))
  const rubato=time+.006*rand(),pulse=(index?.97:1)*(.95+.08*Math.sin(i*1.84)+(i>=16&&i<=22?-.093:0))
  function add(pitch,off,length,level,pad=false){
   const t=rubato+off*.5*tempo+.012*rand()
   events.push({t,pitch,duration:length*tempo*.5,level:level*pulse*(.92+.12*rand()),pad})
  }
  let k=0
  for(let token of notes){
   const [pitch,len=1]=token.split(':').map(Number)
   if(pitch)add(pitch,k+.022,len+.64,len===1?.69:k===0?.99:.91)
   k+=len
  }
  add(ch[0],0,index?5.2:7.2,index?.59:.52)
  if(index){
   // The second beat arrives slightly early and rolls from bass to treble.
   if(i>=8&&i<28)add(ch[1],.025,4.7,.21)
   if(end){
    for(let q=1;q<6;q++)add(ch[q],.22*q,6,.29)
   }else if(i>=16&&i<24){
    ;[1,2,4,3,2].forEach((n,t)=>add(ch[n],t+1,3.1,.34-.022*t))
   }else{
    for(let n=2;n<5;n++)add(ch[n],1.892+.046*n,2.13,.274)
    for(let n=2;n<(j===7?3:5);n++)add(ch[n],4+.026*n,1.86,.193)
    if(j===1||j===5)add(ch[5],4.07,2.3,.22)
   }
  }else{
   const sequence=end?[1,2,3,4]:j===7?[1,2,3,4]:i<8?[1,2,3,4,3,2]:i>=16&&i<24?[1,3,4,5,4,3]:[1,2,3,4,5,3,2]
   sequence.forEach((n,q)=>add(ch[n],q+1,Math.min(4.3,7.7-q),q===3?.32:.239))
   if(i>=3&&i<song.bars.length-1){
    for(let n=2;n<5;n++)add(ch[n],0,8.9,.163*(i<8?.65:1),true)
   }
  }
  time+=tempo*song.meter
 }
 return {duration:time,events:events.sort((a,b)=>a.t-b.t)}
}
const rate=22050,bank=new Map()
// Build a sparse bank of notes on first use. Slightly inharmonic partials,
// differently tuned unison strings, a soft hammer attack and two-stage decay.
function piano(key){
 const keyHz=440*2**((key-69)/12),rng=random(key+993)
 const pcm=new Float32Array(Math.ceil(rate*(key<52?5.75:4.4)))
 const bend=.000085+.0001*((key-55)/26)**2,weight=keyHz/330
 const out=[1,.47,.246,.109,.064,.04,.037,.021,.015,.011,.008,.004]
 for(let h=1;h<=out.length;h++){
  const freq=h*keyHz*Math.sqrt((1+h*h*bend)/(1+bend))
  if(freq>7600)break
  const amp=out[h-1]*(.95+.1*rng())/(1+.013*h*h*weight)
  for(let detune of key<40?[0]:[-.00059,.00049]){
   const w=2*Math.PI*freq*(1+detune)/rate,phase=.2+rng()*.7
   let A=amp*(key<40?1:detune<0?.59:.41)
   const decay=Math.exp(-(.46+.612*weight**.63+.159*h+.018*h*h)/rate)
   const b=2*Math.cos(w)*decay,c=decay*decay
   let u=A*Math.sin(phase),v=A*Math.sin(phase+w)*decay
   let attack=1,fast=1
   const rise=Math.exp(-1/(rate*.0038)),settle=Math.exp(-1/(rate*(.102/h+.042)))
   const stop=Math.min(pcm.length,Math.ceil(-7.5/Math.log(decay)))
   for(let n=0;n<stop;n++){
    pcm[n]+=u*(1-attack)*(.68+.32*fast)
    const next=b*v-c*u
    u=v;v=next;attack*=rise;fast*=settle
   }
  }
 }
 let thud=0,rumble=0
 for(let i=0;i<rate*.135;i++){
  thud=.56*thud+.44*(rng()-.5)
  rumble=rumble*.947+.053*thud
  pcm[i]+=(.085*thud+.68*rumble)*Math.min(1,i/72)*Math.exp(-i/(rate*.02))
 }
 return pcm
}
function strings(key){
 const f=440*2**((key-69)/12),rng=random(33+key)
 const b=new Float32Array(rate*6)
 for(let n=0;n<5;n++){
  const w=f*(1+(n-2)*.0022)*2*Math.PI/rate
  const w2=2*Math.PI*(4.63+rng()*.84)/rate
  const phase=rng()*6.28
  let a=Math.sin(phase),c=Math.cos(phase)
  for(let k=0;k<b.length;){
   const theta=w*(1+.0022*Math.sin(phase+k*w2)),cs=Math.cos(theta),sn=Math.sin(theta)
   for(let last=Math.min(b.length,k+64);k<last;k++){
    const x=a*cs+c*sn
    c=c*cs-a*sn;a=x
    const y=a*a
    b[k]+=.224*a*(1+.7*c+.153*(3-4*y)+.072*(5+y*(16*y-20)))
   }
  }
 }
 return b
}
function render(index){
 const {events,duration}=arrange(index)
 const frames=Math.round(duration*rate),left=new Float32Array(frames),right=new Float32Array(frames)
 for(const {t,pitch,duration:len,level,pad} of events){
  const root=Math.round(pitch/(pad?6:4))*(pad?6:4),id=pad?root+128:root
  if(!bank.has(id))bank.set(id,pad?strings(root):piano(root))
  const source=bank.get(id),step=2**((pitch-root)/12)
  const start=Math.round(rate*t),release=rate*len,fade=rate*(pad?1.54:.68)
  const end=Math.min(Math.floor((source.length-1)/step),Math.floor(release+fade))
  const pan=Math.max(-.4,Math.min(.4,(pitch-58)*.016))
  const gain=level*(pad?.36:.455)*(pitch<46?.85:1)
  const l=gain*Math.sqrt(1-pan),r=gain*Math.sqrt(1+pan)
  for(let k=0;k<end;k++){
   const x=k*step,i=x|0,f=x-i
   const env=k>release?((end-k)/fade)**2:pad?Math.min(1,k/(rate*.92)):1
   const a=(source[i]+(source[i+1]-source[i])*f)*env
   let pos=start+k
   if(pos>=frames)pos-=frames
   left[pos]+=l*a;right[pos]+=r*a
  }
 }
 // Sympathetic early room reflections and a diffuse stereo late field.
 // Circular delay taps preserve tails through each loop seam.
 for(const [chan,other,offset] of [[left,right,0],[right,left,1]]){
  for(let k=0;k<5;k++){
   const gap=Math.round(rate*([.023,.037,.073,.127,.189][k]+.00437*offset)),level=[.176,.116,.114,.091,.069][k]
   const source=k%2?other:chan
   let memory=0
   for(let i=0;i<frames;i++){
    memory+=.42*(source[i<gap?i+frames-gap:i-gap]-memory)
    chan[i]+=memory*level
   }
  }
 }
 // Low density late field for the soft piano sustain.
 for(const [chan,offset] of [[left,0],[right,1]]){
  for(let gap of [2543,3251,4057]){
   const delay=new Float32Array(gap+offset*89),N=delay.length
   let pos=0,memory=0
   for(let i=-rate;i<frames;i++){
    const j=i<0?i+frames:i
    memory+=.58*(delay[pos]-memory)
    delay[pos]=chan[j]+memory*.54
    if(i>=0)chan[j]+=memory*.093
    if(++pos===N)pos=0
   }
  }
 }
 let peak=0
 for(let i=0;i<frames;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]))
 const norm=.78/Math.max(.01,peak)
 for(let i=0;i<frames;i++){left[i]*=norm;right[i]*=norm}
 return [left,right]
}

return render(index)
}

let context,master,voice,haltTimer,level=.62,selected=-1,cancelRender
// Use the same offline-safe Blob Worker strategy as the software renderer.
// Only the active score is retained. A rapid switch cancels the pending mix.
function mixScore(index){
 if(typeof Worker==='undefined')return Promise.resolve(synthesize(index))
 return new Promise((resolve,reject)=>{
  let worker,url,finished=false
  function end(){
   finished=true;worker?.terminate()
   if(url)URL.revokeObjectURL(url)
   cancelRender=null
  }
  function fallback(e){
   if(finished)return
   e?.preventDefault?.();end()
   try{resolve(synthesize(index))}catch(error){reject(error)}
  }
  try{
   const code=['self.onmessage=e=>{const samples=(',synthesize.toString(),')(e.data);self.postMessage(samples,samples.map(b=>b.buffer))}']
   url=URL.createObjectURL(new Blob(code,{type:'text/javascript'}))
   worker=new Worker(url)
   worker.onerror=fallback
   worker.onmessage=({data})=>{if(!finished){end();resolve(data)}}
   cancelRender=()=>{end();resolve(null)}
   worker.postMessage(index)
  }catch(err){fallback(err)}
 })
}
function fade(param,value,sec){
 const t=context.currentTime
 if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(t)
 else param.cancelScheduledValues(t)
 param.setTargetAtTime(value,t,sec)
}
function retire(){
 if(!voice)return
 const old=voice;voice=null
 fade(old.bus.gain,0,.083)
 old.source.stop(context.currentTime+.65)
 old.source.onended=()=>{old.bus.disconnect();old.source.disconnect()}
}
function focus(){
 if(!context)return
 clearTimeout(haltTimer)
 if(document.hidden||selected<0){
  fade(master.gain,0,.04)
  haltTimer=setTimeout(()=>context.suspend().catch(()=>{}),325)
 }else{
  context.resume().catch(()=>{})
  fade(master.gain,level,.092)
 }
}
export async function playMusic(track,volume=.62){
 const next=Number.isInteger(track)&&track>=0&&track<tracks.length?track:-1
 level=Number.isFinite(volume)?Math.min(1,Math.max(0,volume)):.62
 if(next<0){
  selected=-1
  cancelRender?.();retire();focus()
  return
 }
 if(!context){
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)throw Error('此浏览器不支持音乐播放')
  context=new AC()
  master=context.createGain();master.gain.value=0;master.connect(context.destination)
  document.addEventListener('visibilitychange',focus)
 }
 clearTimeout(haltTimer)
 const resume=context.resume()
 fade(master.gain,document.hidden?0:level,.044)
 if(next===selected&&(voice||cancelRender))return resume
 selected=next
 cancelRender?.()
 const [,data]=await Promise.all([resume,mixScore(next)])
 if(!data||selected!==next)return
 const buf=context.createBuffer(2,data[0].length,22050)
 buf.getChannelData(0).set(data[0]);buf.getChannelData(1).set(data[1])
 const source=context.createBufferSource(),bus=context.createGain()
 source.loop=true;source.buffer=buf
 source.connect(bus);bus.connect(master);bus.gain.value=0
 retire()
 voice={source,bus}
 source.start();fade(bus.gain,1,.094)
 if(document.hidden)focus()
}
