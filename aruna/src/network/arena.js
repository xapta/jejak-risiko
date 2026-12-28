import {engineN,viewN} from '../games/nusantara/rules.js'
import {posts,findPost} from '../core/catalog.js'
import {congklak} from '../games/congklak/rules.js'
import {tambang} from '../games/tambang/rules.js'
const engines={congklak,tambang}
for(const post of posts)engines[post.key]??=engineN(post)
function notify(p,packet){try{p.s.send(JSON.stringify({type:'arena',...packet}))}catch{}}
function eligible(p,post,now){
 return post&&p.zone===post.zone&&!p.play&&!p.park&&!p.pair&&!p.port&&!p.scene&&p.ride<0&&!(p.seat>=0)&&!(p.eatUntil>now)&&
  Math.abs(p.y)<.25&&Math.hypot(p.x-post.x,p.z-post.z)<=4.3
}
function snapshot(a,now){
 a.sent=now
 a.players.forEach((p,seat)=>notify(p,{op:'state',key:a.post.key,id:a.id,seat,now,state:viewN(a.state,seat),
  players:a.players.map(b=>({id:b.id,o:b.o}))}))
}
function clearArena(a){
 for(const p of a.players)p.arena=null
 a.room.arenas.delete(a.post.key)
}
export function leaveArena(p,reason='Pemain meninggalkan arena.'){
 const a=p.arena
 if(!a)return
 for(const b of a.players)notify(b,{op:'closed',id:a.id,text:reason})
 clearArena(a)
}
function advanceArena(a,now){
 if(!a.state)return
 const changed=engines[a.post.key].update(a.state,now)
 if(a.state.winner!==null){snapshot(a,now);clearArena(a);return}
 if(changed&&(!['balance','force'].includes(a.post.family)||now-a.sent>=95))snapshot(a,now)
}
export function arenaMessage(p,m,now){
 const room=p.room,post=findPost(p.zone,m.key)
 if(m.op==='join'){
  if(p.arena)return
  const fail=text=>notify(p,{op:'closed',text})
  if(!eligible(p,post,now)||m.key!==post.key)return fail('Berdirilah dekat pos dan akhiri aktivitas lain.')
  room.arenas??=new Map()
  let a=room.arenas.get(post.key)
  if(a?.state)return fail('Pos sedang dipakai dua pemain. Coba lagi setelah pertandingan.')
  if(!a){
   a={id:crypto.randomUUID(),players:[],room,post,until:now+45000,state:null}
   room.arenas.set(post.key,a)
  }
  p.arena=a;a.players.push(p);p.arenaSeq=0
  if(a.players.length===1)return notify(p,{op:'wait',id:a.id,until:a.until,now})
  a.state=engines[post.key].init(now,crypto.getRandomValues(new Uint8Array(1))[0]%2)
  snapshot(a,now);return
 }
 const a=p.arena
 if(!a||m.id!==a.id)return
 if(m.op==='leave')return leaveArena(p)
 if(m.op!=='input'||!a.state||!Number.isSafeInteger(m.seq)||m.seq<=p.arenaSeq)return
 p.arenaSeq=m.seq
 if(!a.players.every(b=>eligible(b,a.post,now)))return leaveArena(p,'Di luar pos permainan.')
 advanceArena(a,now)
 if(!p.arena)return
 if(engines[a.post.key].input(a.state,a.players.indexOf(p),m,now)){
  snapshot(a,now)
  if(a.state.winner!==null)clearArena(a)
 }
}
export function arenaTick(p,now){
 const a=p.arena
 if(!a||p!==a.players[0])return
 if(!a.players.every(b=>eligible(b,a.post,now)&&now-b.last<15000))return leaveArena(p,'Pemain tidak aktif atau menjauh dari pos.')
 if(!a.state&&now>=a.until)return leaveArena(p,'Belum ada lawan. Coba mode NPC atau ajak teman lagi.')
 advanceArena(a,now)
}
