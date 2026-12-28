import * as T from '../../../three.module.min.js'
import {traveller,motion} from '../../../cakrawala.js'
import {MiniGame,button,mesh,box} from '../../core/GameManager.js'
import {paintball,covers} from './rules.js'
const ink=[0x10f7ce,0xff526a],gold=0xffc34b,navy=0x10263d,altitude=39
const ring=(g,c,x,y,z,r)=>{const o=mesh(g,new T.TorusGeometry(r,.058,6,40),c,x,y,z);o.rotation.x=Math.PI/2;return o}
function field(game){
 const g=game.root;g.position.y=altitude
 box(g,navy,0,-.3,0,19,.56,17)
 for(let i=0;i<2;i++){
  const side=i?1:-1
  box(g,i?0x563148:0x135564,4.5*side,-.05,0,9,.1,16)
  box(g,ink[i],9.16*side,.15,0,.25,.46,16.6)
  for(let j=-1;j<=1;j+=2)box(g,ink[i],4.5*side,.15,j*8.15,9,.45,.24)
  ring(g,ink[i],7*side,.035,0,1.32)
 }
 for(let j=-7;j<=7;j++)box(g,0xbde9e3,0,.012,j,.055,.02,.55)
 for(const [x,z,w,d] of covers){
  box(g,navy,x,.75,z,w,1.5,d)
  box(g,ink[+(x>0)],x,1.46,z,w+.02,.12,d+.02)
  box(g,0x49708a,x,1.56,z,w-.15,.1,d-.15)
  box(g,0xffcf81,x,.35,z,w+.02,.11,d+.02)
 }
 ring(g,gold,0,.04,0,1.1)
 game.pickup=mesh(g,new T.OctahedronGeometry(.63),gold,0,1,0)
 game.pickup.material.emissive.set(0xae6100)
 game.units=game.players.map(({o},i)=>{
  const rig=traveller(g,{...o,shirt:i?'#ec435e':'#00a996',back:0})
  const hoop=ring(g,ink[i],0,.05,0,.79)
  const halo=ring(g,0xffffff,0,.06,0,1)
  const tool=new T.Group();rig.root.add(tool)
  box(tool,navy,-.17,1.29,.64,.24,.26,.9)
  box(tool,ink[i],-.17,1.29,1.06,.25,.27,.16)
  mesh(tool,new T.SphereGeometry(.19,10,8),ink[i],-.17,1.5,.55)
  const hp=[-1,0,1].map(j=>box(g,ink[i],0,2.45,0,.37,.15,.24))
  return {rig,hoop,halo,hp,tool}
 })
 game.pool=Array.from({length:28},()=>mesh(g,new T.SphereGeometry(.19,8,6),gold,0,0,0))
 game.stains=Array.from({length:32},()=>mesh(g,new T.CircleGeometry(1,9),gold,0,0,0))
 for(const o of game.stains)o.rotation.x=-Math.PI/2
}
export default class Paint extends MiniGame{
 constructor(){super(paintball)}
 start(s,i,players){
  super.start(s,i,players);field(this)
  this.keys=new Set();this.x=this.z=this.last=0
  const row=this.ui.controls,signal=this.events.signal
  row.classList.add('pbRow')
  const pad=document.createElement('div'),nub=document.createElement('i')
  pad.className='pbPad';row.append(pad);pad.append(nub)
  const drag=e=>{
   const b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,z=e.clientY-b.top-b.height/2
   const r=Math.max(16,Math.hypot(x,z))
   this.x=x/r;this.z=z/r
   nub.style.transform='translate('+this.x*b.width*.28+'px,'+this.z*b.width*.28+'px)'
  }
  pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);drag(e)}
  pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))drag(e)}
  pad.onlostpointercapture=()=>{this.x=this.z=0;nub.style.transform=''}
  this.dodge=button(row,'Elak',()=>this.dash=true)
  this.clip=button(row,'Isi',()=>this.reload=true)
  const shoot=button(row,'Tembak',()=>{})
  shoot.className='pbFire'
  shoot.onpointerdown=e=>{shoot.setPointerCapture(e.pointerId);this.trigger=this.pulse=true}
  shoot.onlostpointercapture=()=>this.trigger=false
  window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()),{signal})
  window.addEventListener('blur',()=>{this.keys.clear();this.trigger=this.pulse=false;this.cursor=null;this.x=this.z=0},{signal})
  const c=document.getElementById('world')
  const aim=e=>{
   const b=c.getBoundingClientRect()
   this.cursor=new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height)
  }
  c.addEventListener('pointerdown',e=>{if(this.finished)return;c.setPointerCapture(e.pointerId);aim(e);this.click=this.pulse=true},{signal})
  c.addEventListener('pointermove',e=>{if(this.click)aim(e)},{signal})
  c.addEventListener('lostpointercapture',()=>{this.click=false;if(!this.pulse)this.cursor=null},{signal})
  this.ray=new T.Raycaster();this.plane=new T.Plane(new T.Vector3(0,1,0),-altitude-1.2)
  this.ui.title.textContent='Paintball  /  '+(i?'Anda merah':'Anda toska')+' vs '+players[1-i].o.name
 }
 cleanup(){this.ui.controls.classList.remove('pbRow');super.cleanup()}
 key(k){
  this.keys.add(k)
  if(k==='shift')this.dash=true
  if(k==='r')this.reload=true
  if(k===' ')this.pulse=true
 }
 camera(aspect){
  const d=Math.max(innerHeight<510?39:32,27/aspect)
  return [[0,altitude+.87*d,.49*d],[0,altitude,0]]
 }
 control(now,p){
  const pressed=(a,b)=>+(this.keys.has(a)||this.keys.has(b))
  const dx=this.x+pressed('d','arrowright')-pressed('a','arrowleft')
  const dz=this.z+pressed('s','arrowdown')-pressed('w','arrowup')
  let angle=null
  if(this.cursor){
   this.ray.setFromCamera(this.cursor,this.manager.camera)
   const v=this.ray.ray.intersectPlane(this.plane,new T.Vector3())
   if(v){this.root.worldToLocal(v);angle=Math.atan2(v.x-p.x,v.z-p.z)}
  }
  this.handleInput({dx,dz,angle,fire:!!(this.trigger||this.pulse||this.click||this.keys.has(' ')),dash:this.dash,reload:this.reload})
  this.dash=this.reload=this.pulse=false
  if(!this.click)this.cursor=null
  this.last=now
 }
 update(dt){
  if(this.finished)return
  const s=this.state,i=this.seat,now=this.manager.now(),p=s.p[i],q=s.p[1-i]
  if(now>=s.at&&s.winner===null&&now-this.last>=52)this.control(now,p)
  if(!this.manager.network&&now>=s.at){
   if(!this.brain||now>=this.brain){
    this.engine.input(s,1,this.engine.bot(s,now),now);this.brain=now+160
   }
   this.engine.update(s,now)
  }
  const t=now/1000
  this.pickup.visible=now>=s.power
  this.pickup.position.y=1+.23*Math.sin(t*4);this.pickup.rotation.y=t*3
  s.p.forEach((a,j)=>{
   const {rig,hoop,halo,hp,tool}=this.units[j]
   const blend=rig.root.position.distanceToSquared(new T.Vector3(a.x,0,a.z))>5?1:1-Math.exp(-dt*24)
   const x=T.MathUtils.lerp(rig.root.position.x,a.x,blend),z=T.MathUtils.lerp(rig.root.position.z,a.z,blend)
   motion(rig,{x,z,r:a.angle,m:a.dx||a.dz?2:0,scale:1.15},t)
   for(const {arm,elbow} of rig.arms){arm.rotation.x=-1.1;elbow.rotation.x=-.51}
   tool.position.z=now<a.next-210?-.16:0
   hoop.position.set(x,.06,z);halo.position.set(x,.08,z);halo.visible=now<a.shield||j===i
   halo.material.color.set(now<a.shield?gold:0xffffff)
   hp.forEach((bar,n)=>{bar.position.set(x+(n-1)*.43,2.6,z);bar.material.color.set(n<a.hp?ink[j]:navy)})
  })
  this.pool.forEach((o,j)=>{
   const b=s.balls[j];o.visible=!!b;if(!b)return
   o.position.set(b.x,1.25,b.z);o.material.color.set(ink[b.i]);o.material.emissive.set(ink[b.i])
  })
  this.stains.forEach((o,j)=>{
   const a=s.marks[j];o.visible=!!a;if(!a)return
   const pop=Math.max(0,1-(now-a.t)/230)
   o.position.set(a.x,.035+j*.00025+pop,a.z)
   o.scale.setScalar((a.hit?.66:.34)*(1+pop));o.material.color.set(ink[a.i])
  })
  const status=s.winner!==null?(s.winner<0?'Seri':s.winner===i?'Anda menang!':'Lawan menang')+' · '+s.score[i]+' – '+s.score[1-i]:
   now<s.at?'Bersiap · '+Math.ceil((s.at-now)/1000)+' · Tahan Tembak untuk bidik otomatis':
   'Anda '+s.score[i]+' – '+s.score[1-i]+' lawan  •  '+Math.ceil(Math.max(0,s.end-now)/1000)+' dtk  •  '+(p.boost>now?'3 arah '+Math.ceil((p.boost-now)/1000)+' dtk':p.shield>now?'Perisai':this.pickup.visible?'Rebut emas!':'Cat '+p.ammo+'/9')
  if(this.ui.status.textContent!==status)this.ui.status.textContent=status
  this.dodge.disabled=p.dash>now
  this.clip.textContent=p.reload?'Mengisi…':'Isi · '+p.ammo
  if(s.winner!==null) this.ui.controls.classList.remove('pbRow')
 }
}
