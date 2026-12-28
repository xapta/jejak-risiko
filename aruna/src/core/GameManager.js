import * as T from '../../three.module.min.js'
import {posts} from './catalog.js'

export function mesh(root,geo,color,x,y,z){
 const obj=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.76}))
 obj.position.set(x,y,z);obj.castShadow=obj.receiveShadow=true;root.add(obj);return obj
}
export function box(root,c,x,y,z,w,h,d){return mesh(root,new T.BoxGeometry(w,h,d),c,x,y,z)}
export function button(parent,text,fn){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;parent.append(b);return b
}
function dispose(group){
 group.removeFromParent()
 const used=new Set()
 group.traverse(o=>{for(const item of [o.geometry,o.material?.map,o.material,o.isInstancedMesh?o:null])
  if(item&&!used.has(item)){used.add(item);item.dispose()}})
}
function marker(post){
 const g=new T.Group()
 const c=document.createElement('canvas');c.width=768;c.height=184
 const ctx=c.getContext('2d')
 ctx.fillStyle='#123443';ctx.fillRect(0,0,768,184)
 ctx.strokeStyle='#ecc78b';ctx.lineWidth=6;ctx.strokeRect(8,8,752,168)
 ctx.textAlign='center';ctx.fillStyle='#85f4d6';ctx.font='bold 30px sans-serif';ctx.fillText('✦   ARENA   •   1 V 1   ✦',384,60)
 ctx.fillStyle='#fff1bd';ctx.font='bold 73px Georgia';ctx.fillText(post.title,384,141)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const flag=new T.Sprite(new T.SpriteMaterial({map}));flag.scale.set(3.8,.91,1);flag.position.y=2.64;g.add(flag)
 box(g,0x133548,0,.14,0,3.2,.27,2)
 for(const d of [-1,1]){
  const c=d<0?0x14e4d2:0xff6062
  box(g,c,d*1.1,.8,0,.48,1.36,1.55)
  mesh(g,new T.SphereGeometry(.23,14,10),c,d*.46,.8,0)
 }
 mesh(g,new T.TorusGeometry(.81,.09,8,40),0xffd075,0,1.04,0)
 return g
}
export class MiniGame{
 constructor(engine){this.engine=engine}
 init(manager){
  this.manager=manager;this.root=new T.Group();manager.anchor.add(this.root)
  this.ui=manager.ui;this.events=new AbortController()
 }
 start(state,seat,players){
  this.seat=seat;this.players=players;this.state=state;
  this.ui.title.textContent=this.manager.post.title+'   ·   '+(this.manager.network?'Daring':'Lawan NPC')
  this.ui.controls.replaceChildren()
 }
 handleInput(data){this.manager.input(data)}
 syncState(state){this.state=state}
 update(delta){}
 cleanup(){this.events.abort();dispose(this.root)}
}

