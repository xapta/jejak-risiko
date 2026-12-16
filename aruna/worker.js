import {step,fresh,games,titles,costs,clamp,dist,purse,tradeFood,checkout,stock,goods} from './rules.js'
const origin='https://jejak-risiko-aruna.vercel.app'
export default {fetch(r,e){
if(r.headers.get('Upgrade')!=='websocket')return new Response('Aruna • ruang daring')
if(r.headers.get('Origin')!==origin)return new Response('Origin',{status:403})
return e.WORLD.get(e.WORLD.idFromName('plaza-v1')).fetch(r)
}}
const clean=(x,n)=>typeof x==='string'?x.replace(/[<>\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,n):''
const number=x=>Number.isFinite(x)?x:0
function outfit(v,profile){
let o={name:clean(v?.name,18)||'Ahmad'}
for(let [k,max] of Object.entries({hair:5,face:3,back:5,trail:3,badge:4})){
let i=clamp(Math.floor(number(v?.[k])),0,max)
if(costs[k]?.[i]&&!profile.owns.includes(k+i)||k==='badge'&&i&&!profile.badges.includes(i))i=0
o[k]=i}
for(let k of ['skin','shirt','pants','shoes'])o[k]=/^#[0-9a-f]{6}$/i.test(String(v?.[k]))?String(v[k]):'#448899'
return o}
function spawn(a,r){
fresh(a,a.play?r.g:0)
if(a.zone!==-1)return
const index=[...r.users].filter(b=>b.zone===-1&&b!==a&&b.play===a.play)
let slots=[0,1,-1,2,-2,3,-3,4,-4,5,-5,6]
a.slot=slots.find(i=>!index.some(b=>b.slot===i))??0
if(!a.play){a.x=a.slot*1.26;return}
let k=slots.indexOf(a.slot),gap=r.g===3?.76:1.04
a.x=[-.5,.5,-1.5,1.5][k%4]*gap
a.z=(Math.floor(k/4)-1)*gap
if(!index.length&&r.users.size===1)a.x=a.z=0
}
const send=(s,data)=>{try{s.send(JSON.stringify(data))}catch{}}
export class World{
constructor(ctx){this.db=ctx.storage;this.rooms=new Map();this.active=new Map()}
fetch(){
let [client,s]=Object.values(new WebSocketPair());s.accept()
let a={s,id:crypto.randomUUID().slice(0,10),time:Date.now(),count:0,last:Date.now()}
let timeout=setTimeout(()=>{if(!a.room)s.close(1008,'Masuk ulang')},10000)
s.addEventListener('message',e=>{
if(typeof e.data!=='string'||e.data.length>1600)return
let now=Date.now();if(now-a.time>1000){a.time=now;a.count=0}
if(++a.count>45)return
let m;try{m=JSON.parse(e.data)}catch{return}
if(!m||typeof m!=='object')return
if(!a.room){if(!a.busy&&m.type==='join'){a.busy=true;this.join(a,m).catch(()=>s.close(1011,'Coba lagi'))}return}
if(this.active.get(a.key)===a)this.message(a,m,now)})
const close=()=>{clearTimeout(timeout);this.leave(a)}
s.addEventListener('close',close);s.addEventListener('error',close)
return new Response(null,{status:101,webSocket:client})
}
async join(a,m){
if(!/^[a-f0-9]{64}$/.test(m.secret)||typeof m.secret!=='string')return a.s.close(1008,'Identitas tidak valid')
let digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m.secret))
a.key='p'+Array.from(new Uint8Array(digest)).join('-')
let db=await this.db.get(a.key)
if(a.s.readyState!==1)return
let old=this.active.get(a.key)
if(old){db=old.profile;this.leave(old);old.s.close(4001,'Terhubung di tab lain')}
let name=clean(m.room,16).toUpperCase().replace(/[^A-Z0-9-]/g,'')||'ARUNA'
let past=await this.db.get('top:'+name)||[]
if(this.active.has(a.key))return a.s.close(4001,'Pilih profil tamu')
if(a.s.readyState!==1)return
let room=this.rooms.get(name)
if(!room){room={name,users:new Set(),g:0,until:0,past};this.rooms.set(name,room)}
if(room.users.size>=12)return a.s.close(4002,'Ruang penuh')
this.active.set(a.key,a);a.profile=db||{high:0,wins:0,coins:0,badges:[],owns:[]}
a.profile.food??=purse();stock(a.profile.food);a.ride=-1
a.o=outfit(m.o,a.profile);a.room=room;a.zone=-1;a.play=room.g>0&&Date.now()<room.start;spawn(a,room)
room.users.add(a)
send(a.s,{type:'hello',id:a.id,room:name,profile:a.profile})
this.roster(room);this.note(room,a.o.name+' bergabung')
if(!this.timer){this.last=Date.now();this.timer=setInterval(()=>this.tick(),66)}
}
leave(a){
if(!a.room)return
let r=a.room;a.room=null;r.users.delete(a);this.active.delete(a.key)
if(!r.users.size)this.rooms.delete(r.name)
else{this.roster(r);this.note(r,a.o.name+' keluar')}
if(!this.active.size){clearInterval(this.timer);this.timer=null}}
cast(r,m){for(let a of r.users)send(a.s,m)}
note(r,text){this.cast(r,{type:'note',text})}
roster(r){this.cast(r,{type:'roster',past:r.past.map(({key,...entry})=>entry),list:[...r.users].map(a=>({id:a.id,o:a.o,high:a.profile.high,wins:a.profile.wins}))})}
save(a){this.db.put(a.key,a.profile);send(a.s,{type:'profile',profile:a.profile})}
message(a,m,now){
let r=a.room;a.last=now
if(m.type==='outfit'&&now-(a.styleTime||0)>500){a.styleTime=now;a.o=outfit(m.o,a.profile);this.roster(r)}
if(m.type==='food'){
 const ok=m.cart!==undefined?checkout(a.profile.food,m,a.zone,a.x,a.z,a.scene===1):(!m.eat||!(a.eatUntil>now)&&a.ride<0)&&tradeFood(a.profile.food,m,a.zone,a.x,a.z)
 if(ok){if(m.eat){a.eating=goods[m.n-20]?.[2]??m.n;a.eatUntil=now+4500}this.save(a)}
 send(a.s,{type:'receipt',ok,rev:m.rev,n:m.n,food:a.profile.food})
}
if(m.type==='buy'&&['trail','back'].includes(m.k)&&Number.isInteger(m.i)){
let price=costs[m.k][m.i],key=m.k+m.i
if(price>0&&a.profile.coins>=price&&!a.profile.owns.includes(key)){a.profile.coins-=price;a.profile.owns.push(key);this.save(a)}}
if(m.type==='chat'&&now-(a.chat||0)>720){
let text=clean(m.text,140);if(!text)return
a.chat=now
for(let b of r.users)if(!m.to||b.id===m.to||b===a)send(b.s,{type:'chat',id:a.id,text,to:clean(m.to,10),name:a.o.name})}
if(m.type==='emote'&&['wave','dance','cheer','sit'].includes(m.e)&&now-(a.wave||0)>700){
a.wave=now;this.cast(r,{type:'emote',id:a.id,e:m.e,to:clean(m.to,10)})}
if(m.type==='zone'&&Number.isInteger(m.z)&&m.z>=-2&&m.z<10&&m.z!==a.zone){
a.zone=m.z;a.scene=0;a.port=0;a.ride=-1;a.depart=0;a.seat=-1;a.eatUntil=0;a.play=m.z===-1&&r.g>0&&now<r.start;spawn(a,r)}
if(m.type==='start'&&!r.g&&a.zone===-1&&Number.isInteger(m.g)&&m.g>=1&&m.g<=4){
r.g=m.g;r.start=now+6000;r.duration=[0,90,75,50,60][m.g];r.taken={};r.seq=Array.from({length:6},()=>1+Math.floor(Math.random()*4));r.next=10
for(let b of r.users){b.play=false;b.score=0}
for(let b of r.users)if(b.zone===-1){b.play=true;spawn(b,r)}
this.note(r,games[r.g]+' dimulai dalam 6 detik. Masuk plaza untuk ikut.')}
if(m.type==='input'){
a.r=number(m.r)%6.284
if(a.zone!==-1){
const oldRide=a.ride
a.ride=Number.isInteger(m.ride)&&m.ride>=0&&(m.ride<({0:10,4:15,9:19}[a.zone]||0)||a.zone>0&&m.ride>=20&&m.ride<30)?m.ride:-1
if(a.ride!==oldRide){
 const flight=a.ride>=20||a.zone===0&&a.ride>=0
 const other=flight&&[...r.users].find(q=>q!==a&&q.zone===a.zone&&q.ride===a.ride&&q.depart>now)
 a.depart=flight?(other?.depart||now+30000):0
}
const seat=a.zone>=0&&a.ride<0&&Number.isInteger(m.seat)&&m.seat>=0&&m.seat<128?m.seat:-1
a.seat=seat
if(seat>=0&&[...r.users].some(q=>q!==a&&q.zone===a.zone&&q.seat===seat)){a.seat=-1;send(a.s,{type:'busy',seat})}
a.port=a.zone===5&&Number.isInteger(m.port)&&m.port>0&&m.port<=5?m.port:0
a.scene=a.ride<0&&!a.port&&a.zone>=0?(m.scene===1?1:m.scene===2&&a.zone===7?2:0):0
a.x=clamp(number(m.x),-59,a.port?120:59);a.z=clamp(number(m.z),a.port?-62:-59,a.port?62:59);a.y=clamp(number(m.y),0,a.scene===2?27:a.port?3:2);a.m=clamp(number(m.m),0,2)
}else{
let x=number(m.dx),z=number(m.dz),len=Math.max(1,Math.hypot(x,z))
a.dx=x/len;a.dz=z/len;a.run=!!m.run;if(m.j)a.j=true
}}
}
finish(r,players){
let g=r.g
let scored=players.filter(a=>a.score>0).sort((a,b)=>b.score-a.score||(a.end||999)-(b.end||999))
let winner=scored[0]
for(let a of scored){
let p=a.profile,win=players.length>1&&a.score===winner.score&&(a.end||0)===(winner.end||0)
let complete=g===1||g===3?a.end>0:g===2?a.step>=3:a.step>=10
let gain=(complete?10:0)+(win?10:0)
p.high=Math.max(p.high,a.score);p.coins+=gain
if(win)p.wins++
let prev=r.past.find(v=>v.key===a.key)
if(!prev||prev.high<a.score){
r.past=r.past.filter(v=>v!==prev)
r.past.push({key:a.key,o:a.o,high:a.score})
r.past.sort((u,v)=>v.high-u.high);r.past.length=Math.min(10,r.past.length)
}
if(complete&&!p.badges.includes(g))p.badges.push(g)
this.save(a)
send(a.s,{type:'note',text:'Skor '+a.score+' · +'+gain+' koin'+(complete?' · '+titles[g]:'')})}
if(scored.length)this.db.put('top:'+r.name,r.past)
this.note(r,winner?games[g]+' · Teratas '+winner.o.name+' · '+winner.score+' poin':'Ronde selesai tanpa skor')
r.champ=winner?.id;r.until=Date.now()+30000
for(let a of players){let score=a.score;a.play=false;spawn(a,r);a.score=score}
r.g=0;this.roster(r)}
tick(){
let now=Date.now(),delta=Math.min(.15,(now-this.last)/1000);this.last=now
for(let r of this.rooms.values()){
let t=(now-r.start)/1000||0
for(let a of r.users){
if(now-a.last>45000){this.leave(a);a.s.close(1000,'Tidak aktif');continue}
if(a.zone!==-1)continue
if(now-a.last>450)a.dx=a.dz=0
for(let i=0;i<3;i++)step(a,a.play?r.g:0,a.play?t-delta*(2-i)/3:now/1000,delta/3,r)}
if(!r.users.size)continue
let players=[...r.users].filter(a=>a.play)
if(r.g&&t>=0){
if(t>=r.next){r.next+=10;let lead=players.sort((a,b)=>b.score-a.score)[0];if(lead)this.note(r,lead.o.name+' memimpin · '+lead.score+' poin')}
if(t>=r.duration||players.every(a=>a.end))this.finish(r,players)}
let round={g:r.g,t:+t.toFixed(2),duration:r.duration,taken:r.g===2?r.taken:null,lit:r.g===3&&t>=0&&t<4.8&&t%.8<.68?r.seq[Math.floor(t/.8)]:0,champ:r.until>now?r.champ:null}
let rows=[...r.users].map(a=>[a.id,a.zone,+a.x.toFixed(2),+a.y.toFixed(2),+a.z.toFixed(2),+a.r.toFixed(2),a.m,a.score,a.falls,Math.floor(a.step),a.play,a.end,!!a.vy,a.lock>t?a.drop:0,a.ride,a.seat??-1,a.eatUntil>now?a.eating:-1,a.depart||0,a.port||0,a.scene||0])
this.cast(r,{type:'state',round,rows,now})}}
}
