import assert from 'node:assert/strict'
import {harbor,voyage} from './harbor.js'
const ui={hidden:true,classList:{add(){},remove(){}},firstElementChild:{style:{}},animate(){}}
globalThis.document={getElementById:()=>ui,body:ui}
const h=harbor(),p={set(x,y,z){Object.assign(this,{x,y,z})}}
let t=0
function step(e=false,f=0,d=0,zoom=0){
 t+=.05;h.tick(t,.05,p,{e,f,d,zoom},()=>{})
}
h.start(0)
for(let j=0;j<1280;j++){
 step();let s=voyage(t)
 assert(Math.abs(Math.hypot(s.x-p.x,s.z-p.z)-6)<.001)
}
assert(voyage(64).moored);h.start(1)
for(let j=0;j<140&&h.phase!=='Bite';j++)step()
assert.equal(h.phase,'Bite');step(true)
for(let j=0;j<500&&h.phase==='Reeling';j++)step(parseFloat(ui.firstElementChild.style.left)<52)
assert.equal(h.phase,'Caught');assert.equal(h.fish.length,1)
let price=h.value();assert(price>0);assert.equal(h.sell(),price);assert.equal(h.sell(),0)
h.start(1);for(let j=0;j<200;j++)step();assert.equal(h.phase,'Lost')
for(let m of [2,3]){h.start(m);step();let x=p.x;for(let j=0;j<80;j++)step(false,1,.3);assert(Math.abs(p.x-x)>1)}
h.start(4);for(let j=0;j<200;j++)step(false,0,1,1);assert.equal(h.camera(p).fov,8);h.stop();assert.equal(h.mode,0)
console.log('OK · cruise loop · fishing success and miss · sale · both craft · zoom')
