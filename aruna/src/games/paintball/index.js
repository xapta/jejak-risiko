import * as T from '../../../three.module.min.js'
import {traveller,motion} from '../../../cakrawala.js'
import {MiniGame,button,mesh,box} from '../../core/GameManager.js'
import {paintball,covers} from './rules.js'
const ink=[0x10f7ce,0xff526a],gold=0xffc34b,navy=0x10263d,altitude=.17
const ring=(g,c,x,y,z,r)=>{const o=mesh(g,new T.TorusGeometry(r,.058,6,40),c,x,y,z);o.rotation.x=Math.PI/2;return o}
// Jarak bebas sepanjang sinar di bidang arena. Ukuran sama dengan simulasi.
function clearance(x,z,dx,dz,max,pad){
 for(const [cx,cz,w,d] of covers){
  let lo=0,hi=max
  for(const [offset,dir,r] of [[cx-x,dx,w/2+pad],[cz-z,dz,d/2+pad]]){
   if(Math.abs(dir)<1e-6){if(Math.abs(offset)>r)hi=-1;continue}
   const a=(offset-r)/dir,b=(offset+r)/dir
   lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))
  }
  if(lo<=hi)max=lo
 }
 return max
}
// Bagian atas lantai kontainer berada di y = -0.28 + 0.82 / 2.
const deckY=.13-altitude
const soleMatrix=new T.Matrix4()
function plantFeet(unit,forward,side,pace,mix){
 const {body,legs}=unit.rig
 const standing=1-mix
 let lowest=Infinity
 body.updateMatrix()
 for(const {leg,knee,s} of legs){
  // Setiap setengah siklus, satu sepatu bertumpu dan yang lain melangkah.
  const u=(unit.phase/Math.PI+(s<0?1:0))%2
  const swing=Math.max(0,u-1)
  const reach=(u<1?.5-u:swing*swing*(3-2*swing)-.5)*pace*unit.step
  const lift=.19*pace*Math.sin(Math.PI*swing)**2
  const z=reach*forward,h=.79-.029*pace-.098*reach*reach-lift
  const x=reach*side
  const vertical=Math.hypot(h,x)
  const bend=Math.acos(T.MathUtils.clamp((vertical*vertical+z*z-.385**2-.405**2)/(2*.385*.405),-1,1))
  const hip=-Math.atan2(z,vertical)-Math.atan2(.405*Math.sin(bend),.385+.405*Math.cos(bend))
  leg.rotation.order='ZXY'
  leg.rotation.x=hip*standing+leg.rotation.x*mix
  leg.rotation.z+=Math.atan2(x,h)*standing
  knee.rotation.x=bend*standing+knee.rotation.x*mix
  leg.updateMatrix();knee.updateMatrix()
  const shoe=knee.children[0]
  shoe.updateMatrix()
  soleMatrix.copy(body.matrix).multiply(leg.matrix).multiply(knee.matrix).multiply(shoe.matrix)
  const e=soleMatrix.elements,v=shoe.geometry.attributes.position.array
  for(let k=0;k<v.length;k+=3)lowest=Math.min(lowest,e[1]*v[k]+e[5]*v[k+1]+e[9]*v[k+2]+e[13])
 }
 // Sesuaikan dengan sol terendah pada pose saat ini, tanpa menggeser titik simulasi.
 const correction=(.002-lowest)*(1-unit.crawl)
 body.position.y+=correction
 return correction
}
function field(game){
 const g=game.root;g.position.y=altitude
 for(const side of [-1,1])ring(g,ink[+(side>0)],7*side,.035,0,1.32)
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
  return {rig,hoop,halo,hp,tool,low:0,crawl:0,phase:0,height:1.25,step:.93,pace:0,forward:1,side:0}
 })
 game.pool=Array.from({length:28},()=>mesh(g,new T.SphereGeometry(.07,8,6),gold,0,0,0))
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
  window.addEventListener('blur',()=>{this.keys.clear();this.trigger=this.pulse=false;this.x=this.z=0},{signal})
  const c=document.getElementById('world')
  this.yaw=s.p[i].angle;this.manual=false;this.range=3;this.zoom=0;this.kick=0
  this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  this.ui.hud.classList.add('pbLive')
  const overlay=this.overlay=document.createElement('div')
  overlay.className='pbLens'
  overlay.innerHTML='<div class="pbSight"></div><div class="pbLife"></div>'
  this.ui.hud.append(overlay)
  this.pose=0
  const poses=document.createElement('div');poses.className='pbPoses';overlay.append(poses)
  this.stances=['Jongkok','Merangkak'].map((text,j)=>{
   const b=button(poses,text,()=>this.stance(j+1))
   b.setAttribute('aria-pressed','false');b.title=text+' · '+(j?'Z':'C')+' · Tekan lagi untuk berdiri'
   return b
  })
  this.lock=button(overlay,'Bidik otomatis',()=>this.toggleAim())
  this.lock.className='pbLock'
  this.ui.title.textContent=(i?'Merah':'Toska')+'  /  '+players[1-i].o.name
  c.addEventListener('pointerdown',e=>{
   if(this.finished||this.pointer!=null)return
   this.pointer=e.pointerId;c.setPointerCapture(e.pointerId);this.startX=this.prev=e.clientX
   if(e.pointerType==='mouse'&&e.button===0)this.click=this.pulse=true
  },{signal})
  c.addEventListener('pointermove',e=>{
   if(this.pointer!==e.pointerId)return
   if(!this.manual&&Math.abs(e.clientX-this.startX)<6)return
   if(!this.manual)this.toggleAim()
   this.yaw-=(e.clientX-this.prev)*3.3/Math.min(innerWidth,850);this.prev=e.clientX
  },{signal})
  c.addEventListener('lostpointercapture',e=>{
   if(this.pointer===e.pointerId){this.pointer=null;this.click=false}
  },{signal})
  window.addEventListener('blur',()=>{this.click=false;this.pointer=null},{signal})
 }
 stance(id){
  this.pose=this.pose===id?0:id
  this.dash=false
  this.stances.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(this.pose===i+1))
   b.textContent=this.pose===i+1?'Berdiri':i?'Merangkak':'Jongkok'
  })
 }
 toggleAim(){
  this.manual=!this.manual
  this.lock.textContent=this.manual?'Manual · Kunci lawan':'Bidik otomatis'
 }
 clearLens(){
  this.overlay?.remove();this.ui.hud.classList.remove('pbLive');this.ui.controls.classList.remove('pbRow')
 }
 cleanup(){this.clearLens();super.cleanup()}
 key(k){
  this.keys.add(k)
  if(k==='f')this.toggleAim()
  if(k==='c'||k==='z')this.stance(k==='c'?1:2)
  if(k==='shift'&&!this.pose)this.dash=true
  if(k==='r')this.reload=true
  if(k===' ')this.pulse=true
 }
 camera(aspect){
  const p=this.units[this.seat].rig.root.position,q=this.units[1-this.seat].rig.root.position
  const fx=Math.sin(this.yaw),fz=Math.cos(this.yaw),side=aspect<.85?.54:.84
  const back=(aspect<.85?3.55:2.95)-this.zoom*.48
  const dx=-fx*back-fz*side,dz=-fz*back+fx*side
  const len=Math.hypot(dx,dz)
  const safe=clearance(p.x,p.z,dx/len,dz/len,len,.18)
  this.range=Math.min(safe,this.range+(len-this.range)*this.smooth)
  const f=this.range/len
  const self=this.units[this.seat]
  self.rig.root.visible=this.range>1.22
  const dist=Math.max(1.1,Math.hypot(q.x-p.x,q.z-p.z))
  const reach=clearance(p.x,p.z,fx,fz,this.manual?9:dist,.09)
  this.overlay.classList.toggle('blocked',!this.manual&&reach<dist-.1)
  const bounce=this.reduced?0:this.kick*.045
  this.fov=(aspect<.85?69:56)-this.zoom*6+(this.reduced?0:this.kick*1.4)
  const y=self.height,other=this.units[1-this.seat].height
  const aimY=y+(other-y)*Math.min(1,reach/dist)
  return [[p.x+dx*f,altitude+y+.33+.68*f+bounce,p.z+dz*f],
   [p.x+fx*reach,altitude+aimY,p.z+fz*reach]]
 }
 control(now,p){
  const pressed=(a,b)=>+(this.keys.has(a)||this.keys.has(b))
  const right=this.x+pressed('d','arrowright')-pressed('a','arrowleft')
  const forward=-this.z+pressed('w','arrowup')-pressed('s','arrowdown')
  const fx=Math.sin(this.yaw),fz=Math.cos(this.yaw)
  const dx=forward*fx-right*fz,dz=forward*fz+right*fx
  const angle=this.manual?Math.atan2(fx,fz):null
  this.handleInput({dx,dz,angle,pose:this.pose,fire:!!(this.trigger||this.pulse||this.click||this.keys.has(' ')),dash:this.dash,reload:this.reload})
  this.dash=this.reload=this.pulse=false
  this.last=now
 }
 update(dt){
  if(this.finished)return
  const s=this.state,i=this.seat,now=this.manager.now(),p=s.p[i],q=s.p[1-i]
  this.smooth=1-Math.exp(-dt*9)
  if(!this.manual){
   const diff=Math.atan2(q.x-p.x,q.z-p.z)-this.yaw
   this.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*19))
  }
  this.zoom+=((this.trigger||this.click||this.keys.has(' ')?1:0)-this.zoom)*this.smooth
  this.kick=Math.max(0,this.kick-dt*6)
  if(p.next>now&&p.next!==this.shot){this.shot=p.next;this.kick=1}
  if(this.health>p.hp&&!this.reduced)this.overlay.animate?.([{boxShadow:'inset 0 0 100px #ff254aaf'},{boxShadow:'inset 0 0 0 transparent'}],{duration:360})
  this.health=p.hp
  const life=this.overlay.querySelector('.pbLife'),hp='♥ '.repeat(p.hp)+'  '+p.ammo+'/9'
  if(life.textContent!==hp)life.textContent=hp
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
   const unit=this.units[j],pose=j===i?this.pose:a.pose
   const prev=rig.root.position
   const snap=Math.hypot(a.x-prev.x,a.z-prev.z)>2.23
   const blend=snap?1:1-Math.exp(-dt*24)
   const x=T.MathUtils.lerp(prev.x,a.x,blend),z=T.MathUtils.lerp(prev.z,a.z,blend)
   const dx=x-prev.x,dz=z-prev.z,distance=snap?0:Math.hypot(dx,dz)
   const speed=distance/Math.max(.001,dt),smooth=1-Math.exp(-dt*24)
   unit.pace+=((Math.min(1,speed/(pose===2?1.55:pose===1?3:3.7)))-unit.pace)*smooth
   if(distance>.0001){
    const c=Math.cos(a.angle),f=Math.sin(a.angle)
    unit.forward+=((dx*f+dz*c)/distance-unit.forward)*smooth
    unit.side+=((dx*c-dz*f)/distance-unit.side)*smooth
   }
   const pace=unit.pace
   unit.step=pose===2?.65:pose===1?.76:.93
   unit.phase=(unit.phase+Math.PI*distance/(1.15*unit.step))%(Math.PI*2)
   motion(rig,{x,z,y:deckY,r:a.angle,m:0,scale:1.15},t)
   for(const {arm,elbow} of rig.arms){arm.rotation.x=-1.1;elbow.rotation.x=-.51}
   const ease=1-Math.exp(-dt*17)
   unit.low+=((pose===1?1:0)-unit.low)*ease
   unit.crawl+=((pose===2?1:0)-unit.crawl)*ease
   const {low,crawl}=unit,mix=low+crawl
   const stride=Math.sin(unit.phase)*pace
   const {body,head,legs,arms}=rig
   body.rotation.x=body.rotation.x*(1-mix)+.32*low+1.32*crawl
   body.position.y=body.position.y*(1-mix)+.53*low+.27*crawl-.87*mix*Math.cos(body.rotation.x)+.026*mix*Math.abs(stride)
   body.position.z=-.87*Math.sin(body.rotation.x)-.16*low-.34*crawl
   head.rotation.x-=.22*low+1.04*crawl
   for(const {leg,knee,s} of legs){
    leg.rotation.x=leg.rotation.x*(1-mix)+low*(-1.57+s*stride*.27)+crawl*(.08-s*stride*.16)
    knee.rotation.x=knee.rotation.x*(1-mix)+low*(1.77-s*stride*.28)+crawl*(.32+Math.max(0,s*stride)*.32)
    leg.rotation.z=s*(.13*low+.16*crawl)
   }
   for(const {arm,elbow,s} of arms){
    arm.rotation.x-=.32*low+crawl*(1.14+s*stride*.43)
    elbow.rotation.x-=crawl*(.55-s*stride*.24)
   }
   const correction=plantFeet(unit,unit.forward,unit.side,pace,mix)
   unit.height=1.25-.31*low-.81*crawl
   tool.position.y=correction-.47*low-1.04*crawl
   tool.position.z=.12*low+.29*crawl-(now<a.next-210?.16:0)
   hoop.position.set(x,deckY+.01,z);halo.position.set(x,deckY+.015,z);hoop.visible=j!==i;halo.visible=j!==i&&now<a.shield
   halo.material.color.set(now<a.shield?gold:0xffffff)
   hp.forEach((bar,n)=>{bar.visible=j!==i;bar.position.set(x-(n-1)*.32*Math.cos(this.yaw),2.25-.55*low-1.28*crawl,z+(n-1)*.32*Math.sin(this.yaw));bar.rotation.y=this.yaw;bar.scale.set(.72,.66,.32);bar.material.color.set(n<a.hp?ink[j]:navy)})
  })
  this.pool.forEach((o,j)=>{
   const b=s.balls[j];o.visible=!!b;if(!b)return
   o.position.set(b.x,b.y??1.25,b.z);o.material.color.set(ink[b.i]);o.material.emissive.set(ink[b.i])
  })
  this.stains.forEach((o,j)=>{
   const a=s.marks[j];o.visible=!!a;if(!a)return
   const pop=Math.max(0,1-(now-a.t)/230)
   o.position.set(a.x,.035+j*.00025+pop,a.z)
   o.scale.setScalar((a.hit?.66:.34)*(1+pop));o.material.color.set(ink[a.i])
  })
  const status=s.winner!==null?(s.winner<0?'Seri':s.winner===i?'Anda menang!':'Lawan menang')+' · '+s.score[i]+' – '+s.score[1-i]:
   now<s.at?'Bersiap · '+Math.ceil((s.at-now)/1000)+' · C jongkok / Z merangkak':
   'Anda '+s.score[i]+' – '+s.score[1-i]+' lawan  •  '+Math.ceil(Math.max(0,s.end-now)/1000)+' dtk  •  '+(p.boost>now?'3 arah '+Math.ceil((p.boost-now)/1000)+' dtk':p.shield>now?'Perisai':this.pickup.visible?'Rebut emas!':'Cat '+p.ammo+'/9')
  if(this.ui.status.textContent!==status)this.ui.status.textContent=status
  this.dodge.disabled=!!this.pose||p.dash>now
  this.clip.textContent=p.reload?'Mengisi…':'Isi · '+p.ammo
  if(s.winner!==null)this.clearLens()
 }
}
