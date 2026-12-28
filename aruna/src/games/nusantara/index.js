import * as T from '../../../three.module.min.js'
import {traveller,motion} from '../../../cakrawala.js'
import {MiniGame,button,mesh,box} from '../../core/GameManager.js'
import {engineN,beat,rhythms,tactics,sight,movesN} from './rules.js'
const {sin,cos,PI}=Math,green=0x18ae97,red=0xf06546,gold=0xffcc67,blue=0x183956,cream=0xffefc6,wood=0x925032
const sat=x=>Math.min(1,Math.max(0,x)),lanes=['Kiri','Tengah','Kanan']
const signal=['Padi','Kopi','Batik','Rotan']
const angles={gundu:'Sentil gundu',kemiri:'Benturkan kemiri',ketapel:'Lepaskan',gatrik:'Pukul kayu',layang:'Tarik benang'}
const races=['karung','batok','bakiak','engklek']
function ball(g,c,x,y,z,r){return mesh(g,new T.SphereGeometry(r,14,9),c,x,y,z)}
function pole(g,c,x,y,z,h,r=.046){return mesh(g,new T.CylinderGeometry(r,r,h,10),c,x,y,z)}
function hoop(g,c,x,y,z,r){return mesh(g,new T.TorusGeometry(r,.036,6,36),c,x,y,z)}
function labels(s){
 const k=s.key
 if(k==='suit'&&!s.round)return ['Telapak','Punggung']
 if(s.family==='aim')return ['Kunci arah']
 if(s.family==='balance')return ['← Kiri','Kanan →']
 return rhythms[k]||tactics[k]||(k==='bisik'?signal:k==='umpet'?['Pohon','Batu','Semak']:lanes)
}
function duelHint(s,i){
 const k=s.key
 if(k==='suit')return s.round?'Batu mengalahkan gunting · pilih suit':'Hompimpa · sisi berbeda dari dua lainnya menang'
 if(tactics[k])return 'Pilihan 2 menang atas 1, 3 atas 2, dan 1 atas 3'
 return (s.round%2===i?
  ({sodor:'Terobos penjaga',umpet:'Bersembunyi',naga:'Lolos dari gerbang'}):
  ({sodor:'Tutup jalur',umpet:'Cari lawan',naga:'Tangkap ekor naga'}))[k]
}
function boardScene(game){
 const root=game.root
 box(root,wood,0,.12,0,4.3,.23,4.3)
 const squares=[]
 for(let j=0;j<25;j++){
  const x=(j%5-2)*.8,z=(Math.floor(j/5)-2)*.8
  const tile=box(root,cream,x,.25,z,.77,.08,.77)
  const chip=pole(root,green,x,.385,z,.17,.295)
  const rim=hoop(root,gold,x,.48,z,.206);rim.rotation.x=PI/2
  for(const o of [tile,chip,rim])o.userData.cell=j
  squares.push({tile,chip,rim})
 }
 game.cells=squares
 const canvas=document.getElementById('world'),ray=new T.Raycaster()
 canvas.addEventListener('pointerdown',e=>{
  const rect=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},game.manager.camera)
  const hit=ray.intersectObjects(squares.flatMap(c=>[c.tile,c.chip,c.rim].filter(x=>x.visible)),false)[0]
  if(hit)game.select(hit.object.userData.cell)
 },{signal:game.events.signal})
}
function arena(game){
 const {root,state:s}=game,k=s.key
 if(k==='dam')return boardScene(game)
 const floor=k==='bantal'?0x369db4:0x185565
 box(root,floor,0,.1,0,7.65,.16,5.65)
 for(let d of [-1,1]){
  box(root,gold,0,.19,d*2.69,7.46,.025,.05)
  box(root,gold,d*3.69,.19,0,.05,.025,5.42)
  box(root,d<0?green:red,d*1.72,.19,0,3.31,.014,5.26)
 }
 if(k==='bantal'||k==='dorong')box(root,wood,0,.3,0,5,.3,.54)
 if(k==='dorong')game.beam=box(root,gold,0,1.37,.24,2.92,.09,.09)
 if(k==='sodor'||k==='naga')for(let x of [-2,0,2]){
  box(root,cream,x,.22,0,.045,.03,4.6)
  if(k==='naga'){pole(root,wood,x-.76,1.3,-.95,2.3);box(root,gold,x,2.43,-.95,1.6,.09,.1)}
 }
 if(k==='umpet'){
  pole(root,wood,-2,1,-1,1.6,.15);ball(root,green,-2,2,-1,.82)
  mesh(root,new T.IcosahedronGeometry(.8,0),0x899da1,0,.77,-1)
  for(let j=-1;j<=1;j++)ball(root,0x73a943,2+j*.41,.54,-1,.51)
 }
 if(k==='benteng')for(let x of [-3,3]){
  pole(root,wood,x,1.05,-.5,2.1);box(root,x<0?green:red,x+.32,1.98,-.5,.64,.39,.08)
 }
 if(k==='takraw'){box(root,cream,0,.98,0,.04,1.55,3.6);box(root,blue,0,1.78,0,.08,.07,3.6)}
 if(k==='tali'||k==='karet'){
  game.line=box(root,gold,0,.75,0,6.5,.065,.07)
  for(let x of [-3.2,3.2])pole(root,wood,x,1.1,0,1.96)
 }
 if(s.family==='memory'){
  game.lights=labels(s).map((_,j,a)=>{
   const x=(j-(a.length-1)*.5)*1.52
   pole(root,wood,x,.6,.93,.82,.39)
   return ball(root,gold,x,1.1,.93,.31)
  })
 }
 if(s.family==='aim'){
  box(root,blue,0,1.86,-1.92,6.6,3.34,.16)
  game.target=hoop(root,gold,0,1,-1.79,.36)
  game.dot=ball(root,gold,0,1,-1.79,.09)
  game.sight=hoop(root,cream,0,1,-1.57,.17)
 }
 game.people=game.players.map(({o},i)=>{
  const dir=i?1:-1,c=i?red:green
  const mount=new T.Group();root.add(mount)
  const rig=traveller(mount,{...o,back:0})
  const gear=new T.Group();mount.add(gear)
  const prop=new T.Group();root.add(prop)
  let friend
  if(k==='karung')mesh(gear,new T.CylinderGeometry(.42,.29,.81,12),0xe1b574,0,.43,0)
  if(k==='pinang'){
   pole(root,wood,dir*1.6,2.3,-.33,4.4,.096)
   for(let n=0;n<6;n++)box(root,n%2?gold:red,dir*1.6+.53*cos(n*PI/3),4.38,-.33+.53*sin(n*PI/3),.35,.3,.35)
  }
  if(k==='egrang')for(let a of [-1,1])pole(gear,gold,.27*a,.05,0,2.23)
  if(k==='bambu')box(gear,gold,0,1.1,.4,2.91,.115,.14)
  if(k==='bakiak'||k==='naga'){
   friend=traveller(mount,{...o,shirt:i?'#e0a342':'#116a98',hair:1,back:0})
   if(k==='bakiak')for(let a of [-1,1])box(gear,wood,a*.135,0,-.36,.22,.12,1.47)
  }
  if(k==='batok')for(let a of [-1,1])ball(gear,wood,a*.155,-.05,0,.14)
  if(k==='engklek')for(let j=0;j<8;j++){
   for(const x of (j%3===2?[-.29,.29]:[0]))box(root,j%2?gold:cream,1.65*dir+x,.211,-1.85+j*.5,.52,.027,.455)
  }
  if(k==='gasing'){
   mesh(prop,new T.ConeGeometry(.38,.62,12),i?gold:blue,0,0,0).rotation.z=PI
   pole(prop,c,0,.33,0,.16,.38);pole(prop,wood,0,.53,0,.28,.068)
   box(prop,cream,0,.43,.15,.12,.025,.35)
  }
  if(k==='yoyo'){for(let a of [-1,1])pole(prop,i?gold:blue,0,0,.05*a,.08,.135).rotation.x=PI/2}
  if(k==='bantal')box(gear,cream,0,1.31,.81,.43,.36,.8)
  if(k==='bekel')for(let j=0;j<6;j++)mesh(root,new T.OctahedronGeometry(.091),gold,1.6*dir+j*.18-.44,.33,.87)
  if(k==='ketapel'){
   pole(gear,wood,0,1,.49,.51)
   for(let a of [-1,1])pole(gear,wood,a*.085,1.35,.49,.31).rotation.z=-a*.56
  }
  if(k==='gatrik')box(prop,wood,0,0,0,.47,.083,.083)
  if(k==='layang'){
   const kite=box(prop,i?red:green,0,0,0,.53,.53,.045);kite.rotation.z=PI/4
   box(prop,gold,0,-.53,0,.05,.46,.04)
  }
  if(['takraw','bekel','kemiri','ketapel','gundu'].includes(k))ball(prop,k==='kemiri'?wood:i?red:gold,0,0,0,k==='takraw'?.18:.124)
  const thread=['yoyo','layang'].includes(k)?box(root,cream,0,0,0,.016,.016,1):null
  const base=hoop(root,i?0xffc078:0x80fff2,0,.252,0,.48);base.rotation.x=PI/2
  return {mount,rig,gear,prop,friend,thread,base,dir}
 })
}
function animate(game,now){
 const {state:s,seat,people}=game,k=s.key,f=s.family,t=now/1000
 const u=sat((now-s.at)/s.duration),jump=Math.max(0,sin((u-.42)*PI*2.2))
 if(game.line){game.line.position.y=k==='karet'?.29+s.round*.054:1.25-1.07*cos((u-.64)*2*PI);game.line.position.z=1.11*sin((u-.64)*2*PI)}
 if(game.beam)game.beam.position.x=(s.score[0]-s.score[1])*.06
 if(f==='memory')game.lights.forEach((o,j)=>{
  const lit=now<s.ready?s.path[Math.floor((now-s.at)/670)]===j:s.pick[seat]?.at(-1)===j
  o.material.color.set(lit?gold:blue);o.position.y=lit?1.43:1.1
 })
 if(f==='aim'){
  const cursor=sight(s,now),p=s.pick[seat]||[]
  game.target.position.set(s.target[0]*2.5,1.89+s.target[1]*1.22,-1.79)
  game.dot.position.copy(game.target.position)
  game.sight.position.set((p[0]??cursor[0])*2.5,1.89+(p[1]??cursor[1])*1.22,-1.56)
 }
 people.forEach(({mount,rig,gear,prop,friend,thread,base,dir},i)=>{
  const action=s.pick?.[i],landed=s.gain?.[i]>0
  let x=dir*1.62,z=0,y=.23,r=0,stride=0,lean=0
  if(races.includes(k)){
   z=1.72-s.score[i]*.032;r=PI;stride=jump*.62
   if(k==='batok')y+=.14
  }
  if(['karung','engklek','tali','karet'].includes(k))y+=jump*(landed?.96:.53)
  if(k==='pinang'){y+=s.score[i]*.023;r=PI;stride=sin(t*7)*.53}
  if(f==='balance'){
   const p=s.units[i];lean=-p.x*.67;y+=k==='egrang'?1.12:0
   if(p.stun>now)lean=.96
   z=1.27-p.progress*.116
  }
  if(f==='memory'){z=-1.3;x=dir*2.2}
  if(f==='duel'){
   if(['sodor','naga','umpet'].includes(k)){
    x=s.hold&&action!=null?(action-1)*2:dir*1.8
    z=i===s.round%2?(s.hold&&landed?-1.85:1.05):-.25
    r=i===s.round%2?PI:0
    if(k==='umpet'&&s.hold&&i===s.round%2)z=-1.33
   }else{
    r=-dir*PI/2
    if(k==='dorong'||k==='bantal'){x=dir*1.08+(s.score[0]-s.score[1])*.064;y=.47;lean=s.hold&&!landed?.36:0}
    if(k==='benteng'&&s.hold&&landed){x=-dir*2.7;stride=sin(t*10)}
   }
  }
  if(f==='aim'){
   x=dir*2.72;z=1.68;r=PI
   const hit=action?.length===2
   if(!hit)prop.userData.launch=0
   else prop.userData.launch ||=now
   const q=hit?sat((now-prop.userData.launch)/460):0
   prop.position.set(x*(1-q)+(action?.[0]||0)*2.5*q,1.2*(1-q)+(1.89+(action?.[1]||0)*1.22)*q+sin(q*PI)*.76,1.26-q*2.9)
   if(k==='gatrik')prop.rotation.z=q*PI*4
  }
  if(k==='gasing'){prop.position.set(x,.55,1);prop.rotation.y=t*(landed?23:7);prop.rotation.z=.16*sin(t*7)}
  if(k==='yoyo')prop.position.set(x-.43,.62+.78*(.5+.5*cos((s.round+u)*PI)),.32)
  if(k==='takraw'||k==='bekel')prop.position.set(x-.32,.47+Math.abs(sin((u-.64)*PI))*(k==='takraw'?2.35:1.14),.47)
  if(thread){
   const start=new T.Vector3(x-.35,1.33,z+.15)
   thread.position.lerpVectors(start,prop.position,.5);thread.scale.z=start.distanceTo(prop.position);thread.lookAt(prop.position)
  }
  mount.position.set(x,y,z);mount.rotation.set(0,r,lean)
  base.position.x=x;base.position.z=z
  motion(rig,{x:0,z:0,y:0,r:0,stride,air:jump>.4&&k==='karung',e:s.hold&&landed?'cheer':''},t)
  if(friend)motion(friend,{x:0,z:-.78,y:0,r:0,stride},t)
  if(['pinang','egrang','bantal','dorong','bambu','ketapel','yoyo'].includes(k))for(const {arm,elbow} of rig.arms){arm.rotation.x=-.87;elbow.rotation.x=-.68}
 })
}

