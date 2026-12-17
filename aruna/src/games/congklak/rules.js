// Varian Aruna: tujuh lubang per sisi, tabur berantai, lumbung sendiri memberi giliran lagi.
function availablePits(s,seat){
 const holes=[]
 for(let k=seat*8;k<seat*8+7;k++)if(s.board[k])holes.push(k)
 return holes
}
function sow(s,pit,now){
 const b=s.board,seat=s.turn,home=seat*8+7
 let k=pit,carry=b[k],laps=0
 b[k]=0
 do{
  while(carry){
   k=(k+1)%16
   if(k===(home+8)%16)continue
   b[k]++;carry--
  }
  if(k===home||b[k]===1)break
  carry=b[k];b[k]=0
 }while(++laps<1024)
 if(carry)b[k]+=carry
 let capture=0
 if(k!==home&&Math.floor(k/8)===seat&&b[k]===1&&b[14-k]){
  capture=1+b[14-k];b[home]+=capture;b[k]=b[14-k]=0
 }
 s.last={pit,k,capture,seat}
 s.turn=k===home?seat:1-seat
 s.rev++;s.until=now+30000
 if(!availablePits(s,0).length||!availablePits(s,1).length||s.rev>=240){
  for(let j=0;j<16;j++)if(j%8!==7){b[j<7?7:15]+=b[j];b[j]=0}
  s.winner=b[7]===b[15]?-1:b[7]>b[15]?0:1
  s.until=now
 }
}
export const congklak={
 init(now,first=0){
  return {board:Array.from({length:16},(_,i)=>i%8===7?0:7),turn:first,rev:0,winner:null,until:now+30000}
 },
 input(s,seat,m,now){
  if(s.winner!==null||seat!==s.turn||m.rev!==s.rev||now>=s.until||!availablePits(s,seat).includes(m.pit))return false
  sow(s,m.pit,now);return true
 },
 update(s,now){
  if(s.winner===null&&now>=s.until){sow(s,availablePits(s,s.turn)[0],now);return true}
  return false
 },
 bot(s,seat){
  let best=-Infinity,pit
  for(const n of availablePits(s,seat)){
   const v={...s,board:s.board.slice()}
   sow(v,n,0)
   const value=v.board[seat*8+7]-v.board[(1-seat)*8+7]+(v.turn===seat?4:0)+Math.random()*.7
   if(value>best){pit=n;best=value}
  }
  return {pit,rev:s.rev}
 }
}
