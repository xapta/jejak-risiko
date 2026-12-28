import * as T from '../../three.module.min.js'
import {figure} from '../../figures.js'
const {sin,cos,PI,hypot,abs}=Math
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n)),smooth=n=>{n=clamp(n,0,1);return n*n*(3-2*n)}
const V=(...v)=>new T.Vector3(...v)
const red='#d73231',gold='#ffcd49',steel='#cad8dd',black='#172938'
const id=s=>document.getElementById(s)
// Panel kain melengkung, dengan rusuk di setiap sambungan.
function canopy(){
 const pos=[],colors=[],indices=[],N=96,M=12
 for(let i=0;i<=N;i++){
  const a=i*2*PI/N,c=new T.Color([0xff6634,0xffedbf,0x089891,0xffedbf][Math.floor(i/6)%4])
  for(let j=0;j<=M;j++){
   const b=1.45*j/M,lobe=sin(PI*(i%6)/6),r=(2.66+.095*lobe)*sin(b)
   pos.push(r*cos(a),1.6*cos(b)+.14*lobe*sin(b),r*sin(a))
   colors.push(c.r,c.g,c.b)
   if(i*j){const k=i*(M+1)+j;indices.push(k,k-1,k-M-2,k,k-M-2,k-M-1)}
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 const cloth=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86}))
 cloth.castShadow=true;return cloth
}
export function drawCanopies(scene,list){
 const pool=scene.userData.sails??=[]
 for(const o of pool)o.visible=false
 list.forEach(({x,y,z,k},i)=>{
  if(!pool[i]){pool[i]=canopy();scene.add(pool[i])}
  const o=pool[i];o.visible=true;o.position.set(x,y+1.45+3*k,z);o.scale.setScalar(k)
 })
}
function beam(add,a,b,w,c){
 const d=b.clone().sub(a),v=a.clone().lerp(b,.5)
 add(v.x,v.y,v.z,w,w,d.length(),c,Math.atan2(d.x,d.z),-Math.atan2(d.y,hypot(d.x,d.z)))
}
export function airborne(add,q,t,list,drop){
 const k=drop?drop.open:1
 figure(add,{...q,m:0,air:true,e:k>.08?'cheer':'',seat:false},t)
 if(k>.08){
  list.push({...q,k})
  for(let i=0;i<16;i++){
   const a=i*PI/8
   beam(add,V(q.x+.25*Math.sign(cos(a))*k,q.y+1.4,q.z),V(q.x+2.64*k*cos(a),q.y+1.45+3.19*k,q.z+2.64*k*sin(a)),.022,black)
  }
 }
 if(drop?.rescue)fireCrew(add,drop,t)
}
function fireCrew(add,d,t){
 const s=d.rescue,a=s.time
 if(a<0)return
 const base=s.base,arrive=smooth(a/3),x=base.x+s.dx*(1-arrive),z=base.z+s.dz*(1-arrive)
 const yaw=Math.atan2(-s.dx,-s.dz)
 const box=(u,y,v,w,h,l,c)=>add(x+cos(yaw)*u+sin(yaw)*v,y,z-sin(yaw)*u+cos(yaw)*v,w,h,l,c,yaw)
 box(0,.92,0,2.08,1.14,4.52,red);box(0,1.76,1.34,2,.95,1.65,red)
 box(0,1.84,1.38,2.02,.56,1.68,'#234655');box(0,2.28,1.34,2.08,.13,1.74,red)
 box(0,.85,0,2.14,.16,4.56,gold);box(0,.58,2.3,2.18,.22,.14,steel)
 for(const b of [-1,1]){
  box(b*.63,2.48,1.3,.54,.25,.35,sin(t*11)*b>0?'#ffefaa':'#2865e6')
  box(b*.66,.94,2.27,.39,.22,.09,'#ffffce')
  for(const v of [-1.4,1.4]){
   box(b*1.02,.43,v,.33,.85,.84,black);box(b*1.21,.43,v,.06,.41,.41,steel)
  }
  for(let j=0;j<4;j++)box(b*1.05,1.04+j*.12,-.82,.05,.09,2.28,steel)
 }
 const basket=s.basket,origin=V(x,1.52,z)
 const along=basket.clone().sub(origin),side=V(along.z,0,-along.x).normalize().multiplyScalar(.36)
 for(let sign of [-1,1]){
  const edge=side.clone().multiplyScalar(sign)
  beam(add,origin.clone().add(edge),basket.clone().add(edge),.105,steel)
 }
 const steps=Math.ceil(along.length()/.47)
 for(let j=1;j<steps;j++){
  const m=origin.clone().lerp(basket,j/steps)
  beam(add,m.clone().sub(side),m.clone().add(side),.068,steel)
 }
 const suit={skin:'#a76242',shirt:'#f06925',pants:'#243647',shoes:'#1a2632',hair:0,face:0}
 const crew=(u,y,v,r)=>{
  figure(add,{x:u,y,z:v,o:suit,r,m:0},t)
  add(u,y+1.86,v,.58,.23,.57,gold,r);add(u,y+1.76,v,.7,.055,.69,gold,r)
  add(u,y+1.08,v,.51,.069,.4,gold,r)
 }
 if(a>=3)crew(x+1.48*cos(yaw),0,z-1.48*sin(yaw),yaw)
 add(basket.x,basket.y-.08,basket.z,1.88,.17,1.16,red)
 for(const sign of [-1,1]){
  add(basket.x,basket.y+.68,basket.z+sign*.55,1.83,.07,.07,gold)
  for(const u of [-.87,.87])add(basket.x+u,basket.y+.32,basket.z+sign*.55,.06,.75,.06,steel)
 }
 crew(basket.x-.54,basket.y,basket.z,PI/2)
}
// Bangun indeks hanya saat pemain terjun. Tes badan dan tepi parasut secara terpisah.
function obstacles(site){
 const cells=new Map()
 function add(x,z,w,d,top,bottom,name,oval=false){
  if(top<.78||bottom>50||w<.12||d<.12)return
  const obj={x,z,w:w/2,d:d/2,top,bottom,name,oval}
  for(let i=Math.floor((x-w/2)/6);i<=Math.floor((x+w/2)/6);i++)
   for(let j=Math.floor((z-d/2)/6);j<=Math.floor((z+d/2)/6);j++){
    const key=i*1000+j
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(obj)
   }
 }
 for(const {x,z,h} of site.groves)add(x,z,5.3,5.3,h*1.16,h*.42,'pohon',true)
 for(const {x,z,y,w,h,d,shape} of site.parts){
  const oval=shape==='oval',hill=oval&&site.i===7&&w>3&&d>3
  const name=hill?'bukit':oval&&site.i===3&&hypot(x,z)<16?'pohon beringin':oval&&y>3?'pohon':w>5&&d>4?(site.i===5?'kontainer':'atap bangunan'):'objek'
  add(x,z,w,d,y+h/2,y-h/2,name,oval)
 }
 if(site.i===5)for(const q of site.walls)if(q.x>45&&q.z>37)add(q.x,q.z,q.w,q.d,2.1,0,'kontainer')
 if(site.i===3)add(-17,-21,29,3,30,1,'bianglala',true)
 return (x,y,z,r,h)=>{
  for(let i=Math.floor((x-r)/6);i<=Math.floor((x+r)/6);i++)
   for(let j=Math.floor((z-r)/6);j<=Math.floor((z+r)/6);j++)
    for(const q of cells.get(i*1000+j)||[]){
     if(y>q.top||y+h<q.bottom)continue
     const dx=Math.max(0,abs(q.x-x)-r),dz=Math.max(0,abs(q.z-z)-r)
     if(dx>q.w||dz>q.d)continue
     if(q.oval){
      const mid=(q.top+q.bottom)/2,dy=Math.max(0,abs(y+h/2-mid)-h/2)
      if((dx/q.w)**2+(dz/q.d)**2+(dy/(q.top-mid))**2>1)continue
     }
     return q.name
    }
 }
}
export class Drop{
 constructor(p,site,clear){
  this.p=p;this.site=site;this.clear=clear;this.hit=obstacles(site)
  this.age=0;this.open=p.y<7?1:.08;this.phase=1
  this.vx=0;this.vz=0;this.start=p.clone();this.heading=Math.atan2(-p.x,p.z)
  this.distance=0;this.angle=this.heading
  this.originHeight=p.y
  this.panel=id('dropHUD');this.panel.hidden=false
  this.label=id('dropStatus');this.button=id('fireCall')
  this.button.hidden=true;this.button.onclick=()=>this.call()
  document.body.classList.add('inDrop')
 }
 close(){
  this.panel.hidden=true;this.button.onclick=null;document.body.classList.remove('inDrop','snagged')
 }
 call(){
  if(this.rescue?.time<0){this.rescue.time=0;this.button.hidden=true}
 }
 safe(x,z){
  return this.clear(x,z,true)&&!this.hit(x,.05,z,.39,2)&&
   !this.site.fleet.some(b=>abs(b.z-z)<2.7)&&!this.site.rail.some(b=>abs(b.z-z)<2.6)
 }
 findGround(point,min=0){
  const x=clamp(point.x,-56,56),z=clamp(point.z,-56,56)
  for(let r=min;r<=85;r+=.75){
   const n=Math.max(1,Math.ceil(2*PI*r))
   for(let i=0;i<n;i++){
    const a=this.heading+2*PI*i/n,u=x+sin(a)*r,v=z-cos(a)*r
    if(this.safe(u,v))return V(u,0,v)
   }
  }
  return null
 }
 snag(reason){
  const p=this.p
  this.open=1;this.phase=2;this.button.hidden=false
  document.body.classList.add('snagged')
  const base=this.findGround(p,5)
  if(!base){this.done=true;return}
  // Pilih jalur masuk yang tidak memotong bangunan.
  let dx=0,dz=0,longest=0
  for(let j=0;j<16;j++){
   const a=j*PI/8
   for(let k=1;k<=15;k++){
    const x=base.x+cos(a)*k,z=base.z+sin(a)*k
    if(!this.clear(x,z,true)||this.hit(x,.1,z,1.05,2.3))break
    if(k>longest){dx=x-base.x;dz=z-base.z;longest=k}
   }
  }
  this.rescue={time:-4,reason,base,dx,dz,top:p.clone(),basket:base.clone()}
 }
 help(dt){
  const a=this.rescue,p=this.p
  a.time+=dt
  const t=a.time
  if(t>=0)this.button.hidden=true
  const up=smooth((t-3)/3),down=smooth((t-7.2)/3.6)
  const pickup=a.top.clone().add(V(-.44,0,0))
  a.basket.copy(a.base).add(V(0,1.67,0)).lerp(pickup,up)
  const exit=a.base.clone().add(V(0,.18,3.35))
  if(!this.safe(exit.x,exit.z))exit.copy(this.findGround(a.base,2.8)||a.base)
  a.basket.lerp(exit,down)
  this.open=1-smooth((t-6)/1.1)
  if(t>=7.2)p.copy(a.basket).add(V(.44,0,0))
  this.label.textContent=t<0?'Tersangkut '+a.reason+' · SOS otomatis '+Math.ceil(-t)+' dtk':t<3?'Damkar menuju lokasi':t<6?'Tangga penyelamat naik':t<7.2?'Petugas melepaskan parasut':'Turun bersama petugas Damkar'
  if(t>=11.2){this.landing=this.findGround(p);this.done=true}
 }
 update(dt,controls,yaw){
  const p=this.p
  this.age+=dt
  if(this.rescue)this.help(dt)
  else{
   this.open=Math.max(this.open,smooth(this.age/.78))
   // Jalur bandara melintas di luar batas darat. Masuk kembali sebelum turun.
   const outside=Math.max(abs(p.x),abs(p.z))>56
   const f=outside?1:controls.f,d=outside?0:controls.d
   const a=outside?Math.atan2(-p.x,p.z):yaw
   const speed=outside?21:controls.run?9:6.7
   const k=1-Math.exp(-dt*4)
   this.vx+=((sin(a)*f+cos(a)*d)*speed-this.vx)*k
   this.vz+=((-cos(a)*f+sin(a)*d)*speed-this.vz)*k
   const prev=p.clone()
   p.x+=this.vx*dt;p.z+=this.vz*dt
   if(!outside){p.x=clamp(p.x,-56,56);p.z=clamp(p.z,-56,56)}
   p.y=Math.max(0,p.y-dt*(outside?Math.min(.85,Math.max(0,p.y-3)):2.65+3.2*(1-this.open)))
   const body=this.hit(p.x,p.y,p.z,.32,1.8)
   const sail=this.hit(p.x,p.y+1.45+3.18*this.open,p.z,2.52*this.open,1.38*this.open)
   if(body||sail){
    p.copy(prev);this.snag(body||sail)
   }else if(p.y<=.04){
    if(this.safe(p.x,p.z)){this.landing=p.clone();this.done=true}
    else this.snag('rintangan')
   }
   this.label.textContent=(outside?'Menuju daratan':this.open<1?'Parasut membuka':'Arahkan ke ruang terbuka')+' · '+Math.ceil(p.y)+' m'
  }
  let target=p.clone().add(V(0,2.5,0)),dist=innerWidth<innerHeight?12:8.6,high=5.6
  if(this.rescue){
   const {base,time}=this.rescue
   target.lerp(base,.42);dist=Math.max(dist,p.distanceTo(base)*1.05+4)
   high=Math.max(4,dist*.42)
   if(time<0)this.angle=Math.atan2(p.x-base.x,base.z-p.z)+.52
  }else this.angle=yaw
  const a=this.angle
  let eye=target.clone().add(V(-sin(a)*dist,high,cos(a)*dist))
  for(let n=1;n<=10;n++){
   const v=target.clone().lerp(eye,n/10)
   if(this.hit(v.x,v.y,v.z,.2,.3)){eye.y+=2.2}
  }
  return {x:eye.x,y:eye.y,z:eye.z,angle:a,slope:(eye.y-target.y)/dist,fov:63}
 }
}
