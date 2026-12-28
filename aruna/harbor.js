import {kiosk,fittingCamera} from './src/games/fishing/vest.js'
import {rig,simulator,marketStall,fishMarket} from './src/games/fishing/index.js'
let distress=null,market=null,tackle=null,bucketView=null
// Bab VI. Semua posisi dalam meter, +X mengarah ke laut.
import {figure} from './figures.js'
const {sin,cos,PI}=Math,clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const labels=['Kapal pesiar','','Speedboat · Memancing','Jet ski','Teropong','Kios Pak Bahari · Timbang ikan','Kios sewa pelampung']
const stations=[0,-24,24,28,18,-19,23.3]
const suit={skin:'#b87948',shirt:'#ee9227',hair:1,face:0,pants:'#173455',shoes:'#273246'}
const blue='#113a58',white='#fff6de',teal='#18a297',amber='#ffae36'
import * as T from './three.module.min.js'
// Frekuensi kelipatan 0,05 agar fase GPU dan simulasi tetap sama meski jam server besar.
const waveClock=t=>t%(40*PI)
// Satu undian per keberangkatan. Jam server menentukan hasil bersama untuk pemain daring.
const soloSalt=Math.floor(Math.random()*0x7fffffff)
function accident(time){
 const cycle=Math.floor(time/142),phase=time-cycle*142
 let n=(cycle^(time>1e9?0x736172:soloSalt))|0
 n=Math.imul(n^(n>>>16),0x7feb352d)
 n=Math.imul(n^(n>>>15),0x846ca68b)
 const roll=(n^(n>>>16))>>>0
 if(roll%100>=35)return null
 const start=46+((roll>>>9)%40),age=phase-start
 if(age<0)return null
 const a=2*PI*(start-12)/130,r=Math.atan2(485*sin(a),225*cos(a))
 const x=552-485*cos(a),z=225*sin(a)
 const front=(6-age)*11
 return {cycle,age,x,z,r,front,remaining:Math.ceil(142-phase)}
}
const ease=(a,b,t)=>{const v=clamp((t-a)/(b-a),0,1);return v*v*(3-2*v)}
function place(s,u,v){
 return {x:s.x+u*cos(s.r)+v*sin(s.r),z:s.z-u*sin(s.r)+v*cos(s.r)}
}
function surge(x,z,t){
 const s=accident(t)
 if(!s||s.age>=15)return 0
 const dx=x-s.x,dz=z-s.z
 const a=(dx*cos(s.r)-dz*sin(s.r)-s.front)/8,b=(dx*sin(s.r)+dz*cos(s.r))/42
 return 11*ease(0,2,s.age)*(1-ease(10,15,s.age))*Math.exp(-a*a-b*b)
}
function rescue(s,t){
 const a=s.age
 const log=place(s,-17+sin(a*.54),5+sin(a*.31))
 log.y=wave(log.x,log.z,t)+.26
 const boat=place(s,-20.5,5+52*(1-ease(14,25,a))-26*ease(30,37,a))
 boat.y=wave(boat.x,boat.z,t)+.45
 return {log,boat}
}
function rescueScene(add,s,t){
 const a=s.age
 if(a<7||a>37)return
 const {log,boat}=rescue(s,t)
 const wood=local(add,log.x,log.y,log.z,s.r)
 for(let j=-2;j<=2;j++)wood(j*.42,0,0,.4,.32,3.5+.32*cos(j*4),j%2?'#99532e':'#c78648')
 for(let k of [-1,1])wood(0,.15,k*1.1,2.16,.11,.14,'#503727')
 for(let j=0;j<12;j++){
  const d=place(s,-5-j*.78,8*sin(j*3+a*.18))
  add(d.x,wave(d.x,d.z,t)+.08,d.z,.29,.21,1+j%3*.5,'#976240',j+sin(t))
 }
 if(a<14)return
 sarBoat(add,s,boat,t,a)
}
function sarBoat(add,s,boat,t,a){
 const b=local(add,boat.x,boat.y,boat.z,s.r)
 b(0,0,0,3.75,1,7.6,'#ed5615');b(0,.53,0,3.32,.14,7.15,white)
 b(0,.01,-3.85,2.55,.93,1.15,'#ff8020')
 b(0,1.04,1.47,2.55,.91,2.4,white);b(0,1.83,1.47,2.58,.82,2.43,blue)
 b(0,2.3,1.47,2.89,.18,2.64,amber)
 for(let j of [-1,1]){
  b(j*1.86,.47,0,.3,.36,7.48,blue)
  b(j*.72,2.59,1.47,.56,.41,.41,sin(t*12)*j>0?'#fff7cf':'#e73619')
  b(j*1.45,.85,-2.72,.42,.49,.42,amber)
 }
 // Huruf SAR dari panel putih di atap.
 const letters=['111100111001111','010101111101101','110101110101101']
 letters.forEach((bits,k)=>{for(let j=0;j<15;j++)if(bits[j]==='1')b((k-1)*.8+(j%3-1)*.18,2.41,1.47+(Math.floor(j/3)-2)*.21,.19,.04,.22,blue)})
 for(let j=0;j<2;j++){
  const u=j?1.19:-1.04,v=j?.02:-1.8
  const pos=place({...s,x:boat.x,z:boat.z},u,v)
  figure(add,{...pos,y:boat.y+.61,r:s.r+PI/2,o:{...suit,shirt:'#ff671c',pants:'#142c45'},e:j&&a<29?'wave':''},t)
 }
 if(a>=24&&a<30){
  const life=ease(24,25,a)-ease(26,29,a)
  const pos=place({...s,x:boat.x,z:boat.z},1.9+life*1.4,0)
  for(let j=0;j<12;j++){
   const r=j*PI/6
   add(pos.x+.48*sin(r),boat.y+1,pos.z+.48*cos(r),.29,.135,.16,j%3?amber:white,r)
  }
 }
}

