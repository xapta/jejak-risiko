import assert from 'node:assert/strict'
import {World} from './worker.js'
import {step,fresh,safe,relics} from './rules.js'
const db=new Map(),world=new World({storage:{get:k=>db.get(k),put:(k,v)=>db.set(k,v)}})
const join=async n=>{
let messages=[],a={s:{readyState:1,send:s=>messages.push(JSON.parse(s)),close(){}},id:'test'+n,messages,last:Date.now()}
await world.join(a,{secret:String(n).repeat(64),room:'Test',o:{name:'Ahmad'+n,trail:2}});clearInterval(world.timer);world.timer=null
return a}
let a=await join(1),b=await join(2),c=await join(3)
assert.equal(a.o.trail,0);assert.equal(a.room.users.size,3)
let send=(p,type,m={})=>world.message(p,{type,...m},Date.now())
send(a,'chat',{to:b.id,text:'Halo'});assert(b.messages.some(m=>m.text==='Halo'));assert(!c.messages.some(m=>m.text==='Halo'))
send(b,'emote',{e:'wave'});assert(a.messages.some(m=>m.e==='wave'))
send(a,'start',{g:2});let r=a.room;r.start=Date.now()-1000
send(a,'input',{x:59,z:59,dx:1e7,dz:0,score:888888,step:99,run:true})
world.last=Date.now()-100;world.tick();assert(a.x<1&&a.score===0&&a.step===0)
for(let i=0;i<3;i++){a.x=b.x=relics[i][0];a.z=b.z=relics[i][1];a.dx=0;world.tick()}
assert.equal(a.step,3);assert.equal(b.step,0)
r.start=Date.now()-76000;world.tick();assert.equal(a.profile.wins,1);assert.equal(a.profile.coins,20);send(a,'buy',{k:'trail',i:2});assert.equal(a.profile.coins,10)
world.leave(a);a=await join(1);assert.equal(a.profile.wins,1);assert(a.profile.owns.includes('trail2'))
for(let g of [1,3,4]){
send(a,'start',{g});let t=6
if(g===1){
a.z=-41;step(a,g,t,.02,r);assert(!a.end)
for(let j=1;j<=10;j++){a.z=-j*4.1;a.x=(j===2||j===7)?1.9*Math.sin(t*1.6):j===6?1.2:0;a.vy=0;a.y=0;step(a,g,t,.02,r)}
assert(a.end>0)}
if(g===3){for(let n of r.seq){a.x=a.z=0;step(a,g,t,.02,r);[a.x,a.z]=[[],[-3,0],[0,-3],[3,0],[0,3]][n];step(a,g,t,.02,r)}
assert(a.end)}
if(g===4){a.dx=.01; a.dz=.1;for(let k=0;k<610;k++){[a.x,a.z]=safe(k*.02);step(a,g,k*.02,.02,r)}assert(a.score>=36);let old=a.score;a.x=8;a.z=8;step(a,g,13,.02,r);assert.equal(a.score,old)}
world.finish(r,[a,b]);assert(a.profile.badges.includes(g))}
console.log('OK · 3 sockets simulated · 4 rounds · anti-teleport · single pickup · whispers · reload · coins')
