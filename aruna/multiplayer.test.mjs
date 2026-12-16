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

import {cartSpot,prices} from './rules.js'
for(let [z,count] of [[0,10],[4,15],[9,19]]){
 for(let actor of [a,b])send(actor,'zone',{z})
 for(let ride=0;ride<count;ride++){
  for(let actor of [a,b])send(actor,'input',{ride})
  world.tick()
  let rows=c.messages.filter(m=>m.type==='state').at(-1).rows
  assert.equal(rows.filter(row=>row[1]===z&&row[14]===ride).length,2)}
 send(a,'input',{ride:count});assert.equal(a.ride,-1)}
send(a,'zone',{z:3})
const balance=a.profile.coins
let w=a.profile.food
for(let n=0;n<20;n++){
 const [x,z]=cartSpot(n)
 send(a,'input',{x:0,z:0})
 send(a,'food',{n,qty:1,rev:w.rev});assert.equal(w.bag[n],0)
 send(a,'input',{x,z})
 let rev=w.rev
 send(a,'food',{n,qty:1,rev,price:0});send(a,'food',{n,qty:1,rev})
 assert.equal(w.bag[n],1)
 assert.equal(w.cash,150-prices.slice(0,n+1).reduce((s,v)=>s+v,0))}
assert.equal(b.profile.food.cash,150)
world.leave(a);a=await join(1);send(a,'zone',{z:3});w=a.profile.food
for(let n=0;n<20;n++){
 const [x,z]=cartSpot(n)
 send(a,'input',{x,z})
 for(let qty of [-1,-1,-999])send(a,'food',{n,qty,rev:w.rev})
 assert.equal(w.bag[n],1)
 a.eatUntil=0
 const rev=w.rev
 send(a,'food',{n,qty:0,eat:true,rev})
 send(a,'food',{n,qty:0,eat:true,rev})
 assert.equal(w.rev,rev+1)
 assert.equal(w.bag[n],0)}
assert.equal(w.cash,150-prices.reduce((s,v)=>s+v,0));assert.equal(a.profile.coins,balance)
for(let z=1;z<10;z++){
 for(let actor of [a,b])send(actor,'zone',{z})
 for(let ride=20;ride<30;ride++){send(a,'input',{ride});assert.equal(a.ride,ride)}
 send(a,'input',{seat:0});send(b,'input',{seat:0});assert.equal(b.seat,-1)
 send(a,'input',{});send(b,'input',{seat:0});assert.equal(b.seat,0)}

console.log('OK · 44 shared vehicle IDs · 20 purchases and meals without resale · independent wallets · replay protection')

import {riders,openDeck} from './figures.js'
import {venue,flyover} from './venues.js'
const group=Array.from({length:12},(_,i)=>({self:i===3,o:{...a.o,name:'Rider '+i}}))
for(const z of [0,4,9]){
 const map=venue(z)
 flyover(map.flights,4.55)
 for(const b of [...map.flights,...map.fleet,...map.rail.flatMap(line=>line.cars)]){
  for(const view of [1,2,3,4]){
   const shot=riders(b,group,4.55,view,.55)
   assert.equal(new Set(shot.labels.map(q=>q.slice(0,3).join())).size,12)
   if(openDeck(b)||view===1||view===4){
    assert(shot.boxes.length>12*14&&shot.boxes.length<1600)
    assert(shot.boxes.every(q=>q.slice(0,6).every(Number.isFinite)))
    assert(Object.values(shot.camera).every(Number.isFinite))
   }
  }
 }
}
console.log('OK · all vehicles · 12 distinct seats · cabin and deck cameras')

import {overTown} from './venues.js'
for(let z=0;z<10;z++){
 const town=venue(z)
 assert.equal(town.skyFleet.length,10)
 for(const actor of [a,b])send(actor,'zone',{z})
 for(const [i,air] of town.skyFleet.entries()){
  const ride=z===0?i:20+i
  send(a,'input',{ride})
  world.message(b,{type:'input',ride},Date.now()+1500)
  assert(a.depart>0&&b.depart===a.depart)
  air.occupied=true
  overTown(town,2)
  const x=air.x
  overTown(town,3)
  assert(!air.hidden&&Number.isFinite(air.y)&&x!==air.x)
 }
}
console.log('OK · synchronized departures across ten chapter maps')

import {goods,stock,purse,checkout,tradeFood} from './rules.js'
for(let i=0;i<10;i++){
 const map=venue(i),w=purse(),pos=map.kkmp
 const cart=goods.map(()=>1),sale={cart,qty:1,n:-1,rev:0}
 assert(!checkout(w,sale,i,0,0,true))
 assert(!checkout(w,sale,i,pos.x,pos.z,false))
 for(let bad of [-1,1.5,11,'1',null]){
  assert(!checkout(w,{...sale,cart:cart.map((q,j)=>j?1:bad)},i,pos.x,pos.z,true))}
 assert(!checkout(w,{...sale,cart:cart.map(()=>9)},i,pos.x,pos.z,true))
 assert(checkout(w,sale,i,pos.x,pos.z,true))
 assert(!checkout(w,sale,i,pos.x,pos.z,true))
 assert.equal(stock(w).balance,200-goods.reduce((sum,row)=>sum+row[1],0))
 assert(!tradeFood(w,{eat:true,qty:0,n:20,rev:1},i,0,0))
 assert(tradeFood(w,{eat:true,qty:0,n:31,rev:1},i,0,0))
 assert.equal(w.kkmp.items[11],0)
}
for(const player of [a,b]){
 send(player,'zone',{z:7})
 send(player,'input',{scene:2,x:-13.5,z:-36,y:24.65})
 assert.equal(player.y,24.65)
 send(player,'input',{scene:1,x:12,z:-14})
 const pay={cart:goods.map((_,j)=>j===9?2:0),n:-1,qty:1,rev:player.profile.food.rev}
 send(player,'food',pay);send(player,'food',pay)
 assert.equal(player.profile.food.kkmp.balance,186)
 assert.equal(player.profile.food.kkmp.items[9],2)
}
world.leave(b);b=await join(2)
assert.equal(b.profile.food.kkmp.balance,186)
console.log('OK · all 10 stores · 12 products · two customers · restore · duplicate/rejection · flying fox altitude')
