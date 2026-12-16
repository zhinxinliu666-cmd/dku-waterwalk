// Keep the lake in frame while descending from the northwest. Approach the
// deck from above the open water, clear of the tree line, then level off.
import {fromTo} from './engine.js'
import {WP} from './scene.js'
export function arrivalCamera(end,aspect,progress){
 if(progress>=1)return {...end}
 const t=Math.max(0,progress),r=1-t*t*(3-2*t),k=r*r
 const x=end.x-145*k*r,y=end.y+341*k,z=end.z-102*k
 const lens=Math.min(73,Math.max(52,88-32*aspect))
 const eye=fromTo([x,y,z],[WP[0]+61*k*k,1.52+5*k,WP[1]-8*r],end.fov+(lens-end.fov)*r)
 // End with the exact platform orientation for both portrait and landscape.
 const s=Math.min(t*2,1)
 const base=fromTo([end.x,end.y,end.z],[WP[0],1.52,WP[1]])
 eye.yaw+=s*(end.yaw-base.yaw)
 eye.pitch+=s*(end.pitch-base.pitch)
 return eye
}
