import assert from 'node:assert/strict'
import {plots,clearPath} from './village.js'
import {approach,entranceAt,interior} from './src/adat/Interior.js'
import {styleOf} from './src/adat/Nusantara.js'
const homes=plots.filter(x=>x.home)
assert.equal(homes.length,33)
const draw=new Proxy({createRadialGradient:()=>({addColorStop(){}})},{get:(obj,k)=>obj[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>draw})}
const hit=new Set()
for(let q of homes){
 const a=approach(q)
 assert(clearPath(a.x,a.z),JSON.stringify(q))
 assert.equal(entranceAt(homes,a),q)
 hit.add(styleOf(q))
 const room=interior(q,false,[{width:1254,height:1254},{width:1536,height:1024},{width:1254,height:1254}],true)
 const go=(d,f,n)=>{let area;for(let i=0;i<n;i++)area=room.tick(.05,{d,f},{})
 return area}
 assert.equal(go(0,0,42),'Pintu utama')
 assert.equal(go(0,1,44),'Ruang belakang')
 assert.equal(go(0,-1,44),'Pintu utama')
 go(0,1,18);go(1,0,80);assert(room.free(room.pos.x,room.pos.z))
 room.dispose()
}
assert.equal(hit.size,6)
console.log('33 entrances, six styles, rear passage, return, collision OK')
