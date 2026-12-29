import {World} from './worker.js'
import {advance} from './src/core/Bekal.js'
import {cartSpot,stock} from './rules.js'
import assert from 'node:assert/strict'
const db=new Map()
const world=new World({storage:{get:key=>db.get(key),put:(key,v)=>typeof key==='string'?db.set(key,v):Object.entries(key).forEach(([k,p])=>db.set(k,p))}})
async function join(id){
 const a={id,s:{readyState:1,send(){},close(){}}}
 await world.join(a,{secret:id.repeat(64),room:'Bekal',o:{name:'Test'}})
 clearInterval(world.timer);world.timer=null
 return a
}
const a=await join('1'),b=await join('2')
let t=Date.now()
const msg=(p,type,m)=>world.message(p,{type,...m},t+=1000)
const [x,z]=cartSpot(0)
for(const p of [a,b]){msg(p,'zone',{z:3});msg(p,'input',{x,z})}
const w=a.profile.food,u=b.profile.food
const sell={op:'open',n:0,rev:0}
msg(a,'food',sell)
const sale={...sell,op:'serve',id:a.customer.id,qty:a.customer.qty}
msg(a,'food',sale);assert.equal(w.cash,150)
msg(a,'food',sale);msg(a,'food',sale)
assert.equal(w.cash,153+sale.qty)
msg(a,'food',{n:0,qty:1,rev:w.rev})
const gift={op:'gift',to:b.id,n:0,rev:w.rev}
msg(b,'input',{x:0,z:0});msg(a,'food',gift);assert.equal(u.bag[0],0)
msg(b,'input',{x,z});msg(a,'food',gift);msg(a,'food',gift)
assert.equal(u.bag[0],1);assert.equal(w.bag[0],0)
stock(w).items[11]=1
msg(a,'food',{...gift,n:31,rev:w.rev});assert.equal(stock(u).items[11],1);assert.equal(stock(w).items[11],0)
msg(b,'food',{n:31,qty:0,eat:true,rev:u.rev});assert.equal(stock(u).items[11],0)
const s={energy:100,food:100,water:100,idle:0}
advance(s,80,2,false);assert(s.energy<25&&s.water<s.food&&s.food<100)
advance(s,3,0,false);assert(s.energy>16)
advance(s,15,0,true);assert.equal(s.energy,100)
