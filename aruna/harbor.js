// Bab VI. Semua posisi dalam meter, +X mengarah ke laut.
import {figure} from './figures.js'
const {sin,cos,PI}=Math,clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const labels=['Kapal pesiar','Memancing','Speedboat','Jet ski','Teropong','Kios Pak Bahari']
const stations=[0,-24,24,28,-29,-19]
const suit={skin:'#b87948',shirt:'#ee9227',hair:1,face:0,pants:'#173455',shoes:'#273246'}
const blue='#113a58',white='#fff6de',teal='#18a297',amber='#ffae36'
export function voyage(t){
 const phase=t%64,moored=phase<12
 const a=moored?0:(phase-12)*PI/26
 return {x:74-7*cos(a)+6*(1-cos(a)),z:29*sin(a),r:Math.atan2(13*sin(a),29*cos(a)),moored,seconds:Math.ceil((moored?12:64)-phase)}
}
function local(add,x,y,z,r){
 return (u,v,w,l,h,d,c,b=0,pitch=0,roll=0)=>add(x+u*cos(r)+w*sin(r),y+v,z-u*sin(r)+w*cos(r),l,h,d,c,b+r,pitch,roll)
}
function vessel(add,s,night){
 const box=local(add,s.x,0,s.z,s.r)
 box(0,1,0,10,2,25,blue);box(0,1.98,0,10.2,.18,25.2,'#ce7140')
 box(0,2.23,0,10.4,.38,25.3,white);box(0,2.46,0,9.9,.16,24.9,'#d3a775')
 for(let i=0;i<3;i++){
  box(0,3.64+2*i,-5,9-i,2,13-i*2,white)
  box(0,4+2*i,-5,9.12-i,.73,13.12-i*2,'#245c76')
  for(let j=-3;j<=3;j++)box(j,4+2*i,1.6-i,.1,.74,.1,white)
 }
 for(let j of [-7,-3]){
  box(0,9.7,j,2.2,2.5,2.2,'#df503c');box(0,11,j,2.4,.6,2.4,blue)
 }
 for(let d of [-1,1]){
  for(let j=-10;j<=11;j+=2){
   box(d*4.99,1.37,j,.16,.43,.62,night?'#ffe699':teal)
   box(d*4.86,3,j,.11,1,.11,white)
   if(night)box(d*4.86,3.56,j,.2,.22,.22,'#fff6a2')
  }
  box(d*4.86,3.45,0,.12,.12,24,white)
  box(d*4.63,5.3,-5,.83,.72,8,'#f37839')
 }
 box(0,3.45,12,.12+9.6,.12,.12,white)
 if(s.moored)add(60.5,1.33,4,7,.18,2.3,'#b78356',0,0,.32)
}
export function craft(add,m,x,y,z,r){
 const b=local(add,x,y,z,r),jet=m===4
 b(0,-.45,0,jet?1.2:2.25,.52,jet?3:5,jet?'#ed4355':white)
 b(0,-.23,0,jet?1:2,.19,jet?2.8:4.9,jet?amber:teal)
 b(0,-.06,-.36,.83,.3,1.58,blue)
 b(0,.15,.95,jet?.78:1.75,.6,.32,'#43839f')
 b(0,.42,.55,.97,.11,.12,blue)
}
export function harbor(){
 const $=id=>document.getElementById(id)
 let mode=0,age=0,r=0,velocity=0,phase='',stress=0,take=0,held=false,wait=0,tilt=-.09,fov=30
 let x=0,z=0,y=0,t=0,night=false,walking=0,fish=[],money=0,fright=0
 try{let a=JSON.parse(localStorage.getItem('aruna.port'));if(Array.isArray(a?.fish)&&Number.isSafeInteger(a.money)){
 fish=a.fish.filter(v=>v&&['Kembung','Kakap','Tuna'].includes(v.name)&&['Biasa','Langka','Legendaris'].includes(v.rarity)&&Number.isFinite(v.kg)&&Number.isSafeInteger(v.value));money=a.money}}catch{}
 const save=()=>{try{localStorage.setItem('aruna.port',JSON.stringify({fish,money}))}catch{}}
 const value=()=>fish.reduce((sum,a)=>sum+a.value,0)
 function sell(){
  let paid=value();money+=paid;fish=[];save();return paid
 }
 function stop(){
  if(!mode)return
  mode=0;held=false;$('seaHUD').hidden=true;$('mask').hidden=true
  document.body.classList.remove('atSea','angler','scopeMode')
 }
 function start(n){
  stop();mode=n+1;age=0;velocity=0;r=0;fov=30;tilt=-.09
  lastDown=false;walking=0;x=n===0?0:n===1?58:72;z=n===0?6:stations[n];y=0
  if(n===2||n===3){let s=voyage(t);if(Math.hypot(x-s.x,z-s.z)<17){x=90;z=48}}
  phase='Casting';wait=2+Math.random()*3;stress=.38;take=0
  $('seaHUD').hidden=false;$('mask').hidden=n!==4
  $('reel').hidden=n!==1;$('gauge').hidden=n!==1
  $('optics').hidden=n!==4
  document.body.classList.add('atSea')
  if(n===1)document.body.classList.add('angler')
  if(n===4)document.body.classList.add('scopeMode')
  if(n===0)$('seaFade').animate?.([{opacity:1},{opacity:0}],{duration:600})
 }
 function fishing(dt,down,beep){
  const change=s=>{age=0;phase=s}
  let msg='Melempar kail…'
  if(phase==='Casting'&&age>.7)change('Waiting')
  if(phase==='Waiting'){
   msg='Tunggu pelampung bergerak'
   if(age>wait){change('Bite');beep(890)}
  }
  if(phase==='Bite'){
   msg='Ikan menyambar! Tarik sekarang'
   if(down&&!lastDown)change('Reeling')
   else if(age>2)change('Lost')
  }
  if(phase==='Reeling'){
   stress+=dt*((down?.45:-.32)+.11*sin(age*4))
   take=clamp(take+dt*(down&&stress>.22&&stress<.82?.4:-.035),0,1)
   msg='Tahan dan lepas • jaga di hijau · '+Math.round(take*100)+'%'
   if(stress>=1||stress<=0||age>25)change('Lost')
   else if(take>=1){
    const k=Math.random(),[name,rarity,rate]=k<.65?['Kembung','Biasa',15]:k<.93?['Kakap','Langka',35]:['Tuna','Legendaris',90]
    const kg=+(Math.random()*2+.35).toFixed(2)
    fish.push({name,rarity,kg,value:Math.round(rate*kg)});save();beep(1050);change('Caught')
   }
  }
  if(phase==='Caught'){let a=fish.at(-1);msg=a.name+' · '+a.rarity+' · '+a.kg+' kg · '+a.value+' koin'}
  if(phase==='Lost')msg=stress>=1?'Tali putus':'Ikan lepas'
  if(['Lost','Caught'].includes(phase)){
   $('reel').textContent='Lempar lagi'
   if(down&&!lastDown&&age>.4){change('Casting');wait=2+Math.random()*3;stress=.38;take=0}
  }else $('reel').textContent='Tarik · E'
  $('gauge').firstElementChild.style.left=clamp(stress*100,0,99)+'%'
  lastDown=down
  return msg
 }
 let lastDown=false
 function tick(clock,dt,p,controls,beep){
  t=clock;night=t%160>95
  if(Math.hypot(p.x-56,p.z+24)<4)fright=5
  fright=Math.max(0,fright-dt)
  if(!mode)return
  age+=dt
  const {f,d,e,zoom}=controls
  let msg='',s=voyage(t)
  if(mode===1){
   r+=d*dt*2
   x=clamp(x+sin(r)*f*dt*4,-4.35,4.35);z=clamp(z+cos(r)*f*dt*4,2.45,11.4)
   p.set(s.x+x*cos(s.r)+z*sin(s.r),2.56,s.z-x*sin(s.r)+z*cos(s.r))
   walking=f
   msg=s.moored?'Bersandar · berangkat '+s.seconds+' dtk':'Berlayar · kembali '+s.seconds+' dtk'
  }else if(mode===2)msg=fishing(dt,held||!!e,beep)
  else if(mode===5){
   r=clamp(r+d*dt*1.05,-1.26,1.26)
   tilt=clamp(tilt-f*dt*.52,-.35,.45)
   fov=clamp(fov-zoom*dt*26,8,50);msg='Teropong · '+(60/fov).toFixed(1)+'×'
  }else{
   velocity+=((mode===4?16:11)*f-velocity)*Math.min(1,dt*3)
   r+=d*dt*(mode===4?2.15:1.4)
   let X=clamp(x+sin(r)*velocity*dt,66,118),Z=clamp(z+cos(r)*velocity*dt,-62,62)
   if(Math.hypot(X-s.x,Z-s.z)>15||Math.hypot(X-s.x,Z-s.z)>Math.hypot(x-s.x,z-s.z)){x=X;z=Z}else velocity*=-.45
   y=.84+.11*sin(3*t+x*.25);p.set(x,y,z)
   msg=labels[mode-1]+' · '+Math.round(Math.abs(velocity)*3.6)+' km/j'
  }
  $('seaTitle').textContent=msg
 }
 function camera(p){
  if(!mode)return null
  if(mode===5)return {x:58,y:2,z:-29,angle:PI/2+r,slope:tilt,fov}
  if(mode===2)return {x:53,y:3.6,z:-16,angle:.70,slope:.27}
  let a=mode===1?r+voyage(t).r:r
  if(mode===1){let s=voyage(t);return {x:p.x+7*cos(s.r),y:7.35,z:p.z-7*sin(s.r),angle:s.r-PI/2,slope:.49}}
  const range=7.8
  return {x:p.x-range*sin(a),y:p.y+(mode===1?3.1:4.3),z:p.z-range*cos(a),angle:PI-a,slope:.33}
 }
 function scenery(add,p){
  vessel(add,voyage(t),night)
  for(let j=0;j<6;j++)add(57,.11,stations[j],5,.2,3.4,'#b08252')
  for(let i=0;i<2;i++){
   const walk=sin(t*.55+i*PI),z=-8+i*17+walk*5,rot=cos(t*.55+i*PI)>0?0:PI
   figure(add,{x:52,y:0,z,r:rot,m:1,o:suit},t)
   if(!rot)add(52,1,z+.58,.75,.69,.72,'#b97745')
   if(mode!==3+i)craft(add,3+i,65,.78+.08*sin(t*3),24+i*4,0)
  }
  figure(add,{x:52,y:.2,z:-19,r:-PI/2,o:{...suit,shirt:teal}},t)
  add(57,1,-29,.19,2,.19,blue);add(57,2,-29,1.2,.4,.42,blue)
  for(let j=0;j<5;j++){
   const h=fright?sin(PI*fright/5):0,X=56+h*10,Z=-24+j*.56,Y=.42+h*6
   add(X,Y,Z,.52,.23,.21,white)
   for(let side of [-1,1])add(X,Y+.12,Z+side*.28,.17,.07,.56,white,0,side*(h?.85*sin(t*14):.2))
  }
  for(let j=0;j<6;j++)add(104,1+j*2,-28,5-j*.37,2,5-j*.37,j%2?white:'#d9493a')
  add(104,12.5,-28,4,1,4,night?'#fff9af':blue)
  if(night)for(let j=1;j<10;j++)add(104+sin(t)*j*2,12.5,-28+cos(t)*j*2,.24,.24,1.98,'#ffe884',t)
  if(mode===2){
   let f=phase==='Casting'?clamp(age/.7,0,1):phase==='Reeling'?1-take:1
   let h=phase==='Bite'?.22*sin(25*t):.07*sin(3*t)
   add(59.05,1.62,-24,2.5,.064,.064,blue,0,0,.51)
   for(let j=0;j<=22;j++)add(60.1+6*f*j/22,2.23+(h-2.1)*j/22,-24,.115,.045,.045,white)
   add(60.1+6*f,.16+h,-24,.24,.31,.24,'#ff4924')
  }
 }
 function actor(add,q,m){
  if(m===3||m===4){craft(add,m,q.x,q.y,q.z,q.r);q.e='sit';q.seat=true}
  if(m!==5)figure(add,q,t)
 }
 return {start,stop,tick,camera,scenery,actor,sell,value,labels,stations,
  get phase(){return phase},get mode(){return mode},get night(){return night},
  get money(){return money},get fish(){return fish},get walk(){return walking},
  get r(){return mode===1?r+voyage(t).r:mode===2?PI/2:r},
  hold:v=>held=v,zoom:v=>fov=clamp(fov-v,8,50)}
}
