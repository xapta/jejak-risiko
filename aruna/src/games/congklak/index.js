import * as T from '../../../three.module.min.js'
import {MiniGame,box,mesh,button} from '../../core/GameManager.js'
import {congklak} from './rules.js'

export default class Congklak extends MiniGame{
 constructor(){super(congklak)}
 camera(aspect){return [[0,Math.max(4.9,5.73/aspect),.32],[0,.15,0]]}
 start(state,seat,players){
  super.start(state,seat,players)
  const root=this.root
  box(root,0x12665d,0,.06,0,4.56,.08,2.12)
  for(const side of [-1,1]){
   box(root,0xeabc67,0,.11,side*.96,4.4,.016,.026)
   box(root,0xeabc67,side*2.16,.11,0,.024,.016,1.92)
  }
  box(root,0x71371f,0,.2,0,3.59,.19,1.34)
  box(root,0xb96e38,0,.3,0,3.56,.055,1.32)
  for(const sign of [-1,1]){
   mesh(root,new T.CylinderGeometry(.66,.59,.22,36),0xad5b2f,sign*1.62,.22,0).scale.x=.76
  }
  this.holes=[];this.buttons=[]
  for(let j=0;j<16;j++){
   const side=j<8?1:-1,store=j%8===7
   const x=side*(store?1.762:(j%8-3)*.448),z=store?0:side*.316
   const well=mesh(root,new T.CylinderGeometry(.198,.17,.036,24),0x362133,x,.34,z)
   if(store)well.scale.z=2.48
   const rim=mesh(root,new T.TorusGeometry(.196,.014,6,32),side===1?0x5cebd3:0xffc858,x,.366,z)
   rim.rotation.x=-Math.PI/2;if(store)rim.scale.y=2.48
   well.userData.pit=(j+seat*8)%16
   this.holes.push(well)
  }
  this.beans=new T.InstancedMesh(new T.SphereGeometry(.041,9,7),new T.MeshStandardMaterial({roughness:.38}),98)
  this.beans.frustumCulled=false;root.add(this.beans)
  const bar=document.createElement('div');bar.className='festHoles';this.ui.controls.append(bar)
  for(let j=0;j<7;j++)this.buttons.push(button(bar,'',()=>this.pick(j)))
  const ray=new T.Raycaster(),canvas=document.getElementById('world')
  canvas.addEventListener('pointerdown',e=>{
   const rect=canvas.getBoundingClientRect()
   ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},this.manager.camera)
   const well=ray.intersectObjects(this.holes,false)[0]?.object
   if(well)this.pick(well.userData.pit-seat*8)
  },{signal:this.events.signal})
 }
 key(k){if(/^[1-7]$/.test(k))this.pick(+k-1)}
 pick(j){
  if(j>=0&&j<7&&this.state.turn===this.seat&&this.state.board[this.seat*8+j])
   this.handleInput({pit:this.seat*8+j,rev:this.state.rev})
 }
 paint(){
  const s=this.state,m=new T.Matrix4(),color=new T.Color()
  let n=0
  for(const well of this.holes){
   const j=well.userData.pit,store=j%8===7,count=s.board[j]
   well.material.color.set(s.last?.k===j?0x995a20:0x342034)
   for(let k=0;k<count;k++){
    const size=Math.min(1,Math.sqrt((store?30:12)/count)),angle=k*2.4,r=.157*Math.sqrt((k+.5)/count)
    m.makeScale(size,size*.83,size).setPosition(well.position.x+r*Math.cos(angle),.399,well.position.z+r*Math.sin(angle)*(store?2.58:1))
    this.beans.setMatrixAt(n,m);this.beans.setColorAt(n++,color.set([0xffdda0,0x76f3df,0xff9a77,0xfff5ca][k%4]))
   }
  }
  this.beans.count=n;this.beans.instanceMatrix.needsUpdate=this.beans.instanceColor.needsUpdate=true
  this.buttons.forEach((b,i)=>{
   const count=s.board[this.seat*8+i]
   b.textContent=(i+1)+' · '+count;b.disabled=s.turn!==this.seat||!count||s.winner!==null
   b.ariaLabel='Lubang '+(i+1)+', '+count+' biji'
  })
 }
 update(dt){
  super.update(dt)
  const s=this.state,i=this.seat
  if(this.rev!==s.rev){this.paint();this.rev=s.rev}
  const name=this.players[1-i].o.name
  const status=s.winner!==null?(s.winner===-1?'Seri':s.winner===i?'Anda menang':name+' menang'):
   (s.turn===i?'Pilih lubang bawah 1–7':'Giliran '+name)+' · '+Math.max(0,Math.ceil((s.until-this.manager.now())/1000))+' dtk'
  const msg='Anda '+s.board[7+8*i]+'  •  '+name+' '+s.board[15-8*i]+'   |   '+status+(s.last?.capture?' · Tembak '+s.last.capture:'')
  if(this.ui.status.textContent!==msg)this.ui.status.textContent=msg
 }
}
