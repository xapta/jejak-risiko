import * as T from '../../three.module.min.js'
import {traveller,motion} from '../../cakrawala.js'
import {trackData,LENGTH,SECONDS,gates} from './track.js'
const V=(...v)=>new T.Vector3(...v),{sin,cos,PI}=Math,tau=PI*2
const gold=0xffc657,blue=0x174868,ivory=0xffefcc,mint=0x20c6b0,red=0xe04b39
export const rides={
 3:{name:'Bianglala',detail:'30 m',x:-17,z:-18,duration:60},
 7:{name:'Paralayang',detail:'6 cincin',x:-7,z:-31,duration:36},
 8:{name:'Roller Coaster',detail:'2 km · 10 gerbang',x:49,z:0,duration:SECONDS}
}
function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
}
function make(parent,geometry,color,x,y,z,lit=false){
 const mesh=new T.Mesh(geometry,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,side:T.DoubleSide}))
 mesh.position.set(x,y,z);parent.add(mesh);return mesh
}
const box=(p,c,x,y,z,w,h,d)=>make(p,new T.BoxGeometry(w,h,d),c,x,y,z)
const hoop=(p,c,x,y,z,r,w)=>make(p,new T.TorusGeometry(r,w,7,80),c,x,y,z,true)
function rods(parent){
 const list=[],temp=new T.Object3D(),up=V(0,1,0)
 return {
  add(a,b,r,c){
   temp.position.lerpVectors(a,b,.5);temp.scale.set(r,a.distanceTo(b)+.018,r)
   temp.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
   temp.updateMatrix();list.push([temp.matrix.clone(),c])
  },
  build(){
   const g=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),list.length)
   const color=new T.Color()
   list.forEach(([m,c],i)=>{g.setMatrixAt(i,m);g.setColorAt(i,color.set(c))});parent.add(g)
   return g
  }
 }
}
function label(root,ride){
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=160
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#17394e';ctx.fillRect(0,0,768,160);ctx.strokeStyle='#ffda90';ctx.lineWidth=7;ctx.strokeRect(6,6,756,148)
 ctx.fillStyle='#aaffee';ctx.textAlign='center';ctx.font='bold 34px system-ui';ctx.fillText('✧   WAHANA   •   '+ride.detail.toUpperCase(),384,54)
 ctx.font='bold 65px Georgia';ctx.fillStyle='#fff2d4';ctx.fillText(ride.name,384,125)
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 const sign=new T.Sprite(new T.SpriteMaterial({map:tex}));sign.scale.set(4.4,.92,1)
 sign.position.set(ride.x,2.82,ride.z);root.add(sign)
 box(root,blue,ride.x,.1,ride.z,3,.15,1.8)
 return sign
}
function wheel(root){
 // Poros 15,2 m + radius 13,3 m + atap 1,5 m = 30 m.
 const base=group(root,-17,15.2,-21),rotor=group(base)
 for(let s of [-1,1]){
  const legs=rods(base)
  for(let t of [-1,1])legs.add(V(t*6,-15.2,s*2.4),V(0,0,s*1.5),.46,blue)
  legs.build()
  hoop(rotor,gold,0,0,s*1.1,13.3,.12)
  hoop(rotor,mint,0,0,s*1.1,12.7,.09)
 }
 const hub=make(base,new T.CylinderGeometry(1.5,1.5,4,20),red,0,0,0);hub.rotation.x=PI/2
 hoop(base,ivory,0,0,2.05,1.21,.12)
 const spokes=rods(rotor),cabins=[]
 for(let j=0;j<16;j++){
  const ang=j*tau/16,x=13.3*sin(ang),y=-13.3*cos(ang)
  for(let s of [-1,1]){
   spokes.add(V(0,0,s),V(x,y,s),.12,ivory)
   spokes.add(V(x,y,s),V(9*sin(ang+.39),-9*cos(ang+.39),s),.077,red)
  }
  const c=group(base,x,y),color=[red,mint,0xab4979,0xe39331][j%4]
  box(c,color,0,-.67,0,2.3,.61,1.76)
  box(c,color,0,1.42,0,2.46,.16,1.94)
  box(c,blue,0,-.22,-.36,1.97,.28,.69)
  for(let s of [-1,1])for(let t of [-1,1])box(c,gold,s*1.06,.53,t*.79,.068,1.82,.068)
  box(c,ivory,0,.06,.8,2.22,.06,.08)
  cabins.push(c)
 }
 spokes.build()
 box(base,0xad6943,0,-14.75,1.9,5,.9,2.45)
 return {cabins,step(t){
  rotor.rotation.z=t*tau/60
  cabins.forEach((c,i)=>{const a=t*tau/60+i*tau/16;c.position.set(13.3*sin(a),-13.3*cos(a),0)})
 }}
}
function coaster(root){
 const {P,D,sample,distanceAt,cues}=trackData(),at=d=>V(...sample(d)),axis=V(0,1,0)
 function frame(d){
  const center=at(d),forward=at(d+.65).sub(at(d-.65)).normalize()
  const right=axis.clone().cross(forward).normalize()
  const bend=at(d+10).add(at(d-10)).addScaledVector(center,-2).dot(right)
  right.applyAxisAngle(forward,-.83*Math.tanh(bend*.65))
  const up=forward.clone().cross(right)
  return {center,forward,right,up,rot:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(right,up,forward))}
 }
 const rails=rods(root),piers=rods(root)
 let previous
 for(let j=0;j<P.length;j++){
  const {center,right}=frame(D[j]),ends=[-1,1].map(s=>center.clone().addScaledVector(right,s*.69))
  if(previous)ends.forEach((e,i)=>rails.add(previous[i],e,.13,i?gold:red))
  if(j%2===0)rails.add(...ends,.14,blue)
  if(j%24===0){
   const floor=V(center.x,-3,center.z)
   const crossing=P.some(([x,y,z])=>y<center.y-3&&Math.hypot(x-center.x,z-center.z)<2.8)
   if(!crossing){
    piers.add(floor,center,.49,blue)
    for(let sign of [-1,1])piers.add(floor.clone().addScaledVector(right,sign*3),center.clone().addScaledVector(axis,-6),.21,0x427890)
   }
  }
 }
 const portals=gates.map(d=>{
  const f=frame(d),pos=f.center.clone().addScaledVector(f.up,1.46)
  const ring=hoop(root,gold,pos.x,pos.y,pos.z,2.74,.17)
  ring.quaternion.copy(f.rot)
  for(let j=1;j<=5;j++){
   const t=frame(d-j*4)
   for(let side of [-1,1]){
    const a=t.center.clone().addScaledVector(t.right,side*1.15)
    rails.add(a,a.clone().addScaledVector(t.up,.62),.21,j%2?gold:mint)
   }
  }
  return ring
 })
 Object.assign(frame,{distanceAt,cues,portals})
 rails.build();piers.build()
 const pos=at(0)
 box(root,blue,pos.x+3,pos.y-1,0,4,1.65,18)
 box(root,0x285362,pos.x+3,pos.y/2-1,0,2.8,pos.y,6)
 box(root,0xe05a35,pos.x+3,pos.y+3.5,0,5,.24,17)
 for(let j of [-1,1])box(root,gold,pos.x+4,pos.y+1.7,j*7,.25,3.5,.25)
 box(root,0x704538,56,.44,0,15,.65,2.9)
 // Danau dan pulau di luar kawasan pejalan kaki.
 make(root,new T.CylinderGeometry(413,413,1,80),0x338fa0,0,-1.3,0)
 const islands=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial(),340)
 const temp=new T.Object3D()
 for(let j=0;j<340;j++){
  const a=j*2.4,r=115+j*37%180
  temp.position.set(cos(a)*r,-2,sin(a)*r);temp.scale.set(8+j%15,4+j%9,6+j%19)
  temp.updateMatrix();islands.setMatrixAt(j,temp.matrix);islands.setColorAt(j,new T.Color([0x4b9464,0x93b65e,0x468675,0x76ac62][j%4]))
 }
 root.add(islands)
 return frame
}
function car(root,c){
 const g=group(root)
 box(g,c,0,.34,0,1.64,.42,2.13)
 box(g,blue,0,.82,-.59,1.44,.92,.21)
 box(g,c,0,.69,.88,1.59,.38,.27)
 for(let s of [-1,1]){
  box(g,gold,.76*s,.68,0,.1,.46,1.87)
  for(let t of [-1,1])make(g,new T.CylinderGeometry(.18,.18,.16,10),blue,.68*s,.21,t*.7).rotation.z=PI/2
 }
 box(g,ivory,0,.94,.17,1.51,.086,.12)
 return g
}
function wing(g){
 // Kolom kain dan riser ke kedua tangan.
 const wires=rods(g)
 for(let j=-8;j<=8;j++){
  const x=j*.48,h=5.35-.077*x*x
  const sail=make(g,new T.SphereGeometry(1,10,8),[0xf55b2b,0xffbb38,ivory,mint,blue][Math.floor(Math.abs(j)/2)],x,h,0)
  sail.scale.set(.38,.23,1.14-.028*x*x);sail.rotation.z=-.155*x
  if(j%2===0)for(let s of [-1,1])wires.add(V(Math.sign(j)*.34,1.32,0),V(x,h,s*.52),.014,ivory)
 }
 wires.build()
 box(g,blue,0,.55,-.1,.58,.38,.58)
}
const course=u=>V(-13.5+9*u+2*sin(u*PI*3),26.5*(1-u)+3*sin(PI*u),-35+79*u)
function flight(root){
 const rings=[]
 for(let j=1;j<=6;j++){
  const u=j/7,p=course(u),dx=[0,2.6,-2,3,-2.8,1.8,-1][j]
  const ring=hoop(root,gold,p.x+dx,p.y+1.16,p.z,1.85,.09)
  rings.push({ring,u,dx})
 }
 const p=course(1)
 hoop(root,mint,p.x,.18,p.z,2,.12).rotation.x=PI/2
 box(root,0xa5693e,-13.5,26.3,-35,4,.28,6)
 return rings
}
function release(g){
 g.removeFromParent()
 g.traverse(m=>{m.geometry?.dispose();m.material?.dispose();if(m.isInstancedMesh)m.dispose()})
}
const rideTime=()=>window.aruna?.clock??Date.now()/1000
export class Park{
 constructor(api){
  this.api=api;this.keys=new Set()
  const ui=document.createElement('div');document.body.append(ui);ui.id='parkHud'
  ui.innerHTML='<button hidden></button><div hidden><strong></strong><small></small><nav><button>◀ Kiri</button><button>Kanan ▶</button></nav><button>Kamera</button> <button>Turun</button></div>'
  this.ui=ui
  const [play,left,right,cam,exit]=ui.querySelectorAll('button')
  this.play=play;this.panel=ui.querySelector('div');this.nav=ui.querySelector('nav')
  this.title=ui.querySelector('strong');this.status=ui.querySelector('small')
  this.tap=document.createElement('button')
  this.tap.hidden=true;this.tap.onclick=()=>this.strike()
  this.nav.before(this.tap)
  this.tap.style.cssText='display:block;width:100%;margin:0 auto 9px;font-weight:bold'
  play.onclick=()=>this.start()
  exit.onclick=()=>this.stop()
  cam.onclick=()=>this.pov=!this.pov
  for(const [btn,k] of [[left,'a'],[right,'d']]){
   btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);this.keys.add(k)}
   btn.onlostpointercapture=btn.onpointercancel=btn.onpointerup=()=>this.keys.delete(k)
  }
  addEventListener('keydown',e=>{
   if(!this.active){
    if(e.key.toLowerCase()==='e'&&!e.repeat&&!play.hidden&&api.free()){e.stopImmediatePropagation();this.start()}
    return
   }
   e.stopImmediatePropagation()
   if(e.key==='Escape')this.stop()
   else if(e.key.toLowerCase()==='c'&&!e.repeat)cam.click()
   else if(e.code==='Space'){e.preventDefault();if(!e.repeat)this.strike()}
   else this.keys.add(e.key.toLowerCase())
  },true)
  addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()))
  addEventListener('blur',()=>this.keys.clear())
 }
 attach(scene,i){
  this.stop();this.play.hidden=true;this.zone=i;this.info=rides[i];this.people=new Map()
  if(!this.info)return
  this.root=group(scene);this.sign=label(this.root,this.info)
  if(i===3)this.wheel=wheel(this.root)
  if(i===7)this.rings=flight(this.root)
  if(i===8){
   this.frame=coaster(this.root)
   this.demo=car(this.root,red)
  }
  this.last=performance.now()
 }
 start(){
  if(!this.info||this.active)return
  this.api.release()
  this.active=true;this.play.hidden=true;this.panel.hidden=false;this.pov=false
  this.tap.hidden=this.zone!==8
  if(this.zone===8){
   this.next=0;this.combo=0;this.points=0;this.feedbackUntil=0
   this.frame.portals.forEach(o=>o.material.color.set(gold))
  }
  this.nav.hidden=this.zone!==7;this.hit=0
  this.title.textContent=this.info.name+' · '+this.info.detail
  this.packet={start:rideTime(),offset:0}
  document.body.classList.add('parkOn')
  if(this.zone===7)for(const r of this.rings){r.done=false;r.ring.material.color.set(gold)}
 }
 // Skor lokal opsional. Waktu kereta tetap sama untuk semua penonton.
 strike(){
  if(!this.active||this.zone!==8||this.next>=gates.length)return
  const t=rideTime()-this.packet.start,gap=this.frame.cues[this.next]-t
  if(gap>1.6||gap<-.18)return
  this.grade(t,gap>.46?0:Math.abs(gap)<=.15?2:1)
 }
 grade(t,rank){
  this.combo=rank?this.combo+1:0
  const pts=rank?rank*50+10*(this.combo-1):0
  this.points+=pts
  if(rank)this.hit++
  this.frame.portals[this.next++].material.color.set(rank?mint:red)
  this.feedback=rank?(rank===2?'Sempurna':'Tepat')+' +'+pts+' · Kombo '+this.combo:'Terlewat · Kombo putus'
  this.feedbackUntil=t+1.5
 }
 prompt(t){
  if(this.next<gates.length&&t>this.frame.cues[this.next]+.18)this.grade(t,0)
  const left=this.frame.cues[this.next]-t,ready=left<=.46
  this.tap.style.background=ready?'#ffcf69':'#102c41'
  this.tap.style.color=ready?'#112839':'#ffdfa0'
  this.tap.textContent=t<this.feedbackUntil?this.feedback:this.next===gates.length?'Finis · '+this.hit+'/10 gerbang':
   ready?'TEKAN SEKARANG · Spasi':'Gerbang '+(this.next+1)+' · '+left.toFixed(1)+' dtk · Tunggu emas'
 }
 stop(done=false){
  if(!this.active)return
  this.active=false;this.panel.hidden=true;this.keys.clear();this.packet=null
  document.body.classList.remove('parkOn');this.api.release()
  if(this.zone===7){
   for(const r of this.rings)r.ring.material.color.set(gold)
   if(done)this.api.land(-4.5,44)
  }
  if(this.zone===8){
   this.frame.portals.forEach(o=>o.material.color.set(gold))
   if(done)this.api.result('Finis 2 km · '+this.hit+'/10 gerbang · '+this.points+' poin')
   return
  }
  if(done)this.api.result(this.zone===7?'Mendarat · '+this.hit+' dari 6 cincin':this.info.name+' · Satu putaran selesai')
 }
 passenger(o){
  const g=group(this.root),seat=group(g)
  if(this.zone===8){
   const cars=[car(g,red),car(this.root,mint),car(this.root,red)]
   g.userData.trail=cars.slice(1)
   seat.position.set(0,.5,-.15)
  }
  if(this.zone===7)wing(g)
  if(this.zone===3)seat.position.set(0,-.12,-.2)
  const rig=traveller(seat,{...o,back:0})
  motion(rig,{x:0,y:0,z:0,e:'sit',r:0},0);rig.shadow.visible=false
  for(const {arm,elbow} of rig.arms){
   arm.rotation.x=this.zone===7?-2.26:-.74;elbow.rotation.x=-.67
  }
  return {g,rig}
 }
 update(cam,scene){
  if(!this.info)return
  const now=rideTime(),dt=Math.min(.1,(performance.now()-this.last)/1000)
  this.last=performance.now()
  const r=this.info,i=this.zone
  const near=Math.hypot(this.api.p.x-r.x,this.api.p.z-r.z)<4
  this.play.hidden=this.active||!near||!this.api.free()
  if(!this.play.hidden)this.play.textContent='[E] Naik '+r.name
  this.sign.visible=!this.active
  if(i===3)this.wheel.step(now%60)
  if(i===8)scene.fog.density=this.active?.0038:.0082
  const active=new Map(window.aruna?.parkPeers?.()||[])
  if(this.active)active.set('local',{park:this.packet,o:window.aruna.appearance})
  if(i===8){
   this.demo.visible=active.size===0
   if(this.demo.visible){let f=this.frame(now*24);this.demo.position.copy(f.center);this.demo.quaternion.copy(f.rot)}
  }
  for(const [id,rec] of this.people)if(!active.has(id)){
   for(const car of rec.g.userData.trail||[])release(car)
   release(rec.g);this.people.delete(id)
  }
  for(const [id,p] of active){
   const local=id==='local',q=p.park
   const t=Math.max(0,now-q.start),u=Math.min(1,t/r.duration)
   if(!this.people.has(id))this.people.set(id,this.passenger(p.o))
   const rec=this.people.get(id),{g,rig}=rec
   rig.root.visible=!local||!this.pov
   let eye,aim,txt
   if(i===3){
    const idx=((Math.round(-q.start*16/60)%16)+16)%16
    const c=this.wheel.cabins[idx]
    c.getWorldPosition(g.position)
    const pos=g.position
    eye=pos.clone().add(this.pov?V(0,1,.22):V(4.3,1.52,6.9))
    aim=pos.clone().add(this.pov?V(0,-2.4,10):V(0,.42,0))
    txt='Ketinggian kabin '+pos.y.toFixed(1)+' m'
   }else if(i===7){
    if(local){
     const steer=Number(this.keys.has('d')||this.keys.has('arrowright'))-Number(this.keys.has('a')||this.keys.has('arrowleft'))
     q.offset=Math.max(-4,Math.min(4,q.offset-dt*steer*3.8))
     for(const ring of this.rings)if(!ring.done&&u>=ring.u){
      ring.done=true;const ok=Math.abs(q.offset-ring.dx)<1.76
      if(ok)this.hit++
      ring.ring.material.color.set(ok?mint:red)
     }
    }
    rec.side=(rec.side??q.offset)+(q.offset-(rec.side??q.offset))*(1-Math.exp(-dt*13))
    g.position.copy(course(u));g.position.x+=rec.side*Math.min(1,(1-u)*9)
    g.rotation.z=-rec.side*.048
    eye=g.position.clone().add(this.pov?V(0,1.42,.4):V(0,3.65,-8.75))
    aim=g.position.clone().add(this.pov?V(0,-2,10):V(0,1.6,1))
    txt='Cincin '+this.hit+'/6 · A/D atau panah'
   }else{
    const d=this.frame.distanceAt(u)
    if(local)this.prompt(t)
    const f=this.frame(d)
    g.position.copy(f.center);g.quaternion.copy(f.rot)
    g.userData.trail.forEach((car,j)=>{const b=this.frame(d-(j+1)*2.34);car.position.copy(b.center);car.quaternion.copy(b.rot)})
    eye=this.frame(d-(this.pov?0:9)).center.addScaledVector(f.up,this.pov?1.91:3.66)
    aim=this.frame(d+(this.pov?9:2)).center.addScaledVector(f.up,1.34)
    txt=Math.floor(d).toLocaleString('id-ID')+' / '+LENGTH.toLocaleString('id-ID')+' m · '+this.points+' poin'
   }
   if(local){
    cam.position.copy(eye);cam.lookAt(aim);cam.fov=this.pov?76:cam.aspect<.8?68:55
    cam.updateProjectionMatrix();cam.updateMatrixWorld()
    this.status.textContent=txt+' · '+Math.ceil((1-u)*r.duration)+' dtk'
    if(u>=1)this.stop(true)
   }
  }
 }
}
