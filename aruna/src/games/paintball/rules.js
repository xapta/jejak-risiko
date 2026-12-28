// Simulasi bersama. Hanya arah dan tombol yang diterima dari klien.
export const covers=[[-4,0,1.6,4],[4,0,1.6,4],[-5,-5,4,1.6],[5,5,4,1.6],[-1,4,3.5,1.6],[1,-4,3.5,1.6],[-7,3,1.5,2.9],[7,-3,1.5,2.9]]
const wall=(x,z,r)=>Math.abs(x)>9-r||Math.abs(z)>8-r||covers.some(([a,b,w,h])=>Math.abs(x-a)<w/2+r&&Math.abs(z-b)<h/2+r)
const paintHeight=p=>p.pose===2?.44:p.pose===1?.94:1.25
function spawnPaint(i,t){
 return {x:i?7:-7,z:0,pose:0,hp:3,ammo:9,reload:0,shield:t+1500,next:0,boost:0,dash:0,dx:0,dz:0,until:0,fire:false,angle:i?-1.57:1.57}
}
function splash(s,x,z,i,hit){
 s.marks.push({id:++s.serial,x,z,i,hit,t:s.t})
 if(s.marks.length>32)s.marks.shift()
}
function simulate(s,dt){
 const t=s.t
 s.p.forEach((p,i)=>{
  const q=s.p[1-i],speed=dt*(p.pose===2?1.55:p.pose===1?3:p.dash>t+2850?14:5.4)
  if(t>p.until){p.fire=false;p.dx=p.dz=0}
  const x=p.x+speed*p.dx,z=p.z+speed*p.dz
  if(!wall(x,p.z,.38)&&Math.hypot(x-q.x,p.z-q.z)>.84)p.x=x
  if(!wall(p.x,z,.38)&&Math.hypot(p.x-q.x,z-q.z)>.84)p.z=z
  if(p.reload&&t>=p.reload){p.ammo=9;p.reload=0}
  if(t>=s.power&&Math.hypot(p.x,p.z)<1.1){
   p.boost=t+5500;p.ammo=9;p.reload=0;s.power=t+14000
  }
  p.angle=p.manual??Math.atan2(q.x-p.x,q.z-p.z)
  if(p.fire&&t>=p.next&&!p.reload){
   p.shield=0;p.next=t+310
   const y=paintHeight(p),vy=(paintHeight(q)-y)*22/Math.max(.84,Math.hypot(q.x-p.x,q.z-p.z))
   for(const a of (p.boost>t?[-.17,0,.17]:[0]))
    s.balls.push({id:++s.serial,x:p.x,z:p.z,y,vy,i,vx:Math.sin(p.angle)*22,vz:Math.cos(p.angle)*22})
   if(!--p.ammo)p.reload=t+1450
  }
 })
 s.balls=s.balls.filter(b=>{
  b.x+=dt*b.vx;b.z+=dt*b.vz;b.y+=dt*b.vy
  const {x,z,i}=b,q=s.p[1-i]
  if(b.y<.07||wall(x,z,.09)){splash(s,x,z,i,false);return false}
  if(b.y>(q.pose===2?.8:q.pose===1?1.48:2.1)||Math.hypot(x-q.x,z-q.z)>.58)return true
  if(t>=q.shield&&s.winner===null){
   splash(s,x,z,i,true);q.shield=t+205
   if(--q.hp===0){
    if(++s.score[i]===5)s.winner=i
    else s.p[1-i]=spawnPaint(1-i,t)
   }
  }
  return false
 })
}
export const paintball={
 init(now){
  const at=now+3000
  return {at,t:at,end:at+90000,rev:0,serial:0,power:at+4000,balls:[],marks:[],score:[0,0],p:[spawnPaint(0,at),spawnPaint(1,at)],winner:null}
 },
 input(s,i,m,now){
  if(now<s.at||now>=s.end||s.winner!==null||![m.dx,m.dz].every(Number.isFinite))return false
  const p=s.p[i],n=Math.max(1,Math.hypot(m.dx,m.dz))
  p.dx=m.dx/n;p.dz=m.dz/n;p.fire=m.fire===true;p.until=now+350
  p.pose=m.pose===1||m.pose===2?m.pose:0
  p.manual=Number.isFinite(m.angle)&&Math.abs(m.angle)<=Math.PI?m.angle:null
  if(!p.pose&&m.dash===true&&now>=p.dash&&(p.dx||p.dz))p.dash=now+3000
  if(m.reload===true&&!p.reload&&p.ammo<9)p.reload=now+1450
  return true
 },
 update(s,now){
  if(now<=s.t||s.winner!==null)return false
  const end=Math.min(now,s.end)
  s.t=Math.max(s.t,end-300)
  while(s.t<end&&s.winner===null){
   const ms=Math.min(16,end-s.t);s.t+=ms;simulate(s,ms/1000)
  }
  if(now>=s.end&&s.winner===null)s.winner=s.score[0]===s.score[1]?-1:s.score[0]>s.score[1]?0:1
  s.rev++;return true
 },
 bot(s,now){
  const [q,p]=s.p,t=(now-s.at)/1000,d=Math.hypot(q.x-p.x,q.z-p.z)
  const rush=now>s.power,side=Math.sin(t*1.75)>0?1:-1
  let dx=rush?-p.x:q.x-p.x,dz=rush?-p.z:q.z-p.z
  if(!rush&&d<7){dx=side*(q.z-p.z);dz=-side*(q.x-p.x)}
  if(wall(p.x+Math.sign(dx)*.7,p.z,.38))dz=p.z>0?9:-9
  if(wall(p.x,p.z+Math.sign(dz)*.7,.38))dx=p.x>0?-9:9
  const angle=Math.atan2(q.x-p.x,q.z-p.z)+.085*Math.sin(t*4)
  return {dx,dz,angle,fire:d<15&&Math.sin(t*3)>-.6,dash:d<5||rush,reload:d>12&&p.ammo<4}
 }
}
