// Keep an initial reflection for every pane, even on a disconnected device.
// The full-resolution, original bake is streamed after the first frame.
import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
import {inflateRawSync,deflateRawSync} from 'node:zlib'
import {probes} from './probes.js'

const compressed=Buffer.from(probes,'base64')
const atlas=inflateRawSync(compressed)
const step=8,w=640,h=1920
if(atlas.length!==w*h*4) throw new Error('Unexpected reflection atlas dimensions')
const small=Buffer.alloc(w*h*4/(step*step))
for(let y=0,i=0;y<h;y+=step) for(let x=0;x<w;x+=step){
  let r=0,g=0,b=0
  for(let v=y;v<y+step;v++) for(let u=x;u<x+step;u++){
    const p=(v*w+u)*4
    r+=atlas[p];g+=atlas[p+1];b+=atlas[p+2]
  }
  for(const c of [r,g,b])small[i++]=Math.round(c/(step*step*4))*4
  small[i++]=255
}
const preview=deflateRawSync(small,{level:9}).toString('base64')
writeFileSync('dist/reflections.bin',compressed)
await build({
  entryPoints:['app.js'],bundle:true,minify:true,target:'es2020',outfile:'dist/app.js',
  loader:{'.wasm':'binary'},
  plugins:[{name:'preview-reflections',setup(ctx){
    ctx.onLoad({filter:/[/\\]probes\.js$/},()=>({contents:'export const probes='+JSON.stringify(preview)}))
  }}]
})
