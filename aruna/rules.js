// Shared geometry. Only the Worker advances a scored round.
export const games=['Plaza Awan','Lintasan Langit','Perburuan Kristal','Jejak Ingatan','Raja Mahkota']
export const colors=['#ff7264','#42e0d0','#ffcd53','#9b94ff']
export const names=['Merah','Toska','Kuning','Ungu']
export const titles=['Penjelajah','Pelari Kilat','Pemburu Relik','Ahli Memori','Juara Arena']
export const costs={trail:[0,0,10,20],back:[0,0,10,20,25,30]}
export const portals=[-9,-3,3,9]
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
export const dist=(p,x,z)=>Math.hypot(p.x-x,p.z-z)
export const safe=t=>[Math.cos(t*.47)*Math.min(5,t*.4),Math.sin(t*.47)*Math.min(5,t*.4),Math.max(1.35,7-t*.108)]
export function tiles(g,t){
if(g===1)return Array.from({length:11},(_,i)=>[i===2||i===7?1.9*Math.sin(t*1.6):0,-i*4.1,i%3===0?4.6:3.3,i===4||i===8?(t%4<3?1:0):1,i===5?'pad':i===3||i===6||i===9?'flag':i===10?'end':''])
if(g===3)return [[0,0,3.21,1],[-3,0,2.8,1],[0,-3,2.8,1],[3,0,2.8,1],[0,3,2.8,1]]
return [[0,0,g===4?18:30,1]]
}
export const relics=Array.from({length:24},(_,i)=>{
let a=i*2.4,r=i<8?5:12
return [Math.cos(a)*r,Math.sin(a)*r,i>=16?1.35:0]})
export function fresh(a,g){
Object.assign(a,{x:0,z:g===0?9:0,y:0,vy:0,r:0,m:0,score:0,points:0,falls:0,step:0,scored:0,cp:0,streak:0,end:0,lock:0,started:false,out:false,drop:0,prev:0,j:false,dx:0,dz:0})
}
export function step(a,g,t,dt,R){
if(a.end||t<0||a.lock>t)return
if(g===3&&t<5){a.j=false;return}
const P=tiles(g,t),x=a.x,z=a.z,y=a.y
let speed=a.run?7.6:5
let grounded=a.vy===0
if(a.j&&grounded)a.vy=8.6
a.j=false
if(g===1&&grounded&&[2,7].includes(a.step)&&Math.abs(z+a.step*4.1)<1.7)a.x+=1.9*(Math.sin(t*1.6)-Math.sin((t-dt)*1.6))
a.x+=a.dx*dt*speed;a.z+=a.dz*dt*speed
a.m=Math.hypot(a.dx,a.dz)>.05?(a.run?2:1):0
a.vy-=20*dt;a.y+=a.vy*dt
if(!g){
for(let X of [-12,12])for(let Z of [-6,1,8])if(dist(a,X,Z)<.63){a.x=x;a.z=z}
for(let X of [7,10])if(Math.abs(a.x-X)<1.18&&Math.abs(a.z-6)<1.5&&y<1.1){a.x=x;a.z=z}
a.x=clamp(a.x,-14,14);a.z=clamp(a.z,-14,14)
if(dist(a,0,1)<2.35||Math.abs(a.x)<4.6&&Math.abs(a.z+5)<2){a.x=x;a.z=z}
}
if(!g&&Math.abs(a.x+8)<3&&a.z>4&&a.z<13){
let level=clamp((13-a.z)*.45,0,1.8)
if(y<level-.16){a.x=x;a.z=z}
}
if(g===4&&!a.started){
if(!a.m){a.y=a.vy=0;return}
a.started=true}
let n=P.findIndex(([X,Z,w,on])=>on&&Math.abs(a.x-X)<=w/2&&Math.abs(a.z-Z)<=w/2)
let floor=n<0?-10:0
if(!g&&Math.abs(a.x+8)<3&&a.z>4&&a.z<13){
floor=clamp((13-a.z)*.45,0,1.8)
if(grounded&&!a.j&&a.vy<0&&Math.abs(y-floor)<.17){a.y=floor;a.vy=0}
}
if(g===2)for(let i=8;i<16;i++){let [X,Z]=relics[i]
if(Math.abs(Math.abs(a.x-X)-1.54)<.34&&Math.abs(a.z-Z)<.63&&y<1.4){a.x=x;a.z=z}}
if(g===2)for(let [X,Z,h] of relics)if(h&&dist(a,X,Z)<1.42){
if(y<h-.04){a.x=x;a.z=z}else floor=h}
if(n>=0&&a.y<=floor&&y>=floor-.01&&a.vy<0){a.vy=0;a.y=floor}
const fail=()=>{
a.falls++;a.streak=0;a.y=a.vy=a.x=0;a.z=-4.1*a.cp;a.step=a.cp;a.lock=t+.55;a.prev=0
}
if(a.y< -2.8){fail();return}
if(a.vy!==0)return
if(g===1){
if(n===6&&Math.abs(a.x*Math.sin(2.8*t)+(a.z+24.6)*Math.cos(2.8*t))<.24){a.cp=3;fail();return}
if(n===a.step+1){a.step=n;if(P[n][4]==='flag')a.cp=n
if(n===10)a.end=t}
if(n===5)a.vy=9.2
}else if(g===2){
relics.forEach(([X,Z,h],i)=>{
if(R.taken[i]>t||dist(a,X,Z)>.88||a.y<h-.04)return
R.taken[i]=t+14;a.step+=h?3:1;a.streak++})
}else if(g===3){

if(n>0&&a.prev!==n){
if(n!==R.seq[a.step]){a.drop=n;a.lock=t+.9;a.falls++;a.step=a.streak=0;a.x=a.z=0;n=0}
else{a.step++;a.streak++;if(a.step===R.seq.length)a.end=t}}
a.prev=n
}else if(g===4){
let [X,Z,r]=safe(t)
if(dist(a,X,Z)>r){if(!a.out){a.falls++;a.streak=0}a.out=true}
else{a.out=false;a.step+=dt;a.streak+=dt}}
if(!g)return
let base=Math.floor(a.step)*[0,10,10,25,3][g]
let bonus=a.end?100+Math.max(0,Math.floor((R.duration-a.end)*2)):0
let multiplier=1+(a.falls===0?.2:0)+Math.min(.25,Math.floor(a.streak/3)*.05)
if(base>a.scored||bonus){
a.points=(a.points||0)+(Math.max(0,base-a.scored)+bonus)*multiplier
a.scored=Math.max(base,a.scored);a.score=Math.round(a.points)}
}