export function pluginFor(post){
 return class extends MiniGame{
  constructor(){super(engineN(post))}
  start(s,seat,players){
   super.start(s,seat,players)
   this.picked=-1
   this.root.position.y=15
   arena(this)
   if(!this.cells){
    this.track=document.createElement('div')
    this.track.className='festTrack'
    this.track.innerHTML='<i></i><b></b>'
    this.ui.controls.append(this.track)
   }
  }
  camera(aspect){
   if(this.cells)return [[0,15+Math.max(9,6/aspect),.08],[0,15,0]]
   const race=races.includes(post.key)||post.key==='egrang'
   const h=post.key==='pinang'?2.26:1.36
   return [[0,15+(race?5:3.2),Math.max(8.2,9.3/aspect)],[0,15+h,0]]
  }
  send(n,to){
   const s=this.state
   this.handleInput({n,to,round:s.round,rev:s.rev})
  }
  key(k){
   const n=({' ':0,a:0,d:1,arrowleft:0,arrowright:1})[k]??(Number(k)-1)
   this.buttons?.[n]?.click()
  }
  select(n){
   const s=this.state
   if(this.finished||s.turn!==this.seat||this.manager.now()<s.at)return
   const moves=movesN(s.board,s.turn)
   if(moves.some(([a,b])=>a===this.picked&&b===n)){
    this.send(this.picked,n);this.picked=-1
   }else this.picked=moves.some(([a])=>a===n)?n:-1
  }
  board(s,i){
   const moves=s.turn===i?movesN(s.board,i):[]
   this.cells.forEach(({chip,tile,rim},n)=>{
    chip.visible=s.board[n]>=0
    chip.material.color.set(s.board[n]?red:green)
    rim.visible=moves.some(([a])=>a===n)
    tile.material.color.set(n===this.picked?blue:moves.some(([a,b])=>a===this.picked&&b===n)?gold:cream)
   })
   return (i?'Merah':'Hijau')+' · '+(s.turn!==i?'Giliran lawan':this.picked>=0?'Ketuk tujuan emas':moves[0]?.[2]>=0?'Wajib makan · pilih bidak bercincin':'Pilih bidak bercincin')
  }
  actions(s,i,now){
   const names=labels(s),f=s.family,p=s.pick?.[i],j=p?.length||0
   if(!this.buttons||this.buttons.length!==names.length){
    this.ui.controls.replaceChildren(this.track)
    this.buttons=names.map((v,n)=>button(this.ui.controls,v,()=>this.send(n)))
   }
   let hint='',locked=now<s.at||!!s.hold||now>=s.until,target=.5,value=.5
   this.track.hidden=!['balance','beat','aim'].includes(f)
   if(f==='beat'){
    hint=names[beat(s)]+' saat garis di emas'
    value=sat((now-s.at)/s.duration);target=.64;locked ||=p!=null
   }else if(f==='aim'){
    const axis=Math.min(j,1)
    target=(1+s.target[axis])/2;value=(1+(p?.[axis]??sight(s,now)[axis]))/2
    const name=j?angles[s.key]:names[0]
    if(this.buttons[0].textContent!==name)this.buttons[0].textContent=name
    locked ||=j>=2;hint=j?'Bidik tinggi sasaran':'Bidik arah mendatar'
   }else if(f==='duel'){
    hint=p==null?duelHint(s,i):'Pilihan terkunci'
    locked ||=p!=null
   }else if(f==='memory'){
    locked ||=now<s.ready||j>=s.path.length
    hint=now<s.ready?'Ingat · '+(names[s.path[Math.floor((now-s.at)/670)]]||'…'):'Ulangi urutan · '+j+'/'+s.path.length
   }else{
    const unit=s.units[i];value=.5+unit.x/2
    locked ||=unit.stun>now
    hint=(unit.stun>now?'Bangkit…':'Jaga garis di tengah')+' · Jatuh '+unit.falls
   }
   if(!this.track.hidden){
    this.track.firstChild.style.left=target*100+'%'
    this.track.lastChild.style.left=value*100+'%'
   }
   for(const b of this.buttons)if(b.disabled!==locked)b.disabled=locked
   if(s.hold)hint=(f==='duel'?s.pick.map(a=>names[a]||'Lewat').join(' vs ')+' · ':'')+'+'+s.gain[i]+' poin'
   return (s.total?(s.round+1)+'/'+s.total+' · ':'')+hint
  }
  update(){
   if(this.finished)return
   const s=this.state,i=this.seat,now=this.manager.now()
   if(!this.manager.network&&s.winner===null){
    this.engine.update(s,now)
    if(s.winner===null&&now>=s.at&&!s.hold&&now>=(this.nextBot||0)&&(!this.cells||now>=this.botAt)){
     const m=this.engine.bot(s,1,now)
     if(m&&this.engine.input(s,1,m,now))this.nextBot=now+({memory:470,balance:365,dam:1150,aim:280}[s.family]||160)
    }
   }
   if(!this.cells)animate(this,now)
   let message=this.cells?this.board(s,i):this.actions(s,i,now)
   if(s.winner!==null)message=s.winner===-1?'Seri':s.winner===i?'Anda menang!':'Lawan menang'
   else if(now<s.at)message='Bersiap · '+Math.ceil((s.at-now)/1000)
   else if(!s.hold&&s.family!=='beat')message+=' · '+Math.max(0,Math.ceil((s.until-now)/1000))+' dtk'
   const status='Anda '+s.score[i]+' – '+s.score[1-i]+' '+this.players[1-i].o.name+'  •  '+message
   if(this.ui.status.textContent!==status)this.ui.status.textContent=status
  }
 }
}
