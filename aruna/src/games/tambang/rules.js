// Selang waktu diukur oleh otoritas pertandingan. Klien hanya memilih sisi ketukan.
export const tambang={
 init(now){
  return {start:now+3000,until:now+33000,t:now+3000,rev:0,winner:null,pos:0,speed:0,
   team:[0,1].map(()=>({next:0,last:0,energy:100,combo:0,power:0}))}
 },
 input(s,i,m,now){
  const p=s.team[i],gap=now-p.last
  if(s.winner!==null||now<s.start||now>=s.until||m.side!==p.next||gap<260||p.energy<8)return false
  p.combo=p.last&&gap>=395&&gap<=715?Math.min(5,p.combo+1):0
  p.power=(p.combo?1.25+.11*p.combo:.86)*(p.energy<23?.65:1)
  p.energy-=gap<395?18:8;p.next=1-p.next;p.last=now;s.rev++
  return true
 },
 update(s,now){
  if(s.winner!==null||now<=s.t)return false
  const end=Math.min(s.until,now)
  while(s.t<end&&s.winner===null){
   const dt=Math.min(40,end-s.t)/1000
   s.t=Math.min(end,s.t+dt*1000)
   for(const p of s.team){
    p.energy=Math.min(100,p.energy+dt*15)
    p.power=Math.max(0,p.power-2.46*dt)
    if(s.t-p.last>800)p.combo=0
   }
   s.speed+=(2.2*(s.team[1].power-s.team[0].power)-3.9*s.speed)*dt
   s.pos=Math.max(-1,Math.min(1,s.pos+s.speed*dt))
   if(Math.abs(s.pos)>=1)s.winner=s.pos<0?0:1
  }
  if(s.winner===null&&now>=s.until)s.winner=Math.abs(s.pos)<.015?-1:s.pos<0?0:1
  s.rev++;return true
 },
 bot(s,i){return {side:s.team[i].next}}
}
