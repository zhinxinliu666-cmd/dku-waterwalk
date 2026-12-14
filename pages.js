// Publish only compiled code. The other assets live directly in docs/.
// Do not overwrite HTML, styles, gallery content or audio from a stale build.
import {copyFileSync} from 'node:fs'

for (const name of ['app.js', 'lake.wasm']) {
  copyFileSync(`dist/${name}`, `docs/${name}`)
}