// Saldo simulasi terpisah dari hadiah kompetisi.
export const prices=[4,5,12,10,4,7,6,6,8,10,5,6,6,8,8,5,9,4,6,5]
export function purse(){return {cash:150,bag:prices.map(()=>0),rev:0}}
export function cartSpot(n){
 const side=Math.floor(n/5),along=(side===0?[-33,-19,-7,28,36]:[-32,-17,-6,11,28])[n%5]
 const edge=side<2?-45.5:45.5
 return side%2?[edge,along]:[along,edge]
}
export function tradeFood(wallet,{n,qty,rev,eat},zone,x,z){
 if(Number.isInteger(n)&&n>=20&&goods[n-20]?.[2]!=null&&eat===true&&qty===0&&zone>=0&&zone<10&&rev===wallet.rev){
  const cart=stock(wallet)
  if(!cart.items[n-20])return false
  cart.items[n-20]--;wallet.rev++;return true
 }
 if(!Number.isInteger(n)||n<0||n>=prices.length||rev!==wallet.rev)return false
 if(eat===true){
  if(qty!==0||zone<0||zone>9||wallet.bag[n]<1)return false
  wallet.bag[n]--
 }else{
  const [cx,cz]=cartSpot(n)
  if(qty!==1||zone!==3||!(Math.hypot(x-cx,z-cz)<=6.3)||wallet.cash<prices[n])return false
  wallet.cash-=prices[n]
  wallet.bag[n]++
 }
 wallet.rev++
 return true
}

// Produk yang bisa dikonsumsi menunjuk bentuk makanan pada animasi avatar.
export const goods=[
 ['Beras 5 kg',28],['Minyak goreng',14],['Gula pasir',9],['Telur ayam',12],
 ['Kopi bubuk',11],['Sabun mandi',5],['Detergen',8],['Tisu',4],
 ['Roti cokelat',6,15],['Keripik pisang',7,8],['Susu segar',5,12],['Air mineral',3,17]
]
export function stock(w){
 if(!w.kkmp)w.kkmp={balance:200,items:goods.map(()=>0)}
 return w.kkmp
}
export function checkout(w,m,zone,x,z,indoors){
 if(!indoors||!Number.isInteger(zone)||zone<0||zone>9||m.rev!==w.rev||m.eat||m.qty!==1||m.n!==-1)return false
 if(!(Math.abs(x-12)<=6.8&&Math.abs(z-(zone===3?-54:-14))<=4.1))return false
 if(!Array.isArray(m.cart)||m.cart.length!==goods.length)return false
 let total=0
 for(let i=0;i<goods.length;i++){
  const n=m.cart[i]
  if(!Number.isInteger(n)||n<0||n>9)return false
  total+=n*goods[i][1]
 }
 const shop=stock(w)
 if(total<=0||total>shop.balance)return false
 shop.balance-=total
 m.cart.forEach((n,i)=>shop.items[i]+=n)
 w.rev++
 return true
}

// Satu porsi berpindah tanpa mengubah jenis barang atau saldo penerima.
export function giveFood(from,to,n,rev){
 if(!to||from===to||from.rev!==rev||!Number.isInteger(n)||n<0||n>=32)return false
 const shop=n>=20,i=shop?n-20:n
 if(shop&&goods[i]?.[2]==null)return false
 const bag=shop?stock(from).items:from.bag
 if(!(bag[i]>0))return false
 const target=shop?stock(to).items:to.bag
 bag[i]--;target[i]++;from.rev++;to.rev++
 return true
}

// Gerobak menyediakan stok. Pemain mendapat upah per pesanan.
export function serve(w,m,a,now){
 const {n,rev,op}=m
 if(a.zone!==3||a.scene||a.ride>=0||a.park||a.seat>=0||a.eatUntil>now||
    !Number.isInteger(n)||n<0||n>=prices.length||w.rev!==rev||
    !(dist(a,...cartSpot(n))<=6.3))return false
 const last=a.customer
 if(op==='open'){
  if(last?.start>now-1000)return false
  a.customer={n,qty:1+Math.floor(Math.random()*3),start:now,id:crypto.randomUUID()}
  return true
 }
 if(op!=='serve'||!last||last.n!==n||last.id!==m.id||now-last.start<1500||now-last.start>45000)return false
 a.customer=null
 if(last.qty!==m.qty)return false
 w.cash+=3+last.qty
 w.rev++
 return true
}
