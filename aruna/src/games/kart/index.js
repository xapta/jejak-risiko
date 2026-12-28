import * as T from '../../../three.module.min.js'
const {sin,cos,PI,abs,min,max}=Math,V=(...a)=>new T.Vector3(...a)
const clamp=(v,a,b)=>max(a,min(b,v)),L=2000,lap=s=>((s%L)+L)%L
const pink=0xff7394,ink=0x16233a,white=0xfff7e6,red=0xed394c,mint=0x13dac3
// Parameter jarak mengikuti garis tengah 3D, termasuk beda tinggi.
function route(){
 const curve=new T.CatmullRomCurve3([
 [0,4,0],[0,10,-115],[52,16,-168],[150,19,-160],[200,12,-110],
 [145,6,-70],[89,3,-24],[142,0,23],[238,6,-30],[279,15,-158],
 [375,24,-194],[425,18,-122],[378,12,-42],[422,5,56],[384,2,137],
 [311,7,119],[282,13,54],[227,16,89],[184,12,178],[95,5,200],
 [29,0,165],[0,1,95]].map(a=>V(...a)),true)
 curve.arcLengthDivisions=10000
 const points=curve.getSpacedPoints(L*2)
 let length=0
 for(let i=1;i<points.length;i++)length+=points[i].distanceTo(points[i-1])
 points.forEach(p=>p.multiplyScalar(L/length))
 function center(s){let i=lap(s)*2,j=Math.floor(i);return points[j].clone().lerp(points[j+1],i-j)}
 function frame(s){
  const f=center(s+1).sub(center(s-1)).normalize(),r=V(-f.z,0,f.x).normalize()
  return {p:center(s),f,r,u:r.clone().cross(f),yaw:Math.atan2(f.x,-f.z)}
 }
 const at=(s,x=0,y=0)=>{let a=frame(s);return a.p.addScaledVector(a.r,x).addScaledVector(a.u,y)}
 const bends=Array.from({length:L},(_,i)=>{
  let d=frame(i+4).yaw-frame(i-4).yaw
  return Math.atan2(sin(d),cos(d))/8
 })
 const bend=s=>bends[Math.floor(lap(s))]
 const limits=bends.map((_,i)=>{
  let speed=34
  for(let d=0;d<=72;d+=3)speed=min(speed,Math.sqrt(11/(abs(bend(i+d))+.001)+21*d))
  return speed
 })
 return {frame,at,center,bend,limit:s=>limits[Math.floor(lap(s))]}
}
function makeWorld(track){
 const scene=new T.Scene(),sky=0xb4e5ff
 scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,.007)
 scene.add(new T.HemisphereLight(0xfffaff,0xffdfc5,1.95))
 const sun=new T.DirectionalLight(0xffedce,2.12);sun.position.set(-60,105,34);scene.add(sun)
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,14,10),wheel=new T.CylinderGeometry(1,1,1,16)
 const mats=new Map()
 function mesh(parent,geo,c,x,y,z,w,h,d){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.74}))
  const m=new T.Mesh(geo,mats.get(c));m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
 }
 const {at,frame}=track
 // Ruban jalan, garis batas, kerb, pagar dan lereng dalam satu mesh.
 const pos=[],colors=[],col=new T.Color()
 function strip(a,b,c,d,color){
  col.set(color)
  for(let q of [a,b,c,a,c,d]){pos.push(q.x,q.y,q.z);colors.push(col.r,col.g,col.b)}
 }
 const profile=[[-23,-25],[-16,-1],[-6.6,0],[-6.6,.74],[-6.32,.74],[-6.32,0],[-5.7,0],[-5,0],[-4.85,0],[4.85,0],[5,0],[5.7,0],[6.32,0],[6.32,.74],[6.6,.74],[6.6,0],[16,-1],[23,-25]]
 let previous
 for(let i=0;i<=L;i++){
  const a=frame(i),row=profile.map(([x,y])=>a.p.clone().addScaledVector(a.r,x).addScaledVector(a.u,y))
  const kerb=i%6<3?red:white,bar=i%12<6?ink:pink
  const palette=[0x54895a,0x92c661,bar,bar,bar,0x739e53,kerb,white,i%9===0?0x474e59:0x464d58,white,kerb,0x739e53,bar,bar,bar,0x92c661,0x54895a]
  if(previous)palette.forEach((c,j)=>strip(previous[j],row[j],row[j+1],previous[j+1],c))
  previous=row
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 scene.add(new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))
 mesh(scene,cube,0x76a969,150,-16,0,1400,2,1400)
 const bins=new Map(),dummy=new T.Object3D()
 function batch(g,c,p,w,h,d,yaw=0){
  dummy.position.copy(p);dummy.scale.set(w,h,d);dummy.rotation.set(0,yaw,0);dummy.updateMatrix()
  if(!bins.has(g))bins.set(g,[])
  bins.get(g).push([dummy.matrix.clone(),new T.Color(c)])
 }
 const crown=new T.IcosahedronGeometry(1,1)
 for(let i=0;i<L;i+=10)for(const side of [-1,1]){
  const x=side*(10+2*sin(i*1.24)),height=4.5+sin(i*7+side)
  if(i%50!==0){
   batch(cube,0x633d46,at(i,x,height/2-.6),.55,height+1,.55)
   for(let j=-1;j<=1;j++)batch(crown,[0xff94b2,0xffced4,0xf77da3][j+1],at(i+j*1.7,x+cos(i+j),height+1-abs(j)),2.7,2.1,2.55)
  }
  batch(crown,0x568f58,at(i,side*14,0),4,2.4,7)
  if(i%40===0)batch(crown,0x689e94,V(180+360*sin(i),-24,360*cos(i)),54,65+25*sin(i*2),54)
 }
 for(let i=0;i<2;i++)for(let j=0;j<20;j++)batch(cube,(i+j)%2?white:ink,at(i*.5,j*.5-4.75,.02),.5,.035,.5)
 function banner(s,text,bg,width,height,offset,y){
  let cv=document.createElement('canvas');cv.width=768;cv.height=Math.round(768*height/width)
  const ctx=cv.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,768,cv.height)
  ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 '+Math.round(cv.height*.68)+'px sans-serif';ctx.fillText(text,384,cv.height*.52,724)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
  const obj=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}))
  obj.position.copy(at(s,offset,y));obj.rotation.y=-frame(s).yaw;scene.add(obj)
 }
 for(const side of [-1,1])batch(cube,ink,at(0,side*5.9,2.7),.58,5.4,.58)
 banner(0,'SAKURA   /   KART GP','#b81f52',12.4,1.48,0,4.85)
 for(let i=20;i<L;i+=20){
  const k=track.bend(i+6)
  if(abs(k)>.018)banner(i,k>0?'❯ ❯ ❯':'❮ ❮ ❮','#16233a',3.2,1.05,-Math.sign(k)*6.1,1.45)
 }
 for(let i=1;i<4;i++)banner(i*500,i*500+' m','#126860',3,1.2,-6.45,1.7)
 for(const [g,list] of bins){
  const m=new T.InstancedMesh(g,new T.MeshLambertMaterial(),list.length)
  list.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)});scene.add(m)
 }
 function kart(color){
  const root=new T.Group();scene.add(root)
  const box=(...args)=>mesh(root,cube,...args),oval=(...args)=>mesh(root,sphere,...args)
  oval(0x30333d,0,.018,0,.89,.014,1.18)
  box(ink,0,.18,0,1.18,.16,1.88);box(color,0,.31,-.9,1.52,.22,.28)
  box(color,0,.39,-.6,.52,.22,.55);box(ink,0,.28,.91,1.52,.22,.14)
  box(color,0,.58,.78,1.4,.11,.32);box(ink,0,.53,.42,.65,.65,.15)
  const brake=box(0x9d2531,0,.35,.99,.76,.09,.04)
  brake.material=brake.material.clone()
  const fronts=[]
  for(let side of [-1,1]){
   box(color,side*.61,.29,0,.31,.28,.7);box(white,side*.61,.44,0,.12,.025,.68)
   box(ink,side*.49,.46,.78,.09,.3,.09)
   for(let end of [-1,1]){
    const hub=new T.Group();hub.position.set(.68*side,.23,end*.64);root.add(hub)
    if(end<0)fronts.push(hub)
    mesh(hub,wheel,0x131421,0,0,0,.228,.29,.228).rotation.z=PI/2
    mesh(hub,wheel,0x97a4b4,side*.146,0,0,.115,.016,.115).rotation.z=PI/2
   }
   oval(color,side*.275,.63,-.075,.1,.11,.32).rotation.x=-.25
   oval(ink,side*.235,.685,-.36,.105,.105,.107)
  }
  oval(color,0,.63,.15,.294,.37,.24);oval(white,0,.99,.105,.254,.262,.25)
  oval(ink,0,1,-.018,.266,.13,.197);oval(color,0,1.01,.11,.076,.27,.253)
  return {root,fronts,brake}
 }
 return {scene,kart}
}
const clock=t=>Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0')
export function race(exit){
 const track=route(),{scene,kart}=makeWorld(track),cam=new T.PerspectiveCamera(60,1,.08,480)
 const ui=document.createElement('div');ui.id='kartRace'
 ui.innerHTML=`<style>
 body.karting> :not(#world):not(#kartRace){visibility:hidden!important}
 #kartRace{position:fixed;inset:0;z-index:2147483646;font:700 15px system-ui;color:white;touch-action:none;background:linear-gradient(#10203b77,transparent 24%,transparent 76%,#08112966)}
 #kartRace *{touch-action:none;box-sizing:border-box}
 #kartRace button,#kartRace .glassKart{background:#101d34e8;border:1px solid #ffffff50;color:white;border-radius:17px;padding:11px 15px;font:inherit}
 #kartRace button{cursor:pointer;min-height:44px;margin:2px}
 #kartRace button.down,#kartRace button.go{background:#6df1cf;color:#102338}
 #kartRace .rank{position:absolute;top:14px;left:12px;font-variant-numeric:tabular-nums}
 #kartRace b{font-size:22px;color:#ffbbce}
 #kartRace .pause{position:absolute;right:14px;top:12px}
 #kartRace .speed{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap}
 #kartRace .speed b{color:#82f2da;font-size:28px}
 #kartRace .notice{position:absolute;left:50%;top:25%;transform:translateX(-50%);text-align:center;background:#121c32dd;border-radius:26px;padding:9px 16px;white-space:nowrap}
 #kartRace .notice:empty{display:none}
 #kartRace canvas{position:absolute;right:9px;top:68px;width:clamp(94px,15vw,165px);height:auto;background:#0a15296e;border-radius:20px}
 #kartRace .pedals,#kartRace .arrows{position:absolute;bottom:max(14px,env(safe-area-inset-bottom));display:flex;gap:2px}
 #kartRace .pedals{right:9px}#kartRace .arrows{left:9px}
 #kartRace .drive{height:clamp(60px,10vw,86px);width:clamp(55px,9vw,88px);padding:0;font-size:17px}
 #kartRace [data-k=w]{background:#097860de}#kartRace [data-k=s]{background:#ac2349de}
 #kartRace .drive.down{background:#fff;color:#101d34}
 #kartRace .sheet{position:absolute;inset:0;display:grid;place-items:center;background:#0712277d}
 #kartRace .sheet[hidden]{display:none}
 #kartRace article{width:min(410px,92vw);max-height:92dvh;overflow:auto;text-align:center;padding:24px!important}
 #kartRace h2{font-size:28px;margin:10px 0;color:white}
 #kartRace p{font:500 15px/1.5 system-ui;color:#dae6f8}
 @media(max-width:550px){#kartRace .speed{bottom:94px;font-size:12px;padding:6px 13px}#kartRace .speed b{font-size:21px}#kartRace .notice{top:28%}}
 </style>
 <div class="rank glassKart"></div><button class="pause">Ⅱ　Jeda</button><canvas width="320" height="280"></canvas>
 <div class="speed glassKart"></div><div class="notice"></div>
 <div class="arrows"><button class="drive" data-k="a" aria-label="Kiri">◀</button><button class="drive" data-k="d" aria-label="Kanan">▶</button></div>
 <div class="pedals"><button class="drive" data-k="s">Rem</button><button class="drive" data-k="w">Gas</button></div>
 <div class="sheet"><article class="glassKart"></article></div>`
 document.body.append(ui);document.body.classList.add('karting')
 const find=s=>ui.querySelector(s),sheet=find('.sheet'),card=find('article'),ctx=find('canvas').getContext('2d')
 const cars=[mint,red,0xfab935,0x7351dd,0x248bea,0xe763b7].map((color,i)=>({...kart(color),i,color}))
 const me=cars[0],keys=new Set(),touch=new Map(),abort=new AbortController(),signal=abort.signal
 let paused=true,time=0,steer=0,slip=0,hit=0,best=0,ended=false,lastUI=-10
 try{best=Number(localStorage.sakuraKartBest)||0}catch{}
 function clear(){keys.clear();touch.clear();ui.querySelectorAll('.down').forEach(b=>b.classList.remove('down'))}
 const down=k=>keys.has(k)||[...touch.values()].includes(k)
 // Suara putaran mesin dibuat lokal saat pemain menekan tombol mulai.
 let audio,motor,gain
 function ignition(){
  try{
   if(!audio){
    audio=new AudioContext();motor=audio.createOscillator();gain=audio.createGain()
    const low=audio.createBiquadFilter();low.frequency.value=420
    gain.gain.value=0;motor.type='sawtooth';motor.connect(low).connect(gain).connect(audio.destination);motor.start()
   }
   audio.resume().catch(()=>{})
  }catch{}
 }
 function dialog(title,text,label,action){
  if(gain)gain.gain.setTargetAtTime(0,audio.currentTime,.03)

  paused=true;clear();sheet.hidden=false
  card.innerHTML='<small>TAMAN SAKURA　 /　 2.000 M</small><h2>'+title+'</h2><p>'+text+'</p><button class="go">'+label+'</button><button class="out">Kembali ke taman</button>'
  find('.go').onclick=()=>{ignition();sheet.hidden=true;paused=false;action()}
  find('.out').onclick=()=>{audio?.close();abort.abort();ui.remove();document.body.classList.remove('karting')
   const resources=new Set()
   scene.traverse(o=>{if(o.geometry)resources.add(o.geometry);if(o.material){resources.add(o.material);if(o.material.map)resources.add(o.material.map)}if(o.isInstancedMesh)resources.add(o)})
   resources.forEach(r=>r.dispose());exit()}
 }
 function reset(){
  cars.forEach((a,i)=>Object.assign(a,{s:i?12-2.6*(i-1):0,x:i%2?-1.75:1.75,v:0,finish:0}))
  time=-3;steer=slip=hit=0;lastUI=-10;ended=false
 }
 reset()
 dialog('Sakura Kart GP','Satu putaran melawan 5 pembalap AI. Kendalikan gokart hijau toska. Gunakan WASD, tombol arah, atau tahan tombol di layar. Rem sebelum tikungan tajam.'+(best?'<br>Rekor pribadi　'+clock(best):''),'Mulai balapan',reset)
 function pause(){if(!paused)dialog('Jeda',clock(max(0,time))+'　·　'+Math.floor(me.s)+' m','Lanjutkan',()=>{})}
 find('.pause').onclick=pause
 window.addEventListener('blur',pause,{signal})
 for(const type of ['keydown','keyup'])window.addEventListener(type,e=>{
  const k=({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}[e.key]||e.key.toLowerCase())
  e.stopImmediatePropagation()
  if(k==='escape'&&!e.repeat&&type==='keydown')pause()
  if(!'wasd'.includes(k)||paused)return
  e.preventDefault();if(type==='keydown')keys.add(k);else keys.delete(k)
 },{capture:true,signal})
 for(const b of ui.querySelectorAll('.drive')){
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch.set(e.pointerId,b.dataset.k);b.classList.add('down')}
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{touch.delete(e.pointerId);b.classList.remove('down')}
  b.oncontextmenu=e=>e.preventDefault()
 }
 const rank=()=>1+cars.slice(1).filter(a=>a.finish||a.s>me.s).length
 function step(dt){
  time+=dt;if(time<0)return
  hit=max(0,hit-dt)
  steer+=((Number(down('d'))-Number(down('a')))-steer)*(1-Math.exp(-9*dt))
  for(const a of cars){
   if(a.finish)continue
   const bot=a!==me,k=track.bend(a.s),grade=track.frame(a.s).f.y,limit=track.limit(a.s)
   const target=limit*(1.01-a.i*.042)
   const brake=bot?a.v>target+.3:down('s'),gas=bot?a.v<target:down('w')
   const force=brake?-14:gas?(bot?6.9-a.i*.35:8.1):-.68
   a.v=clamp(a.v+(force-.0062*a.v*a.v-grade*9.81)*dt,0,35)
   if(bot){
    let line=sin(a.s*.027+a.i*4)*1.05+(a.i%2?-1.68:1.68)
    const ahead=cars.find(b=>b!==a&&!b.finish&&b.s>a.s&&b.s-a.s<7&&abs(b.x-a.x)<1.65)
    if(ahead)line=ahead.x>0?-2.6:2.6
    a.x+=clamp(line-a.x,-3,3)*dt
   }else{
    // Bantuan mengikuti arah lintasan. Gaya lateral berlebih melempar kart keluar tikungan.
    const drift=k*a.v*a.v
    slip+=(steer*min(6.9,a.v*.48)-drift*.19-Math.sign(drift)*max(0,abs(drift)-12)*.34-slip)*dt*5
    a.x+=slip*dt
    if(abs(a.x)>4.9)a.v*=Math.exp(-.65*dt)
    if(abs(a.x)>5.45){a.x=Math.sign(a.x)*5.38;a.v*=.68;slip*=-.3;hit=.55}
   }
   a.brake.material.emissive.setHex(brake?0xff2424:0)
   let advance=a.v*dt/max(.8,1-k*a.x)
   for(const b of cars)if(a!==b&&!b.finish&&abs(a.x-b.x)<1.6&&abs(a.s-b.s)<2.16+advance){
    if(b.s>a.s){advance=min(advance,max(0,b.s-a.s-2.13));a.v=min(a.v,b.v)}
    a.x=clamp(a.x+(a.x>=b.x?1:-1)*3*dt,-5.4,5.4)
   }
   a.s+=advance
   if(a.s>=L){a.finish=time;a.s=L}
  }
  if(me.finish){
   ended=true
   const record=!best||time<best
   if(record){best=time;try{localStorage.sakuraKartBest=String(time)}catch{}}
   dialog('Finis · Posisi '+rank()+' / 6','Waktu　'+clock(time)+'<br>'+(record?'Rekor pribadi baru':'Rekor pribadi')+'　'+clock(best),'Balap lagi',reset)
  }
 }
 const samples=Array.from({length:500},(_,i)=>track.center(i*4))
 const span=(field)=>[min(...samples.map(p=>p[field])),max(...samples.map(p=>p[field]))]
 const [xl,xh]=span('x'),[zl,zh]=span('z'),scale=min(272/(xh-xl),232/(zh-zl))
 const project=p=>[160+(p.x-(xh+xl)/2)*scale,140+(p.z-(zh+zl)/2)*scale]
 const path=new Path2D()
 for(let s=0;s<=L;s+=4){const p=track.center(s);path.lineTo(...project(p))}
 function hud(){
  const speed=Math.round(me.v*3.6),limit=Math.floor(track.limit(me.s)*3.6)
  find('.rank').innerHTML='<b>P'+rank()+' / 6</b>　'+clock(max(0,time))+'<br>'+Math.floor(me.s)+' / 2.000 m'
  find('.speed').innerHTML='<b>'+speed+'</b> km/jam'
  find('.notice').textContent=time<0?Math.ceil(-time):time<.8?'MULAI!':hit?'Terkena pembatas':speed>limit+4?'REM　↓　'+limit+' km/jam':abs(track.bend(me.s+24))>.019?(track.bend(me.s+24)>0?'Tikungan kanan　❯':'❮　Tikungan kiri'):''
  ctx.clearRect(0,0,320,280);ctx.strokeStyle='#d6ecff';ctx.lineWidth=7;ctx.stroke(path)
  for(const a of [...cars].reverse()){
   const p=track.center(a.s);ctx.beginPath();ctx.arc(...project(p),a===me?13:8,0,2*PI)
   ctx.fillStyle=a===me?'#42ffe0':'#ff608c';ctx.fill();ctx.strokeStyle='#101e34';ctx.lineWidth=3;ctx.stroke()
  }
 }
 return function renderRace(renderer,dt){
  if(!paused)for(let left=dt;left>0&&!ended;left-=1/90)step(min(left,1/90))
  for(const a of cars){
   const {p,r,u,f}=track.frame(a.s)
   a.root.visible=!a.finish||a===me
   a.root.position.copy(p).addScaledVector(r,a.x)
   a.root.up.copy(u);a.root.lookAt(a.root.position.clone().sub(f))
   a.root.rotateY(-(a===me?slip*.023:0))
   for(const h of a.fronts)h.rotation.y=a===me?-steer*.4:0
  }
  const portrait=innerWidth<innerHeight
  cam.position.copy(track.at(me.s-(portrait?6:4.8),me.x*.91,portrait?3.55:2.55))
  cam.lookAt(track.at(me.s+6,me.x*.67,.42));cam.aspect=innerWidth/innerHeight
  cam.fov=(portrait?68:55)+me.v*.29;cam.updateProjectionMatrix()
  if(lastUI===-10||time-lastUI>.05||ended){hud();lastUI=time}
  if(!paused&&gain){
   motor.frequency.setTargetAtTime(48+me.v*4.6+(down('w')?14:0),audio.currentTime,.05)
   gain.gain.setTargetAtTime(down('w')?.062:.024,audio.currentTime,.05)
  }
  renderer.render(scene,cam)
 }
}
