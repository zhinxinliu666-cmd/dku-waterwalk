// All seasonal colour is applied in model space. Re-use the same vertex buffers
// and the baked shadow field, keeping the sky and the daylight controls separate.
const sat=x=>Math.min(255,Math.max(0,Math.round(x)))
function color(c,season){
 if(season===2)return c
 let m=c>>>24,r=c>>16&255,g=c>>8&255,b=c&255,x=r/Math.max(g,1),v=Math.max(r,g,b)
 const pack=(R,G,B)=>(m<<24)|(sat(R)<<16)|(sat(G)<<8)|sat(B)
 if(m===5){
  if(season===0)return pack(.91*r,1.10*g,.91*b)
  if(season===1)return pack(.57*r,g*.89,b*1.24)
  return pack(154+v*.36,175+v*.31,193+v*.25)
 }
 if(m===18){
  if(season===0)return pack(.95*r,Math.max(g,89),b*1.25)
  if(season===1)return pack(.96*r,g,b*1.3)
  return pack(90+r*.38,95+g*.36,123+b*.41)
 }
 if(season===0){
  if(x>1.04)return x>1.98?pack(v*1.14,v*.46,v*.6):pack(v*1.23,v*.82,v*.91)
  if(x>.76)return pack(g*1.17,g*1.26,b*.98)
  return pack(r*.91,g*1.18,b*1.03)
 }
 if(season===1){
  if(x>1.04)return x>1.98?pack(.165*v,.65*v,.34*v):pack(v*.45,v*.82,v*.2)
  return pack(.66*r,1.03*g,1.22*b)
 }
 if(m===6||m===24){
  if(x>.84)return pack(31+v*.82,34+v*.84,42+v*.88)
  return pack(26+r*.73,35+g*.77,47+b*.86)
 }
 return c
}
export function palette(buffer,start,end,gpu=false){
 let arr=new Uint32Array(buffer),k=gpu?15:13,len=0
 const offsets=new Int32Array(Math.ceil((end-start)/k)),colors=new Uint32Array(offsets.length)
 let swap=c=>(c&0xff00ff00)|((c&255)<<16)|((c>>16)&255)
 for(let i=start;i<end;i+=k){
  let c=arr[i],m=c>>>24
  if(m===5||m===6||m===18||m===24){
   offsets[len]=i;colors[len++]=gpu?swap(c)>>>0:c
  }
 }
 return (current,s)=>{
  let mem=new Uint32Array(current)
  for(let j=0;j<len;j++){
   let c=color(colors[j],s)
   const p=offsets[j]
   if(gpu)mem[p]=mem[p+5]=mem[p+10]=swap(c)
   else mem[p]=c
  }
 }
}