// Ombak samping pada lokasi pemancing. Profil sama dengan vertex shader.
function squall(x,z){
 if(!distress)return 0
 const d=distress
 return d.height*Math.exp(-(((x-d.front)/4)**2+((z-d.z)/13)**2))
}
function wave(x,z,time){
 const t=waveClock(time),k=clamp((x-80)/210,0,1)
 return squall(x,z)+surge(x,z,time)+.055+(.045+.955*k*k*(3-2*k))*(2.4*sin(.114*x+.035*z+1.05*t)+1.04*sin(.068*x-.155*z+1.4*t)+.42*sin(.28*x+.19*z+1.95*t))
}
export function openSea(scene){
 kiosk(scene)
 const showGear=rig(scene),displayScale=marketStall(scene)
 const geo=new T.PlaneGeometry(2,2,192,192),p=geo.attributes.position
 // Kisi rapat dekat kamera, jarang di cakrawala.
 const stretch=a=>a*(72+360*a*a)
 for(let j=0;j<p.count;j++)p.setXYZ(j,stretch(p.getX(j)),0,stretch(p.getY(j)))
 const u={squall:{value:new T.Vector3()},breaker:{value:new T.Vector4()},across:{value:new T.Vector2()},clock:{value:0},dark:{value:0},mist:{value:scene.fog.color}}
 const water=new T.Mesh(geo,new T.ShaderMaterial({
  uniforms:u,side:T.DoubleSide,
  vertexShader:`uniform vec3 squall;uniform vec4 breaker;uniform vec2 across;uniform float clock;varying vec3 v,N;varying float crest;
  void main(){
   v=(modelMatrix*vec4(position,1.)).xyz;
   float k=.045+.955*smoothstep(80.,290.,v.x);
   vec3 phase=v.x*vec3(.114,.068,.28)+v.z*vec3(.035,-.155,.19)+clock*vec3(1.05,1.4,1.95);
   vec3 amp=k*vec3(2.4,1.04,.42),c=amp*cos(phase);
   v.y=.055+dot(amp,sin(phase));crest=v.y;
   N=normalize(vec3(-dot(c,vec3(.114,.068,.28)),1.,-dot(c,vec3(.035,-.155,.19))));
   vec2 offsetSea=v.xz-breaker.xy;
   float side=dot(offsetSea,across)-breaker.z;
   float along=dot(offsetSea,vec2(-across.y,across.x));
   float lift=breaker.w*exp(-side*side/64.-along*along/1764.);
   vec2 stormDelta=(v.xz-squall.xy)/vec2(4.,13.);
   float sideWave=squall.z*exp(-dot(stormDelta,stormDelta));
   v.y+=lift+sideWave;crest+=lift+sideWave;
   N.x+=sideWave*stormDelta.x*.5;
   N=normalize(N+vec3(across.x,0.,across.y)*lift*side/32.);
   gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
  }`,
  fragmentShader:`uniform float clock,dark;uniform vec3 mist;varying vec3 v,N;varying float crest;
  void main(){
   if(v.x<59.&&abs(v.z)<106.)discard;
   vec3 eye=normalize(cameraPosition-v);
   float d=distance(cameraPosition,v);
   float rip=sin(v.x*2.1+v.z*.7+clock*3.)*sin(v.z*3.2-v.x+clock);
   vec3 n=normalize(N+vec3(.055*rip,0.,.036*rip));
   float edge=pow(1.-clamp(dot(n,eye),0.,1.),3.);
   vec3 sea=mix(vec3(.006,.103,.188),vec3(.01,.52,.54),clamp(.36+.135*crest+.47*n.x,0.,1.));
   sea=mix(sea,vec3(.37,.71,.84),edge*.68);
   float sun=pow(max(0.,dot(reflect(-eye,n),normalize(vec3(-.62,.68,.4)))),95.);
   sea+=vec3(1.,.91,.68)*sun;
   sea=mix(sea,vec3(.9,1.,1.),smoothstep(2.28,3.32,crest+.61*rip));
   sea*=1.-dark*.72;
   gl_FragColor=vec4(mix(sea,mist,smoothstep(132.,366.,d)),1.);
   #include <colorspace_fragment>
  }`
 }))
 water.frustumCulled=false;scene.add(water)
 return (cam,time,night)=>{
  water.position.set(Math.round(cam.position.x),0,Math.round(cam.position.z))
  displayScale(market?.reading)
  showGear(tackle?.data,bucketView)
  if(distress)u.squall.value.set(distress.front,distress.z,distress.height)
  else u.squall.value.z=0
  const storm=accident(time)
  if(storm&&storm.age<15){
   u.breaker.value.set(storm.x,storm.z,storm.front,11*ease(0,2,storm.age)*(1-ease(10,15,storm.age)))
   u.across.value.set(cos(storm.r),-sin(storm.r))
  }else u.breaker.value.w=0
  u.clock.value=waveClock(time);u.dark.value=night?1:0;u.mist.value=scene.fog.color
 }
}
function attitude(x,z,r,t,span){
 const X=sin(r)*span,Z=cos(r)*span
 const pitch=Math.atan2(wave(x-X,z-Z,t)-wave(x+X,z+Z,t),2*span)
 const roll=Math.atan2(wave(x+Z,z-X,t)-wave(x-Z,z+X,t),2*span)
 return [pitch,roll]
}
export function voyage(t){
 const event=accident(t)
 if(event){
  const {age:a,x,z,r}=event
  const rock=ease(4,6.5,a)*(1-ease(6.5,10,a))
  const tilt=new T.Euler(.18*rock+.54*ease(8,16,a),r,.82*rock+.97*ease(7,15,a),'YXZ')
  return {...event,tilt,y:wave(x,z,t)*.62-23*ease(7,19,a),moored:false,seconds:event.remaining}
 }
 const phase=t%142,moored=phase<12,u=moored?0:(phase-12)/130
 const a=2*PI*u,r=Math.atan2(485*sin(a),225*cos(a))
 const x=552-485*cos(a),z=225*sin(a)
 const [pitch,roll]=attitude(x,z,r,t,10)
 const tilt=new T.Euler(.65*pitch,r,.45*roll,'YXZ')
 return {x,y:.85*wave(x,z,t),z,r,tilt,moored,seconds:Math.ceil((moored?12:142)-phase)}
}
function local(add,x,y,z,r,tilt=new T.Euler(0,r,0,'YXZ')){
 const v=new T.Vector3()
 return (u,h0,w,l,h,d,c,b=0,pitch=0,roll=0)=>{
  v.set(u,h0,w).applyEuler(tilt)
  add(x+v.x,y+v.y,z+v.z,l,h,d,c,b+r,pitch+tilt.x,roll+tilt.z)
 }
}
function vessel(add,s,night){
 const box=local(add,s.x,s.y,s.z,s.r,s.tilt)
 box(0,1,0,10,2,25,blue);box(0,1.98,0,10.2,.18,25.2,'#ce7140')
 box(0,2.23,0,10.4,.38,25.3,white);box(0,2.46,0,9.9,.16,24.9,'#d3a775')
 for(let i=0;i<3;i++){
  box(0,3.64+2*i,-4,6-i,2,10-i*2,white)
  box(0,4+2*i,-4,6.12-i,.73,10.12-i*2,'#245c76')
  for(let j=-3;j<=3;j++)box(j*(.96-.16*i),4+2*i,1.08-i,.1,.74,.1,white)
 }
 for(let j of [-5,-3]){
  box(0,9.7,j,2.2,2.5,2.2,'#df503c');box(0,11,j,2.4,.6,2.4,blue)
 }
 for(let d of [-1,1]){
  for(let j=-10;j<=11;j+=2){
   box(d*4.99,1.37,j,.16,.43,.62,night?'#ffe699':teal)
   box(d*4.86,3,j,.11,1,.11,white)
   if(night)box(d*4.86,3.56,j,.2,.22,.22,'#fff6a2')
  }
  box(d*4.86,3.45,0,.12,.12,24,white)
  box(d*3.17,6,-4,.7,.72,6,'#f37839')
 }
 for(const end of [-1,1]){
  box(0,3.45,end*12,9.72,.12,.12,white)
  for(let j=-4;j<=4;j+=2)box(j,3,end*12,.1,1,.1,white)
 }
 if(s.moored)add(60.5,1.33,4,7,.18,2.3,'#b78356',0,0,.32)
}
export function craft(add,m,x,y,z,r,t=0,flip=0){
 const [pitch,roll]=attitude(x,z,r,t,1.6)
 const b=local(add,x,y,z,r,new T.Euler(pitch,r,roll*.65+flip,"YXZ")),jet=m===4
 b(0,-.45,0,jet?1.2:2.25,.52,jet?3:5,jet?'#ed4355':white)
 b(0,-.23,0,jet?1:2,.19,jet?2.8:4.9,jet?amber:teal)
 b(0,-.06,-.36,.83,.3,1.58,blue)
 b(0,.15,.95,jet?.78:1.75,.6,.32,'#43839f')
 b(0,.42,.55,.97,.11,.12,blue)
}
export function harbor(){
 const $=id=>document.getElementById(id)
 const map=document.createElement('canvas')
 map.width=400;map.height=200;map.hidden=true
 map.style.cssText='display:block;width:min(148px,38vw);height:auto;margin:0 auto 6px;border-radius:9px;border:1px solid #9eeada88'
 map.setAttribute('aria-label','Peta laut 500.000 m². Kapal putih, posisi Anda kuning, dermaga di kiri.')
 $('seaTitle').after(map)
 const ctx=map.getContext('2d')
 function chart(p,s,direction){
  const c=ctx
  c.fillStyle='#0e405b';c.fillRect(0,0,400,200)
  c.fillStyle='#17647b';c.fillRect(0,0,93,200)
  c.strokeStyle='#a1f9fd33';c.lineWidth=1
  c.beginPath()
  for(let i=0;i<=400;i+=50){c.moveTo(i,0);c.lineTo(i,200);c.moveTo(0,i);c.lineTo(400,i)}
  c.stroke()
  c.strokeStyle='#7adcca';c.lineWidth=2;c.beginPath();c.ellipse(194.568,100,188.18,86.4,0,0,PI*2);c.stroke()
  c.fillStyle='#f3b772';c.fillRect(0,88,10,24)
  if(mode===3){
   c.beginPath();c.moveTo(6,109.216);c.lineTo(6+(p.x-66)*.388,100+p.z*.384)
   c.strokeStyle='#ffdf89';c.setLineDash([7,6]);c.stroke();c.setLineDash([])
  }
  c.fillStyle='#fff';c.font='bold 22px sans-serif';c.fillText('500.000 m²',264,28)
  if(!(s.age>=19)){c.beginPath();c.arc(6+(s.x-66)*.388,100+s.z*.384,7,0,2*PI);c.fill()}
  c.save();c.translate(6+(p.x-66)*.388,100+p.z*.384);c.rotate(-direction)
  c.fillStyle='#ffcf50';c.strokeStyle='#122a42';c.beginPath();c.moveTo(0,14);c.lineTo(-10,-10);c.lineTo(0,-6);c.lineTo(10,-10);c.closePath();c.fill();c.stroke();c.restore()
 }

 // Arah pandang relatif terhadap kapal, terpisah dari arah langkah.
 let alarm=false
 let orbit=0,pitch=.25,first=false,hidden=false,range=4
 const cabin=(u,v,pad)=>Math.abs(u)<3.06+pad&&v>-9.06-pad&&v<1.06+pad
 function look(dx,dy){
  if(mode!==1)return
  orbit-=dx*.007
  pitch=clamp(pitch+dy*.005,-.65,1.04)
 }
 function toggleView(){
  first=!first
  pitch=first?.04:.25
  $('deckView').textContent=first?'Lihat karakter':'POV mata'
 }
 $('deckView').onclick=toggleView
 let heave=0,camY=0,air=0,best=0
 let mode=0,age=0,r=0,velocity=0,held=false,pulse=false,tilt=-.09,fov=30
 let rented=false,usedTrial=false
 let bucket=[],home=false,resume=null
 let x=0,z=0,y=0,t=0,night=false,walking=0,fish=[],money=0,fright=0
 try{let a=JSON.parse(localStorage.getItem('aruna.port'));if(Array.isArray(a?.fish)&&Number.isSafeInteger(a.money)){
 const valid=v=>v&&['Kembung','Kakap','Tuna'].includes(v.name)&&['Biasa','Langka','Legendaris'].includes(v.rarity)&&Number.isFinite(v.kg)&&Number.isSafeInteger(v.value)
 fish=a.fish.filter(valid);bucket=Array.isArray(a.bucket)?a.bucket.filter(valid):[]
 if(bucket.length&&[a.resume?.x,a.resume?.z,a.resume?.r].every(Number.isFinite))resume=a.resume
 rented=a.rented===true;usedTrial=a.usedTrial===true;money=a.money}}catch{}
 const save=()=>{try{localStorage.setItem('aruna.port',JSON.stringify({fish,money,bucket,resume,rented,usedTrial}));return true}catch{return false}}
 market=fishMarket(()=>fish,()=>money,(original,total)=>{
  if(original!==fish||!fish.length||!Number.isSafeInteger(total)||total<=0)return false
  const previous=money
  money+=total;fish=[]
  if(!save()){money=previous;fish=original;return false}
  return true
 })
 const rentPrice=()=>rented||!usedTrial?0:5
 function rent(){
  if(rented)return true
  const fee=rentPrice(),trial=usedTrial
  if(money<fee)return false
  rented=usedTrial=true;money-=fee
  if(save())return true
  rented=false;usedTrial=trial;money+=fee;return false
 }
 const distance=()=>Math.hypot(x-66,z-24)
 const moored=()=>distance()<3.4&&Math.abs(velocity)<2
 function showCount(){
  $('bucketCount').textContent='Ember · '+bucket.length+' ikan · '+bucket.reduce((a,v)=>a+v.kg,0).toFixed(2).replace('.',',')+' kg'
 }
 tackle=simulator(item=>{
  bucket.push(item);resume={x,z,r};save();showCount()
 })
 function boatButton(){
  if(mode!==3)return
  $('ashore').hidden=tackle.active
  $('ashore').textContent=moored()?'Turun di dermaga':home?'Kemudi manual':'Pandu pulang'
 }
 function back(){
  if(mode===7){age=7.2;return false}
  if(distress)return false
  if(mode!==3)return true
  if(tackle.active){drive();return false}
  if(!moored()){home=!home;boatButton();return false}
  const count=bucket.length
  fish=fish.concat(bucket);bucket=[];resume=null;rented=false;save()
  if(count)window.aruna.notify(count+' ikan dibawa ke darat · Jual di kios Pak Bahari')
  return true
 }
 function bucketPose(){
  const [pitch,bank]=attitude(x,z,r,t,1.6)
  const roll=bank*.65
  const pos=new T.Vector3(.61,-.11,-1.38).applyEuler(new T.Euler(pitch,r,roll,'YXZ')).add(new T.Vector3(x,y,z))
  const items=tackle.data?.phase==='Caught'&&tackle.data.age<1.9?bucket.slice(0,-1):bucket
  const types=[]
  for(let i=items.length-1;i>=0&&types.length<3;i--){
   const n=['Kembung','Kakap','Tuna'].indexOf(items[i].name)
   if(!types.includes(n))types.push(n)
  }
  bucketView={pos,pitch,roll,r,time:t,types}
 }
 function drive(){
  if(distress)return
  home=false;tackle.reset();held=pulse=false
  $('bucketCount').hidden=mode!==3;showCount()
  $('ashore').hidden=false;$('ashore').textContent='Ke dermaga';boatButton()
  $('fishBoat').hidden=mode!==3;map.hidden=mode!==3
 }
 function anchor(){
  if(mode!==3||distress||tackle.active)return
  home=false;velocity=0;held=pulse=false
  if(x+sin(r)*15<65||x+sin(r)*15>1066||Math.abs(z+cos(r)*15)>250)r=x<560?PI/2:-PI/2
  map.hidden=$('fishBoat').hidden=true;tackle.ready()
 }
 function stop(){
  if(!mode)return
  distress=null
  if(mode===3&&bucket.length){resume={x,z,r};save()}
  if(mode===7){$('vestFilm').hidden=true;document.body.classList.remove('fittingVest')}
  if(mode===6){market.close();document.body.classList.remove("weighing")}
  bucketView=null;mode=0;drive();$('seaHUD').hidden=true;$('mask').hidden=true
  document.body.classList.remove('atSea','angler','scopeMode')
 }
 function start(n){
  if(n===1)n=2
  stop();heave=camY=air=best=0;mode=n+1;age=0;velocity=0;r=0;fov=30;tilt=-.09
  alarm=false;first=hidden=false;orbit=0;range=4;pitch=.25
  $('deckView').hidden=n!==0;$('deckView').textContent='POV mata'
  walking=0;x=n===0?0:72;z=n===0?6:stations[n];y=0
  if(n===2||n===3){r=PI/2;let s=voyage(t);if(Math.hypot(x-s.x,z-s.z)<17){x=90;z=48}}
  if(mode===3&&resume&&bucket.length){x=clamp(resume.x,66,1066);z=clamp(resume.z,-250,250);r=resume.r}
  drive()
  map.hidden=![1,3,4].includes(mode)
  $('seaHUD').hidden=false;$('mask').hidden=n!==4

  $('optics').hidden=n!==4
  document.body.classList.add('atSea')

  if(mode===7){
   document.body.classList.add('fittingVest')
   $('seaHUD').hidden=true;$('vestFilm').hidden=false
   $('vestSkip').onclick=()=>{age=7.2}
  }
  if(mode===6){$('seaHUD').hidden=true;market.open();document.body.classList.add('weighing')}
  if(n===4)document.body.classList.add('scopeMode')
  if(n===0)$('seaFade').animate?.([{opacity:1},{opacity:0}],{duration:600})
 }
 // Satu undian saat umpan dilempar. Jangan memicu saat mengemudi atau di tambatan.
 function capsize(beep){
  distress={x,z,r:x<80?0:x>1055?PI:z>0?0:PI,age:0,front:x+16,height:0,flip:0}
  velocity=0;home=held=pulse=false;tackle.reset();bucketView=null
  document.body.classList.add('angler')
  map.hidden=$('fishBoat').hidden=$('ashore').hidden=$('bucketCount').hidden=true
  beep(310)
 }
 function evacuate(dt,p,beep){
  const d=distress,a=d.age+=dt
  d.front=x+8*(2-a)
  d.height=4.3*ease(0,1,a)*(1-ease(2.3,3.6,a))
  d.flip=PI*ease(1.55,3.15,a)
  const fall=ease(1.8,3.65,a),lift=ease(11,13.6,a)
  const drift=3.1*fall+.17*sin(a*2)*fall
  const victim=place(d,drift,0)
  const boat=place(d,6.2,-29*(1-ease(5,10.6,a))+1.6+7*ease(14,17.5,a))
  boat.y=wave(boat.x,boat.z,t)+.48
  d.boat=boat
  const seat=place({...boat,r:d.r},.34,-1.65)
  const water=wave(victim.x,victim.z,t)
  const depth=rented?.91+.055*sin(a*3):1.14+.93*ease(4.4,6.3,a)-.96*ease(7.1,9.2,a)+.11*sin(a*5)
  p.set(victim.x+(seat.x-victim.x)*lift,
   (water+.84-(depth+.84)*fall+1.35*sin(PI*fall))*(1-lift)+(boat.y+1)*lift+1.32*sin(PI*lift),
   victim.z+(seat.z-victim.z)*lift)
  if(a>=7&&a-dt<7)beep(760)
  $('seaTitle').textContent=a<1.8?'Awas! Ombak besar dari samping':a<3.7?'Speedboat terbalik!':a<5.7?'Terjatuh ke laut!':a<8?(rented?'Pelampung menahan Anda di permukaan':'Tenggelam · Sinyal darurat terkirim'):a<11?'Tim SAR mendekat':a<13.6?'Tim SAR menarik Anda ke kapal':'Selamat! Tim SAR membawa Anda ke dermaga'
  if(a>=17){
   fish=fish.concat(bucket);bucket=[];resume=null;rented=false;save()
   return 'boatRescued'
  }
 }
 function fishingRescueScene(add,p){
  const d=distress,a=d.age,boat=d.boat
  craft(add,3,x,wave(x,z,t)+.84-.99*ease(1.7,3.3,a),z,r,t,d.flip)
  if(a>=5)sarBoat(add,d,boat,t,14+Math.min(9,a-5))
  const seated=a<1.85||a>=13.6
  figure(add,{vest:rented,x:p.x,y:p.y,z:p.z,r:a<1.85?r:d.r+PI/2,o:window.aruna.appearance||suit,e:seated?'sit':'wave',seat:seated,air:!seated&&a<3.7},t)
  if(a>2&&a<12){
   for(let j=0;j<18;j++){
    const u=(a*1.7+j*.37)%1,rad=.36+.62*u
    const X=p.x+cos(j*4)*rad,Z=p.z+sin(j*4)*rad
    add(X,wave(X,Z,t)+.035+sin(u*PI)*(a<4?.8:.14),Z,.13,.08,.14,white)
   }
  }
  if(a>=9.5&&a<13.6){
   const hand=place({...boat,r:d.r},-1.46,-1.65)
   const reach=ease(9.5,10.9,a)
   const X=hand.x+(p.x-hand.x)*reach,Z=hand.z+(p.z-hand.z)*reach
   const Y=(boat.y+1.25)*(1-reach)+(p.y+1.16)*reach+1.4*sin(reach*PI)
   for(let j=0;j<16;j++){
    const b=j*PI/8
    add(X+.51*sin(b),Y,Z+.51*cos(b),.23,.14,.15,j%4<2?amber:white,b)
   }
  }
 }
 function fishingRescueCamera(p){
  const d=distress,a=d.age,k=ease(2,5,a),pull=ease(8,12,a)
  const eye=place({...d,x:p.x,z:p.z},-3.8+2.6*k,8.6-4*k+3*pull)
  const height=Math.max(wave(eye.x,eye.z,t)+2.1,wave(p.x,p.z,t)+4.9-3*k+2*pull,p.y+2.2)
  const dx=p.x-eye.x,dz=p.z-eye.z
  return {...eye,y:height,angle:Math.atan2(dx,-dz),slope:(height-Math.max(p.y+.8,wave(p.x,p.z,t)+.16))/Math.hypot(dx,dz),fov:66}
 }
 function incident(s,p,beep){
  const a=s.age
  hidden=false;walking=0
  $('deckView').hidden=map.hidden=true
  if(!alarm){beep(490);alarm=true}
  if(a>=36)return true
  const {boat,log}=rescue(s,t),jump=ease(6.25,8.6,a),lift=ease(26,29,a)
  const deck=new T.Vector3(x,2.56,z).applyEuler(s.tilt)
  const seat=place({...s,x:boat.x,z:boat.z},.52,-1.65)
  const mix=(v,w,k)=>v+(w-v)*k
  p.set(mix(mix(s.x+deck.x,log.x,jump),seat.x,lift),
   mix(mix(s.y+deck.y,log.y+.24,jump)+sin(PI*jump)*3,boat.y+.65,lift)+sin(lift*PI)*1.65,
   mix(mix(s.z+deck.z,log.z,jump),seat.z,lift))
  // Jaga agar karakter tidak tertutup puncak gelombang saat terlempar.
  if(a>6.25&&a<8.6||a>26&&a<29)p.y=Math.max(p.y,wave(p.x,p.z,t)+.24)
  r=a<6.25?r:a<29?-PI/2:PI
  $('seaTitle').textContent=a<5?'Awas! Gelombang besar mendekat':a<8.6?'Kapal oleng!':a<14?'Kapal tenggelam · Bertahan di atas kayu':a<24?'Tim SAR mendekat':a<29?'Tim SAR mengevakuasi Anda':'Selamat! Menuju dermaga'
  return false
 }
 function rescueCamera(s,p){
  const a=s.age,follow=ease(7,12,a),close=ease(14,19,a)
  const eye=place(s,-32+close*19,23-close*29)
  const height=18-10*follow
  const targetX=s.x+(p.x-s.x)*follow,targetZ=s.z+(p.z-s.z)*follow
  const followBoat=ease(28,32,a)
  eye.x+=followBoat*(p.x-place(s,-20,3.35).x)
  eye.z+=followBoat*(p.z-place(s,-20,3.35).z)
  const dx=targetX-eye.x,dz=targetZ-eye.z
  return {...eye,y:height,angle:Math.atan2(dx,-dz),slope:(height-(a<7?4:p.y*.64+1))/Math.max(1,Math.hypot(dx,dz)),fov:72}
 }
 function tick(clock,dt,p,controls,beep){
  t=clock;night=t%160>95
  if(Math.hypot(p.x-56,p.z+24)<4)fright=5
  fright=Math.max(0,fright-dt)
  if(!mode)return
  if(mode===6){market.tick(dt,beep);return}
  age+=dt
  if(mode===7){
   if((age>=4.33&&age-dt<4.33)||(age>=5.11&&age-dt<5.11))beep(760)
   $('vestCaption').textContent=age<1.8?'Mengangkat rompi':age<3.6?'Mengenakan pelampung':age<5.35?'Mengunci pengait':'Siap berlayar'
   if(age>=7.2)return 'vestReady'
   return
  }
  const {f,d,e,zoom}=controls
  let msg='',s=voyage(t)
  if(mode===3&&distress)return evacuate(dt,p,beep)
  if(mode===1&&(alarm||s.age!==undefined)){
   if(s.age===undefined||incident(s,p,beep))return 'rescued'
   return
  }
  if(mode===1){
   orbit+=zoom*dt*1.85
   const dx=sin(orbit)*f-cos(orbit)*d,dz=cos(orbit)*f+sin(orbit)*d
   const ox=x,oz=z,step=dt*(controls.run?5.1:3.2)
   const X=clamp(x+dx*step,-4.4,4.4),Z=clamp(z+dz*step,-11.5,11.5)
   if(!cabin(X,z,.36))x=X
   if(!cabin(x,Z,.36))z=Z
   walking=Math.hypot(x-ox,z-oz)>.0001?(controls.run?2:1):0
   if(walking)r=Math.atan2(x-ox,z-oz)
   else if(first)r=orbit
   const deck=new T.Vector3(x,2.56,z).applyEuler(s.tilt);p.set(s.x+deck.x,s.y+deck.y,s.z+deck.z)
   msg=s.moored?'Bersandar · berangkat '+s.seconds+' dtk':'Berlayar · kembali '+s.seconds+' dtk'
  }else if(mode===3&&tackle.active){
   y=wave(x,z,t)+.84;p.set(x,y,z)
   const phase=tackle.data?.phase
   msg=tackle.tick(dt,held||pulse||!!e,beep,p,r,t,wave);pulse=false
   if(phase==='Ready'&&tackle.data?.phase==='Casting'&&!moored()&&Math.random()<.12+.16*ease(80,350,x)){
    capsize(beep);return evacuate(0,p,beep)
   }
  }
  else if(mode===5){
   r=clamp(r+d*dt*1.05,-1.26,1.26)
   tilt=clamp(tilt-f*dt*.52,-.35,.45)
   fov=clamp(fov-zoom*dt*26,8,50);msg='Teropong · '+(60/fov).toFixed(1)+'×'
  }else{
   if(mode===3&&home&&(Math.abs(d)>.15||Math.abs(f)>.15))home=false
   if(mode===3&&home){
    // Ikuti jalur laut, hindari mercusuar dan tunggu bila kapal pesiar melintas.
    const cross=(38*(x-104)-52*(z+28)>0)&&z< -22&&Math.abs((z-24)*38+52*(x-66))<9*distance()
    const detour=38*(z+28)+52*(x-104)>0
    const az=Math.atan2((cross?(detour?122:86):66)-x,(cross?(detour?0:-43):24)-z)
    const delta=Math.atan2(sin(az-r),cos(az-r))
    r+=clamp(delta,-dt*1.8,dt*1.8)
    const speed=Math.abs(delta)>.35||distance()<1.65?0:Math.min(18,distance()*1.26)
    velocity+=(speed-velocity)*Math.min(1,dt*3.8)
    if(moored()){home=false;velocity=0}
   }else{
    velocity+=((mode===4?29:18)*f-velocity)*Math.min(1,dt*3)
    r-=d*dt*(mode===4?1.95:1.35)
   }
   const X=clamp(x+sin(r)*velocity*dt,66,1066),Z=clamp(z+cos(r)*velocity*dt,-250,250)
   if(Math.hypot(X-104,Z+28)<6||!(s.age>=19)&&Math.hypot(X-s.x,Z-s.z)<15&&Math.hypot(X-s.x,Z-s.z)<=Math.hypot(x-s.x,z-s.z))velocity*=-.35
   else{x=X;z=Z}
   const surface=wave(x,z,t)+.84,old=y
   y+=heave*dt-9*dt*dt;heave-=18*dt
   if(y<=surface||mode===3||age<.15){
    y=surface;heave=dt>0?clamp((y-old)/dt,-7,8):0
    if(air>.32)best=Math.max(best,air)
    air=0
   }else air+=dt
   p.set(x,y,z)
   const edge=Math.min(1066-x,x-66,250-Math.abs(z))
   msg=(mode===3?'Speedboat':labels[mode-1])+' · '+Math.round(Math.abs(velocity)*3.6)+' km/j · '+(edge<5?'Batas laut · belok':air>.25?'Melayang '+air.toFixed(1)+' dtk':x<290?'Menuju ombak besar':best?'Rekor udara '+best.toFixed(1)+' dtk':'Ombak tinggi')
  }
  if(mode===3){
   bucketPose();boatButton()
   if(!tackle.active){
    if(moored())msg='Sudah bersandar · Turun untuk membawa ikan ke darat'
    else msg=(home?'Menuju dermaga':'Dermaga')+' · '+Math.ceil(distance())+' m · '+Math.round(Math.abs(velocity)*3.6)+' km/j'
   }
  }
  if([1,3,4].includes(mode)){
   camY+=((p.y)-camY)*(1-Math.exp(-dt*4))
   chart(p,s,mode===1?s.r+orbit:r)
  }
  $('seaTitle').textContent=(mode===3&&rented?'Rompi aktif · ':'')+msg
 }
 function camera(p){
  if(!mode)return null
  if(mode===7)return fittingCamera(age)
  if(mode===6)return market.camera()
  if(mode===5)return {x:58,y:2,z:stations[4],angle:PI/2+r,slope:tilt,fov}
  if(mode===3&&distress)return fishingRescueCamera(p)
  if(mode===3&&tackle.data)return tackle.camera()
  let a=r
  if(mode===1){
   const s=voyage(t),az=s.r+orbit
   if(s.age!==undefined)return rescueCamera(s,p)
   let dist=range
   // Dekat dinding kabin, pindahkan kamera ke mata agar pandangan tidak tertutup.
   for(let b=.1;b<=range;b+=.1){
    if(cabin(x-b*sin(orbit),z-b*cos(orbit),.16)){dist=b-.1;break}
   }
   hidden=first||dist<1.15
   if(hidden)return {x:p.x,y:p.y+1.64,z:p.z,angle:PI-az,slope:Math.tan(pitch),fov:76}
   const h=dist*cos(pitch)
   return {x:p.x-h*sin(az),y:p.y+1.35+Math.max(-.3,dist*sin(pitch)),z:p.z-h*cos(az),
    angle:PI-az,slope:Math.max(-.3,dist*sin(pitch))/h,fov:65}
  }
  const chase=8.4
  return {x:p.x-chase*sin(a),y:Math.max(camY+4.8,p.y+3.5,wave(p.x-chase*sin(a),p.z-chase*cos(a),t)+2.8),z:p.z-chase*cos(a),angle:PI-a,slope:.33}
 }
 function scenery(add,p){
  if(mode===7)figure(add,{x:50,y:.01,z:23.3,r:0,vest:true,fitting:age,o:{...(window.aruna.appearance||suit),back:0}},t)
  const ship=voyage(t)
  if(ship.age===undefined||ship.age<19)vessel(add,ship,night)
  if(ship.age!==undefined)rescueScene(add,ship,t)
  if(distress)fishingRescueScene(add,p)
  if(mode===3||mode===4||mode===1){
   function buoy(X,Z){
    if(Math.hypot(X-p.x,Z-p.z)>210)return
    const Y=wave(X,Z,t)
    add(X,Y+.48,Z,1.3,1.25,1.3,amber);add(X,Y+1.5,Z,.28,1.2,.28,white);add(X,Y+2.3,Z,.58,.48,.58,'#ff5738')
   }
   for(let j=0;j<=20;j++){buoy(66+50*j,-250);buoy(66+50*j,250)}
   for(let j=-4;j<=4;j++){buoy(1066,j*50);if(Math.abs(j)>2)buoy(66,j*50)}
   if(mode!==1&&Math.abs(velocity)>5)for(let i=0;i<14;i++)for(const side of [-1,1]){
    const d=1.4+i*.55,b=side*(.55+.29*d),X=x-d*sin(r)+b*cos(r),Z=z-d*cos(r)-b*sin(r)
    add(X,wave(X,Z,t)+.11,Z,.23,.16+.12*sin(i+t*10),.73,'#baf8f1',r-side*.25)
   }
  }
  for(const j of [2,3])add(57,.11,stations[j],5,.2,3.4,'#b08252')
  for(let i=0;i<2;i++){
   const walk=sin(t*.55+i*PI),z=-8+i*17+walk*5,rot=cos(t*.55+i*PI)>0?0:PI
   const pace=Math.min(1,Math.abs(cos(t*.55+i*PI))*2.75/.85)
   const phase=(5+(rot?-1:1)*walk*5)*PI/.76
   figure(add,{x:52,y:.01,z,r:rot,m:1,o:suit,dockWalker:true,phase,blend:pace},t)
   if(!rot)add(52,1,z+.58,.75,.69,.72,'#b97745')
   if(mode!==3+i)craft(add,3+i,65,.78+.08*sin(t*3),24+i*4,0)
  }
  figure(add,{x:57.6,y:.18,z:-19.82,r:-PI/2,o:{...suit,shirt:teal}},t)
  add(57,1,stations[4],.19,2,.19,blue);add(57,2,stations[4],1.2,.4,.42,blue)
  for(let j=0;j<5;j++){
   const h=fright?sin(PI*fright/5):0,X=56+h*10,Z=-24+j*.56,Y=.12+h*6
   add(X,Y,Z,.52,.23,.21,white)
   for(let side of [-1,1])add(X,Y+.12,Z+side*.28,.17,.07,.56,white,0,side*(h?.85*sin(t*14):.2))
  }
  for(let j=0;j<6;j++)add(104,1+j*2,-28,5-j*.37,2,5-j*.37,j%2?white:'#d9493a')
  add(104,12.5,-28,4,1,4,night?'#fff9af':blue)
  if(night)for(let j=1;j<10;j++)add(104+sin(t)*j*2,12.5,-28+cos(t)*j*2,.24,.24,1.98,'#ffe884',t)

 }
 function actor(add,q,m){
  // Penumpang speedboat selalu duduk. Nilai gerak 1 menandai rompi untuk rekan daring.
  if(m===3){q.vest=q.m===1;q.m=0;if(q.vest)q.o={...q.o,back:0}}
  if(m===3||m===4){craft(add,m,q.x,q.y,q.z,q.r,t);q.e='sit';q.seat=true;if(m===3&&tackle.data&&Math.hypot(q.x-x,q.z-z)<.01)q.rod=tackle.data.power}
  if(m===1){
   const event=accident(t)
   if(event&&event.age>=8.6){
    q.e=event.age<26?'wave':event.age>=29?'sit':''
    q.m=0
    if(event.age>=29)q.y+=.39
   }
  }
  if(m!==5)figure(add,q,t)
 }
 return {get closed(){return accident(t)?.remaining||0},look,toggleView,get hideSelf(){return mode===7||!!distress||mode===6||mode===1&&hidden},deckZoom(v){range=clamp(range+v,2,6)},start,stop,tick,camera,scenery,actor,labels,stations,
  anchor,drive,back,get mode(){return mode},get night(){return night},
  rent,get rentPrice(){return rentPrice()},get rented(){return rented},
  get money(){return money},get fish(){return fish},get walk(){return mode===3&&rented?1:walking},
  get r(){return mode===1?r+voyage(t).r:r},
  hold:v=>{held=v;if(v)pulse=true},zoom:v=>fov=clamp(fov-v,8,50)}
}
