// Inline the small bilingual shell so a stalled script request can never
// prevent opening the gallery. A separate, versioned app is skipped in lite mode.
import {copyFileSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const read = path => readFileSync(path,'utf8')
const app = read('dist/app.js')
if(app.length>350000)throw Error('Check for an accidental full reflection or library import')
const version = createHash('sha256').update(app).digest('hex').slice(0,12)
const html = read('shell.html')
 .replace('/*DKU_STYLES*/',()=>read('docs/style.css'))
 .replace('/*DKU_ALBUM*/',()=>read('docs/album.js'))
 .replace('DKU_APP_VERSION',version)
if(html.length>150000 || html.includes('src="./photos.js"'))throw Error('Unexpected blocking gallery data')
for(const name of ['app.js','lake.wasm','reflections.bin']){
 copyFileSync('dist/'+name,'docs/'+name)
}
writeFileSync('docs/index.html',html)
