import * as T from '../../../three.module.min.js'
import {MiniGame,mesh,box,button} from '../../core/GameManager.js'
import {traveller} from '../../../cakrawala.js'
import {tambang} from './rules.js'

export default class TarikTambang extends MiniGame{
 constructor(){super(tambang)}
 camera(aspect){
  const d=Math.max(5.6,8.1/aspect)
  return [[0,1.1+d*.22,d],[0,1.04,0]]
 }
 start(state,seat,players){
  super.start(state,seat,players)
  this.position=0
  this.rigs=players.map(p=>traveller(this.root,{...p.o,back:0}))
  box(this.root,0xa76a43,0,.062,0,7.4,.082,2.45)
  for(const j of [-1,1]){
   box(this.root,j<0?0x007260:0xaf3830,j*1.78,.117,0,3.48,.025,2.26)
   for(const n of [-1,1])box(this.root,0xffd897,0,.14,n*1.06,7.18,.018,.044)
   box(this.root,0xf6dc93,j*1.11,.15,0,.055,.02,2.11)
  }
  box(this.root,0xffffff,0,.15,0,.07,.02,2.13)
  this.rope=new T.Group();this.root.add(this.rope)
  mesh(this.rope,new T.CylinderGeometry(.043,.043,4.45,12),0xf3c379,0,0,0).rotation.z=Math.PI/2
  box(this.rope,0xff3831,0,-.143,0,.115,.37,.1)
  for(let n=-5;n<=5;n++)if(n)box(this.rope,0x73411c,n*.354,0,0,.036,.098,.098)
  this.gauge=document.createElement('div');this.gauge.className='festEnergy'
  this.gauge.append(document.createElement('div'));this.ui.controls.append(this.gauge)
  this.buttons=['A · Kiri','D · Kanan'].map((text,side)=>button(this.ui.controls,text,()=>this.handleInput({side})))
 }
 botReady(now){return now>=this.state.start+270}
 botDelay(){return Math.random()<.18?830:460+Math.random()*205}
 key(k){if(k==='a'||k==='arrowleft')this.handleInput({side:0});if(k==='d'||k==='arrowright')this.handleInput({side:1})}
 update(dt){
  super.update(dt)
  const s=this.state,now=this.manager.now(),me=s.team[this.seat]
  this.position+=(s.pos-this.position)*(1-Math.exp(-dt*14))
  const x=this.position*1.11
  this.rope.position.set(x,1.14+.032*Math.sin(now*.014),0)
  this.rope.rotation.z=.034*(s.team[0].power-s.team[1].power)
  this.rigs.forEach((r,i)=>{
   const sign=i?1:-1,f=Math.min(1,s.team[i].power*.65)
   r.root.position.set(x+sign*1.79,.16,0);r.root.rotation.y=-sign*Math.PI/2
   r.body.rotation.x=-.12-.145*f;r.body.position.y=-.105+.045*f;r.head.rotation.x=.19
   for(const {s,arm,elbow} of r.arms){
    arm.rotation.set(-.77-.07*f,0,-s*.22);elbow.rotation.set(-.75-.45*f,0,-s*.17)
   }
   for(const {s,leg,knee} of r.legs){leg.rotation.x=.19+s*.32-.08*f;knee.rotation.x=.46}
  })
  const name=this.players[1-this.seat].o.name
  const msg=s.winner!==null?(s.winner===-1?'Seri':s.winner===this.seat?'Anda menang!':name+' menang!'):
   (this.seat?'Merah • kanan':'Hijau • kiri')+' vs '+name+' · '+(now<s.start?'Mulai '+Math.ceil((s.start-now)/1000):
   Math.max(0,Math.ceil((s.until-now)/1000))+' dtk · Kombo '+me.combo+' · Stamina '+Math.round(me.energy)+'%')
  if(!this.finished)this.ui.status.textContent=msg
  this.gauge.firstChild.style.width=me.energy+'%'
  this.buttons.forEach((b,j)=>{b.disabled=now<s.start||j!==me.next||me.energy<8||now-me.last<260})
 }
}
