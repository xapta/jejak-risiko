// Semua pertandingan memakai jam otoritas. Klien tidak mengirim skor atau waktu.
const randomInt=n=>Math.floor(Math.random()*n)
export const rhythms={gasing:['Sentak','Jaga putaran'],yoyo:['Ulur','Tarik'],engklek:['Satu kaki','Dua kaki'],tali:['Lompat'],karung:['Lompat'],pinang:['Pegang','Panjat'],bakiak:['Kiri','Kanan'],batok:['Kiri','Kanan'],takraw:['Kaki','Kepala'],bekel:['Ambil','Tangkap'],karet:['Lompat']}
export const tactics={suit:['Batu','Kertas','Gunting'],bantal:['Pukul','Tangkis','Tipu'],dorong:['Dorong','Tahan','Geser'],benteng:['Serbu','Jaga','Kecoh']}
export function beat(s){
 if(s.key==='engklek')return [0,0,1,0,1,0,1,0][s.round%8]
 if(s.key==='takraw')return s.cue
 if(s.key==='gasing')return s.round%4?1:0
 return s.round%rhythms[s.key].length
}
export function sight(s,now){
 const t=(now-s.at)/1000
 return [Math.sin(t*2.4),Math.sin(t*3.4-1)]
}
export function movesN(board,i){
 let walk=[],jump=[]
 board.forEach((p,a)=>{
  if(p!==i)return
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){
   if(!x&&!y||x&&y&&a%2)continue
   const on=k=>a%5+x*k>=0&&a%5+x*k<5&&Math.floor(a/5)+y*k>=0&&Math.floor(a/5)+y*k<5
   const b=a+x+5*y,c=2*b-a
   if(on(1)&&board[b]===-1)walk.push([a,b,-1])
   if(on(2)&&board[b]===1-i&&board[c]===-1)jump.push([a,c,b])
  }
 })
 return jump.length?jump:walk
}
function endN(s){s.winner=s.score[0]===s.score[1]?-1:s.score[0]>s.score[1]?0:1}
function moveN(s,[a,b,c],now){
 s.board[a]=-1;s.board[b]=s.turn
 if(c>=0){s.board[c]=-1;s.score[s.turn]++}
 s.turn=1-s.turn;s.rev++;s.until=now+18000;s.last=b
 if(!movesN(s.board,s.turn).length)s.winner=1-s.turn
 else if(s.rev>=80)endN(s)
}
function beginN(s,at){
 const {key:k,family:f,round:r}=s
 s.at=at;s.cue=randomInt(2);s.hold=0;s.pick=[null,null];s.gain=[0,0];s.recall=false
 s.target=[Math.random()*1.4-.7,Math.random()*1.4-.7]
 s.path=Array.from({length:k==='bisik'?3+Math.floor(r/2):4+r},()=>randomInt(k==='bisik'?4:3))
 s.ready=at+(f==='memory'?s.path.length*670:0)
 s.duration=f==='beat'?Math.max(980,(k==='bekel'?1500:k==='tali'?1410:1760)-r*(k==='karet'?76:41)):f==='aim'?7000:f==='memory'?s.ready-at+6500:5400
 s.until=at+s.duration
}
function settleN(s,now){
 if(s.family==='duel'){
  const [a,b]=s.pick,k=s.key
  let w
  if(a==null||b==null)w=a===b?-1:a===null?1:0
  else if(k==='suit'&&!s.round){
   s.third=randomInt(2);w=a===b?-1:a!==s.third?0:1
  }else if(tactics[k])w=a===b?-1:(a-b+3)%3===1?0:1
  else w=a===b?1-s.round%2:s.round%2
  if(w>=0)s.gain[w]=1
 }
 s.score[0]+=s.gain[0];s.score[1]+=s.gain[1];s.hold=now+(s.family==='beat'?250:1300)
}
export function viewN(s,i){
 if(!s.family||s.hold)return s
 const view={...s}
 if(['duel','memory'].includes(s.family)){
  view.pick=s.pick.map((v,j)=>j===i?v:null);view.gain=[0,0]
  if(s.recall)view.path=s.path.map(()=>-1)
 }
 return view
}
export function engineN({key:k,family:f}){
 return {
 init(now,first=0){
  const s={key:k,family:f,score:[0,0],rev:0,winner:null,round:0,turn:first,at:now+1500,until:now+19500}
  if(f==='dam')s.board=Array.from({length:25},(_,i)=>i===12?-1:i<12?1:0)
  else if(f==='balance'){
   s.t=s.at;s.until=s.at+24000
   s.units=[0,1].map(()=>({x:0,v:0,last:0,stun:0,falls:0,progress:0}))
  }else{
   s.total=f==='beat'?12:f==='aim'||f==='memory'?5:k==='suit'?7:8
   beginN(s,s.at)
  }
  return s
 },
 input(s,i,m,now){
  if(s.winner!==null||now<s.at||now>=s.until||s.hold||s.round!==m.round)return false
  const n=m.n
  if(!Number.isInteger(n)||n<0)return false
  if(f==='dam'){
   if(s.turn!==i||s.rev!==m.rev)return false
   const mv=movesN(s.board,i).find(([a,b])=>a===n&&b===m.to)
   if(!mv)return false
   moveN(s,mv,now);return true
  }
  if(f==='balance'){
   const p=s.units[i]
   if(n>1||now-p.last<130||p.stun>now)return false
   p.v+=(n?1:-1)*(k==='egrang'?.62:.87);p.last=now
  }else if(f==='beat'){
   if(s.pick[i]!=null||n>=rhythms[k].length)return false
   const err=Math.abs((now-s.at)/s.duration-.64)
   s.pick[i]=n
   s.gain[i]=n===beat(s)?Math.max(0,Math.round(10-err*(k==='karet'?31+s.round:34))):0
  }else if(f==='aim'){
   if(n!==0||s.pick[i]?.length===2)return false
   const aim=sight(s,now),a=s.pick[i]??=[]
   a.push(aim[a.length])
   if(a.length===2)s.gain[i]=Math.max(0,Math.round(25-22*Math.hypot(a[0]-s.target[0],a[1]-s.target[1])))
  }else if(f==='memory'){
   if(now<s.ready||n>=(k==='bisik'?4:3))return false
   const a=s.pick[i]??=[]
   if(a.length>=s.path.length)return false
   if(n===s.path[a.length])s.gain[i]++
   a.push(n)
  }else{
   if(s.pick[i]!=null||n>=(k==='suit'&&!s.round?2:3))return false
   s.pick[i]=n
   if(s.pick.every(v=>v!=null))settleN(s,now)
  }
  s.rev++;return true
 },
 update(s,now){
  if(s.winner!==null||now<s.at)return false
  if(f==='dam'){
   if(now<s.until)return false
   moveN(s,movesN(s.board,s.turn)[0],now);return true
  }
  if(f==='balance'){
   while(s.t<Math.min(now,s.until)){
    const next=Math.min(s.t+40,now,s.until),dt=(next-s.t)/1000
    s.t=next
    const wind=Math.sin((s.t-s.at)*.0033)*1.35+Math.cos((s.t-s.at)*.005)*.75
    s.units.forEach((p,i)=>{
     if(p.stun>s.t)return
     p.v+=(wind+p.x*(k==='bambu'?2.5:1.75)-p.v*1.7)*dt
     p.x+=p.v*dt
     if(Math.abs(p.x)>1){p.falls++;p.x=p.v=0;p.stun=s.t+1250}
     else p.progress+=dt*(1-Math.abs(p.x))
     s.score[i]=Math.floor(p.progress*10)
    })
   }
   if(now>=s.until)endN(s)
  }else if(s.hold){
   if(now<s.hold)return false
   if(s.round+1>=s.total)endN(s)
   else{s.round++;beginN(s,now)}
  }else if(now>=s.until)settleN(s,now)
  else if(f==='memory'&&now>=s.ready&&!s.recall)s.recall=true
  else return false
  s.rev++;return true
 },
 bot(s,i,now){
  const m={round:s.round,rev:s.rev}
  if(f==='dam'){
   if(s.turn!==i)return
   const moves=movesN(s.board,i),[n,to]=moves[randomInt(moves.length)]
   return {...m,n,to}
  }
  if(f==='balance'){
   const p=s.units[i],d=p.x+.45*p.v
   if(Math.abs(d)<.165)return
   return {...m,n:d>0?0:1}
  }
  if(f==='beat'){
   if(s.pick[i]!=null||now<s.at+s.duration*(.49+.024*(s.round*7%12)))return
   return {...m,n:beat(s)}
  }
  if(f==='aim'){
   const j=s.pick[i]?.length||0
   if(j>1||Math.abs(sight(s,now)[j]-s.target[j])>.18+randomInt(8)*.025&&now<s.until-650)return
   return {...m,n:0}
  }
  if(f==='memory'){
   const j=s.pick[i]?.length||0
   if(now<s.ready||j>=s.path.length)return
   return {...m,n:Math.random()<.7?s.path[j]:randomInt(3)}
  }
  if(s.pick[i]!=null||now<s.at+790)return
  return {...m,n:randomInt(k==='suit'&&!s.round?2:3)}
 }
 }
}
