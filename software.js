// An optional raster worker for devices without WebGL2. Keep at most
// one frame in progress. Input updates the camera on the UI thread while
// the rasterizer works, and the next frame uses the latest position.
function renderer(){
 let wasm
 self.onmessage=({data:m})=>{
  if(m.bin){
   wasm=new WebAssembly.Instance(new WebAssembly.Module(m.bin),{env:{abort(){throw Error('raster')}}}).exports
   wasm.allocate(m.n,m.count)
   new Uint8Array(wasm.memory.buffer).set(new Uint8Array(m.base))
   return
  }
  if(m.reflections){
   new Uint8Array(wasm.memory.buffer,wasm.environment(),m.reflections.byteLength).set(m.reflections)
   return
  }
  const ptr=wasm.resize(m.w,m.h)
  if(m.colors){
   const u=new Uint32Array(wasm.memory.buffer)
   for(let i=0,k=m.offset;i<m.colors.length;i++,k+=13)u[k]=m.colors[i]
  }
  if(m.shimmer)wasm.shimmer(m.params[8])
  else wasm.render(...m.params)
  const pixels=new Uint8ClampedArray(wasm.memory.buffer,ptr,m.w*m.h*4).slice()
  const visible=m.probes.map(([x,y,z])=>wasm.visible(x,y,z))
  self.postMessage({pixels,visible},[pixels.buffer])
 }
}
export function rasterWorker(g,bin,{n,count,colorStart},onFailure){
 if(typeof Worker==='undefined'||typeof Blob==='undefined')return null
 let worker,url
 try{
  let blob=new Blob(['(',renderer.toString(),')()'],{type:'text/javascript'})
  url=URL.createObjectURL(blob);worker=new Worker(url)
  // Source data is captured before the first framebuffer allocation.
  let base=g.memory.buffer.slice(0)
  let lastSeason=2,busy=false,complete
  worker.onerror=event=>{event.preventDefault();worker.terminate();onFailure()}
  worker.onmessage=event=>{busy=false;complete(event.data)}
  worker.postMessage({bin,n,count,base},[base])
  return {
   setReflections(reflections){worker.postMessage({reflections},[reflections.buffer])},
   get busy(){return busy},
   send(m,season,done){
    let transfers=[]
    if(season!==lastSeason){
      const colors=new Uint32Array(count),u=new Uint32Array(g.memory.buffer)
      for(let j=0,k=colorStart;j<count;j++,k+=13)colors[j]=u[k]
      lastSeason=season;m.offset=colorStart;m.colors=colors;transfers.push(colors.buffer)
    }
    busy=true;complete=done
    worker.postMessage(m,transfers)
   }
  }
 }catch{
  worker?.terminate();return null
 }finally{if(url)URL.revokeObjectURL(url)}
}