export class GameManager{
 constructor(api){
  this.api=api;this.token=0;this.mix=0;this.active=false
  const panel=document.createElement('section');panel.id='festival'
  panel.innerHTML='<button id="festPlay" hidden></button><div id="festHUD" hidden><div class="festHead"><strong></strong><button>Keluar ×</button></div><section class="festBottom"><div class="festStatus" role="status"></div><div class="festControls"></div></section></div>'
  document.body.append(panel)
  const q=selector=>panel.querySelector(selector)
  this.ui={panel,hud:q('#festHUD'),title:q('strong'),prompt:q('#festPlay'),status:q('.festStatus'),controls:q('.festControls')}
  q('.festHead button').onclick=()=>this.cleanup()
  this.ui.prompt.onclick=()=>this.open()
  window.addEventListener('keydown',e=>{
   if(this.active){
    if(e.key==='Escape')this.cleanup()
    else if(!e.repeat&&this.game?.state)this.game.key?.(e.key.toLowerCase())
    if(e.key!=='Tab'&&e.key!=='Enter')e.preventDefault()
    e.stopImmediatePropagation()
   }else if(!e.repeat&&e.key.toLowerCase()==='e'&&!this.ui.prompt.hidden&&this.api.free()){
    e.preventDefault();e.stopImmediatePropagation();this.open()
   }
  },true)
 }
 attach(scene,index){
  this.cleanup();this.marker=null;this.view=null;this.mix=0;this.last=performance.now();this.entries=posts.filter(p=>p.zone===index).map(post=>{
   const anchor=new T.Group();anchor.position.set(post.x,0,post.z);scene.add(anchor)
   const sign=marker(post);anchor.add(sign);return {post,anchor,marker:sign}
  })
  this.post=null;this.anchor=null;this.ui.prompt.hidden=true
  if(this.entries.length)Object.assign(this,this.entries[0])

 }
 now(){return this.network?performance.now()+this.offset:performance.now()}
 distance(){return Math.hypot(this.api.p.x-this.post.x,this.api.p.z-this.post.z)}
 open(){
  if(this.active||!this.post||this.distance()>4||!this.api.free())return
  this.api.release();this.active=true;this.ui.prompt.hidden=true;this.ui.hud.hidden=false
  document.body.classList.add('festivalOn')
  this.choose()
 }
 choose(note=''){
  this.clearMatch()
  this.ui.title.textContent='Arena 3D  ·  '+this.post.title
  const online=window.aruna.arenaReady
  const tip='3 kena = 1 poin. Raih 5 poin atau unggul dalam 90 detik. Rebut kristal emas untuk tembakan tiga arah. WASD/panah untuk bergerak, tahan Spasi untuk bidik otomatis atau klik sasaran. Shift untuk mengelak, R isi ulang.'
  this.ui.status.textContent=note||tip+' '+(online?'Pos daring • ruang '+window.aruna.roomName:'Untuk bermain daring, masuk ke ruang yang sama dengan teman.')
  const row=this.ui.controls
  row.replaceChildren()
  button(row,'Lawan NPC',()=>this.start(false))
  const b=button(row,'Daring • 1 lawan 1',()=>this.start(true));b.disabled=!online
  if(!window.aruna.enabled)button(row,'Avatar & Multiplayer',()=>{this.cleanup();window.aruna.customize()})
 }
 async start(network){
  const token=++this.token
  this.ui.controls.replaceChildren();this.ui.status.textContent='Menyiapkan arena…'
  try{
   const Plugin=(await import('../games/paintball/index.js')).default
   if(token!==this.token)return
   this.network=network;this.seq=0;this.offset=0
   this.game=new Plugin();this.game.init(this)
   if(network){
    if(!window.aruna.arenaReady)return this.choose('Masuk ulang ke ruang multiplayer.')
    this.timeout=performance.now()+6500
    window.aruna.arenaSend({op:'join',key:this.post.key})
    this.ui.status.textContent='Menghubungi pos…'
   }else this.begin(this.game.engine.init(this.now()),0,[{o:window.aruna.appearance},{o:{...window.aruna.appearance,name:'Bima • NPC',shirt:'#c15238',hair:0,back:0}}])
  }catch(error){console.error(error);if(token===this.token)this.choose('Arena gagal dimuat. Coba lagi.')}
 }
 begin(s,seat,players){
  this.timeout=0;this.marker.visible=false
  this.game.start(s,seat,players)
 }
 input(data){
  const game=this.game
  if(!game?.state||game.state.winner!==null)return
  if(this.network)window.aruna.arenaSend({...data,op:'input',id:this.id,seq:++this.seq})
  else game.engine.input(game.state,0,data,this.now())
 }
 syncState(m){
  if(!this.active||!this.network||!this.game){
   if(m.op==='wait'||m.op==='state')window.aruna.arenaSend({op:'leave',id:m.id})
   return
  }
  if(this.id&&m.id&&this.id!==m.id)return
  if(m.op==='closed')return this.choose(m.text)
  if(!m.id)return
  this.offset=m.now-performance.now();this.id=m.id
  if(m.op==='wait'){
   this.wait=m.until;this.timeout=performance.now()+48000
   this.ui.status.textContent='Menunggu teman di pos yang sama…'
   button(this.ui.controls,'Batal menunggu',()=>this.choose());return
  }
  if(m.op!=='state'||m.key!==this.post.key)return
  this.wait=0
  if(!this.game.state)this.begin(m.state,m.seat,m.players)
  else if(m.state.rev>this.game.state.rev)this.game.syncState(m.state)
 }
 update(camera){
  this.camera=camera; if(!this.anchor)return
  const now=performance.now(),dt=Math.min(.1,(now-this.last)/1000);this.last=now
  if(!this.active&&this.mix<.001){
   let best=this.distance()
   for(const rec of this.entries){
    const d=Math.hypot(this.api.p.x-rec.post.x,this.api.p.z-rec.post.z)
    if(d<best){Object.assign(this,rec);best=d}
   }
  }
  const show=!this.active&&this.api.free()&&this.distance()<4
  this.ui.prompt.hidden=!show
  if(show)this.ui.prompt.textContent='[E] Mainkan '+this.post.title
  if(this.network&&(!window.aruna.enabled||this.timeout&&now>this.timeout))this.choose('Koneksi pertandingan terputus.')
  if(this.wait)this.ui.status.textContent='Menunggu lawan di ruang '+window.aruna.roomName+' · '+Math.max(0,Math.ceil((this.wait-this.now())/1000))+' dtk'
  const g=this.game
  if(g?.state){
   g.update(dt)
   if(g.state.winner!==null&&!g.finished){
    g.finished=true;this.id=null
    this.ui.controls.replaceChildren()
    button(this.ui.controls,'Main lagi',()=>this.choose())
    button(this.ui.controls,'Kembali ke peta',()=>this.cleanup())
   }
   this.view=g.camera(camera.aspect)
  }
  this.mix+=((g?.state?1:0)-this.mix)*(1-Math.exp(-dt*7))
  if(this.view&&this.mix>.001){
   const [eye,aim]=this.view.map(a=>new T.Vector3(...a).add(this.anchor.position))
   const rot=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(eye,aim,new T.Vector3(0,1,0)))
   camera.position.lerp(eye,this.mix);camera.quaternion.slerp(rot,this.mix)
   camera.fov+=(46-camera.fov)*this.mix;camera.updateProjectionMatrix();camera.updateMatrixWorld()
  }
 }
 clearMatch(){
  this.token++
  if(this.network&&this.id)window.aruna.arenaSend({op:'leave',id:this.id})
  this.network=false;this.id=null;this.timeout=this.wait=0
  this.game?.cleanup();this.game=null;this.ui.controls.replaceChildren()
  if(this.marker)this.marker.visible=true
 }
 cleanup(){
  this.clearMatch();this.active=false
  document.body.classList.remove('festivalOn');this.ui.hud.hidden=this.ui.prompt.hidden=true
  this.api.release()
 }
}
