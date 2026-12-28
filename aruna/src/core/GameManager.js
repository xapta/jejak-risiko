import * as T from '../../three.module.min.js'
import {posts} from './catalog.js'

const modules={
 congklak:()=>import('../games/congklak/index.js'),
 tambang:()=>import('../games/tambang/index.js')
}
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
 ctx.textAlign='center';ctx.fillStyle='#85f4d6';ctx.font='bold 30px sans-serif';ctx.fillText('✦   FESTIVAL NUSANTARA   ✦',384,60)
 ctx.fillStyle='#fff1bd';ctx.font='bold 73px Georgia';ctx.fillText(post.title,384,141)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const flag=new T.Sprite(new T.SpriteMaterial({map}));flag.scale.set(3.8,.91,1);flag.position.y=2.64;g.add(flag)
 if(post.key==='congklak'){
  box(g,0x146665,0,.06,0,3.7,.085,1.85)
  box(g,0xad6432,0,.2,0,3.21,.23,1.15)
  for(let i=-3;i<=3;i++)for(let j of [-1,1])
   mesh(g,new T.CylinderGeometry(.145,.14,.042,12),j>0?0x6bf2d5:0xffcc77,i*.37,.326,.26*j)
 }else if(post.key!=='tambang'){
  const c={duel:0xc95139,beat:0x168a85,aim:0x405ba5,dam:0x984a37,memory:0x793787,balance:0x08694c}[post.family]
  mesh(g,new T.CylinderGeometry(1.3,1.42,.13,12),c,0,.09,0)
  mesh(g,new T.CylinderGeometry(.56,.71,.8,10),0x844232,0,.48,0)
  mesh(g,new T.CylinderGeometry(.75,.66,.13,12),0xffc35c,0,.92,0)
  const symbol=mesh(g,new T.OctahedronGeometry(.45),c,0,1.52,0)
  symbol.rotation.z=.3
  mesh(g,new T.TorusGeometry(.57,.036,5,24),0xfed578,0,1.52,0)
 }else{
  for(let i of [-1,1]){
   box(g,0x874c28,i*2,.67,0,.13,1.34,.13)
   box(g,i<0?0x008d88:0xdf5733,i*2,1.21,0,.46,.32,.12)
  }
  box(g,0xe5b779,0,.98,0,4,.084,.084);box(g,0xe44839,0,.81,0,.19,.4,.11)
 }
 return g
}

// Kelas dasar. satu siklus hidup yang sama untuk CPU, NPC dan jaringan.
export class MiniGame{
 constructor(engine){this.engine=engine}
 init(manager){
  this.manager=manager;this.root=new T.Group();manager.anchor.add(this.root)
  this.ui=manager.ui;this.events=new AbortController()
 }
 start(state,seat,players){
  this.seat=seat;this.players=players;this.state=state;this.botAt=this.manager.now()+950
  this.ui.title.textContent=this.manager.post.title+'   ·   '+(this.manager.network?'Daring':'Lawan NPC')
  this.ui.controls.replaceChildren()
 }
 handleInput(data){this.manager.input(data)}
 syncState(state){this.state=state}
 update(delta){
  if(this.manager.network||this.state.winner!==null)return
  const now=this.manager.now(),s=this.state
  this.engine.update(s,now)
  if(s.winner===null&&now>=this.botAt&&this.botReady(now)){
   this.engine.input(s,1,this.engine.bot(s,1),now)
   this.botAt=now+this.botDelay()
  }
 }
 botReady(){return this.state.turn===1}
 botDelay(){return 1050}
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
  this.ui.title.textContent='Festival Nusantara  ·  '+this.post.title
  const online=window.aruna.arenaReady
  const tip=({beat:'Satu aksi per ketukan. Ikuti petunjuk dan tekan saat penanda masuk area emas.',duel:'Pilih strategi serentak. Pilihan lawan dibuka setelah keduanya memilih.',memory:'Hafalkan urutan lalu ulangi setelah isyarat selesai.',aim:'Kunci arah lalu tenaga saat penunjuk melintasi sasaran emas.',balance:'Koreksi kemiringan dengan tombol kiri dan kanan. Jaga keseimbangan selama 24 detik.',dam:'Pilih bidak lalu tujuan. Wajib melompati lawan jika tersedia.'})[this.post.family]??(this.post.key==='congklak'?'Pilih satu dari tujuh lubang bawah. Kumpulkan biji terbanyak di lumbung kanan. Biji terakhir di lumbung memberi satu giliran lagi.':'Tekan kiri dan kanan bergantian setiap setengah detik. Tarik pita merah hingga melewati garis emas di sisi Anda.')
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
   const Plugin=modules[this.post.key]?(await modules[this.post.key]()).default:
    (await import('../games/nusantara/index.js')).pluginFor(this.post)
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
  else if(game.engine.input(game.state,0,data,this.now()))game.botAt=this.now()+850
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
