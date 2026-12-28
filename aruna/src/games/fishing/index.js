import * as T from '../../../three.module.min.js'
const {sin,cos,PI}=Math
const sat=v=>Math.min(1,Math.max(0,v)),smooth=v=>sat(v)**2*(3-2*sat(v))
const species=[
 {name:'Kembung',grade:'Biasa',rate:15,min:.35,max:1.2,back:0x10566c,fin:0x438e88,belly:0xedfcff,depth:.16},
 {name:'Kakap',grade:'Langka',rate:35,min:1,max:4.5,back:0xb43129,fin:0xe75437,belly:0xffdcb2,depth:.235},
 {name:'Tuna',grade:'Legendaris',rate:90,min:3,max:11,back:0x0d234e,fin:0xffbe38,belly:0xd7f0ff,depth:.185}
]
const V=(...a)=>new T.Vector3(...a)
function mesh(g,geo,c){
 const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.38,side:T.DoubleSide}))
 g.add(o);return o
}
function globe(g,c,x,y,z,w,h=w,d=w){
 const o=mesh(g,new T.SphereGeometry(1,16,12),c)
 o.position.set(x,y,z);o.scale.set(w,h,d);return o
}
function fin(g,c,...a){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.computeVertexNormals()
 return mesh(g,geo,c)
}
function model(root,s,i){
 const g=new T.Group();root.add(g)
 // Penampang melintang dari mulut sampai pangkal ekor.
 const verts=[],colors=[],idx=[],steps=24
 const rings=[.13,.43,.79,.99,1,.94,.78,.55,.3,.14,.09]
 rings.forEach((w,j)=>{
  for(let k=0;k<steps;k++){
   const a=k*PI*2/steps,y=cos(a),x=sin(a)
   verts.push(.12*w*x,s.depth*w*y,-j*.1)
   const c=new T.Color(s.belly).lerp(new T.Color(s.back),smooth((y+.48)/1.4))
   if(i===0&&y>.15&&j>2&&j%2===0)c.multiplyScalar(.54)
   if(i===2&&Math.abs(y)<.1)c.lerp(new T.Color(0xf6c958),.7)
   colors.push(c.r,c.g,c.b)
   if(j){
    const l=(j-1)*steps+k,r=(j-1)*steps+(k+1)%steps
    idx.push(l,r,l+steps,r,r+steps,l+steps)
   }
  }
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals()
 const body=mesh(g,geo,0xffffff);body.material.vertexColors=true;body.material.metalness=.18
 globe(g,0x502729,0,0,-.009,.036,.026,.019)
 for(const side of [-1,1]){
  globe(g,0xffdf93,.084*side,.035,-.185,.023,.038,.039)
  globe(g,0x07182a,.101*side,.036,-.181,.015,.026,.027)
  globe(g,0xffffff,.113*side,.047,-.17,.006)
  fin(g,s.fin,.11*side,0,-.32,.31*side,-.085,-.64,.105*side,-.07,-.46)
 }
 fin(g,s.fin,0,s.depth*.8,-.29,0,s.depth+.155,-.49,0,s.depth*.54,-.71)
 fin(g,s.fin,0,-.07,-.67,0,-.175,-.82,0,-.035,-.86)
 const tail=new T.Group();g.add(tail);tail.position.z=-.93
 for(const side of [-1,1])fin(tail,s.fin,0,.035*side,0,0,.245*side,-.284,0,0,-.143)
 return {g,tail}
}
function segment(o,a,b,width){
 o.position.lerpVectors(a,b,.5)
 o.scale.set(width,a.distanceTo(b),width)
 o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())
}
export function rig(scene){
 let root,fish,buoy,rod,line,foam,hook,reel,bucket,catchModels
 function buildBucket(){
  bucket=new T.Group();scene.add(bucket)
  const rim=mesh(bucket,new T.TorusGeometry(.39,.026,8,36),0xffe29c)
  rim.rotation.x=PI/2;rim.position.y=.65
  const drum=mesh(bucket,new T.CylinderGeometry(.39,.315,.65,32,1,true),0xf38021)
  drum.position.y=.325
  mesh(bucket,new T.CylinderGeometry(.364,.364,.04,32),0x127185).position.y=.50
  mesh(bucket,new T.CylinderGeometry(.348,.345,.075,32),0xffefba).position.y=.27
  const handle=mesh(bucket,new T.TorusGeometry(.4,.015,6,30,PI),0x99b6c1)
  handle.position.y=.57;handle.rotation.x=-1.32
  catchModels=species.map((v,i)=>model(bucket,v,i))
 }
 function displayBucket(b){
  if(!b){if(bucket)bucket.visible=false;return}
  if(!bucket)buildBucket()
  bucket.visible=true;bucket.rotation.set(b.pitch,b.r,b.roll,'YXZ')
  bucket.position.copy(b.pos)
  catchModels.forEach(({g,tail},i)=>{
   const j=b.types.indexOf(i)
   g.visible=j>=0
   if(j<0)return
   g.position.set(.23,.61-j*.023,(j-1)*.136)
   g.scale.setScalar(.39)
   g.rotation.set(.08,PI/2,.3,'YXZ')
   tail.rotation.y=.21*sin(b.time*9+i)
  })
 }
 function build(){
  root=new T.Group();scene.add(root)
  fish=species.map((s,i)=>model(root,s,i))
  buoy=new T.Group();root.add(buoy)
  globe(buoy,0xff4b24,0,.075,0,.093,.145,.093)
  globe(buoy,0xffffea,0,.032,0,.098,.046,.098)
  globe(buoy,0xffec55,0,.25,0,.024,.14,.024)
  const pieces=(n,c)=>Array.from({length:n},(_,j)=>mesh(root,new T.CylinderGeometry(1,1,1,7),c(j)))
  rod=pieces(13,j=>j%4===0?0xffab1f:0x192836)
  line=pieces(18,()=>0xe6fffa)
  reel=globe(root,0xe4a33c,0,0,0,.12,.12,.075)
  hook=mesh(root,new T.TorusGeometry(.055,.012,6,16,PI*1.5),0xabbcc4)
  foam=Array.from({length:17},()=>globe(root,0xc4fcff,0,0,0,.045))
 }
 return (data,b)=>{
  displayBucket(b)
  if(!data){if(root)root.visible=false;return}
  if(!root)build()
  root.visible=true
  const {phase,age,index,clock,point,tip,hand,power,kg,r,water}=data
  const hooked=['Bite','Reeling','Lift','Caught'].includes(phase)
  const raised=['Lift','Caught'].includes(phase)
  const bend=hand.clone().lerp(tip,.57).add(V(0,.25+power*.85,0))
  const curve=new T.QuadraticBezierCurve3(hand,bend,tip)
  reel.position.copy(curve.getPoint(.106))
  rod.forEach((o,j)=>segment(o,curve.getPoint(j/13),curve.getPoint((j+1)/13),.032-j*.0017))
  const middle=tip.clone().lerp(point,.5);middle.y-=hooked?.045:.27
  const thread=new T.QuadraticBezierCurve3(tip,middle,point)
  line.forEach((o,j)=>segment(o,thread.getPoint(j/18),thread.getPoint((j+1)/18),.008))
  hook.position.copy(point);hook.visible=hooked&&phase!=='Caught'
  buoy.position.copy(hooked?thread.getPoint(.67):point);buoy.visible=!raised
  fish.forEach(({g,tail},i)=>{
   g.visible=hooked&&i===index&&(phase!=='Caught'||age<1.9)
   if(!g.visible)return
   g.position.copy(point)
   g.scale.setScalar(.61+.33*Math.sqrt(kg))
   const w=phase==='Caught'?.35:1
   g.rotation.set(raised?-1.33+.12*sin(clock*5):-.2-.26*sin(clock*6),r+PI+.41*w*sin(clock*6),.17*sin(clock*4),'YXZ')
   if(phase==='Caught'&&b){
    const u=smooth((age-.72)/1.18)
    g.position.lerp(b.pos.clone().add(V(0,.61,0)),u)
    g.position.y+=.5*sin(u*PI)
    g.scale.lerp(V(.39,.39,.39),u)
    g.rotation.x*=1-u
   }
   tail.rotation.y=w*.83*sin(clock*18)
  })
  foam.forEach((o,i)=>{
   o.visible=hooked&&!raised
   const a=(age*2.4+i*.123)%1
   o.position.set(point.x+a*cos(i*7),water+sin(PI*a)*(.22+i%4*.16),point.z+a*sin(i*7))
  })
 }
}

export function simulator(saveCatch){
 const $=id=>document.getElementById(id)
 let phase='',age=0,wait=0,down=false,stress=.4,progress=0,index=0,kg=0,length=0,reason='',data=null,eye,aim
 const change=v=>{phase=v;age=0}
 function reset(){
  data=eye=aim=null;change('');down=false
  document.body.classList.remove('angler')
  for(const id of ['gear','reel','gauge','drive'])$(id).hidden=true
 }
 function ready(){
  reset();change('Ready')
  document.body.classList.add('angler')
  $('gear').hidden=$('drive').hidden=$('reel').hidden=false
  $('reel').textContent='Lempar · E'
 }
 function cast(){
  length=+$('castLength').value
  const bait=+$('lure').value,offshore=sat((data.hand.x-110)/320)
  const rare=.035+.18*offshore+(bait===2?.13:0)+(length===14?.04:0)
  const n=Math.random()
  index=n<rare?2:n<rare+(bait===1?.48:.26)?1:0
  const s=species[index]
  kg=+(s.min+Math.random()*(s.max-s.min)).toFixed(2)
  wait=(bait===0?1.6:2.7)+Math.random()*2.9
  progress=0;stress=.39;reason='';change('Casting')
  $('gear').hidden=true
 }
 function tick(dt,pressed,beep,p,r,t,wave){
  age+=dt
  const tap=pressed&&!down;down=pressed
  if(phase==='Ready'&&tap&&data)cast()
  else if(phase==='Casting'&&age>.8)change('Waiting')
  else if(phase==='Waiting'&&age>wait){change('Bite');beep(860)}
  else if(phase==='Bite'){
   if(tap){change('Reeling');beep(610)}
   else if(age>2.3-index*.23){reason='Terlambat menyentak';change('Lost')}
  }else if(phase==='Reeling'){
   const run=sin(age*2.7+index)+.55*sin(age*5.4)
   stress=sat(stress+dt*((pressed?.39:-.37)+run*(.102+.045*index)+.024*index))
   if(pressed&&stress>=.22&&stress<=.82)progress+=dt*(1.95-.23*index)/length
   else progress=Math.max(0,progress-dt*(run>.4?.037:.009))
   if(stress>=1||stress<=0||age>60){
    reason=stress>=1?'Tali putus':stress<=0?'Tali terlalu kendur':'Ikan lepas';change('Lost')
   }else if(progress>=1){progress=1;change('Lift')}
  }else if(phase==='Lift'&&age>1.65){
   const s=species[index]
   saveCatch({name:s.name,rarity:s.grade,kg,value:Math.round(kg*s.rate)})
   beep(1060);change('Caught')
  }else if((phase==='Lost'||phase==='Caught')&&age>(phase==='Caught'?1.9:.55)&&tap){
   ready();down=true
  }
  const s=species[index],fight=phase==='Reeling',bite=phase==='Bite',win=phase==='Caught'
  const raised=win?1:phase==='Lift'?smooth(age/1.65):0
  const power=fight?stress:bite?.6:0
  const reach=phase==='Ready'?0:phase==='Casting'?smooth(age/.8):1
  const dist=2.8+reach*(length-2.8)*(1-progress)
  const at=(x,y,z)=>V(p.x+x*cos(r)+z*sin(r),y,p.z-x*sin(r)+z*cos(r))
  const hand=at(-.24,p.y+.85,.52)
  const tip=at(-.36,p.y+2.45+.95*raised-power*.98+.09*sin(t*7),2.5-.83*raised)
  const side=(fight||bite)?sin(t*3)*(.4+.65*(1-progress)):-.36
  const point=at(side,0,dist-.94*raised)
  const water=wave(point.x,point.z,t)
  const leap=(fight||bite)?.24+.78*Math.max(0,sin(age*4.8)):0
  point.y=(water+leap+.03)*(1-raised)+(tip.y-.44)*raised
  if(phase==='Casting'||phase==='Ready')point.y+=(tip.y-.48-point.y)*(1-reach)+sin(PI*reach)*2.2
  if(phase==='Lost'){point.copy(tip);point.y-=.4}
  data={phase,age,index,clock:t,point,tip,hand,power,kg,r,water}
  const focus=['Waiting','Bite','Reeling'].includes(phase)
  let target=focus?point.clone():at(0,p.y+1.18,1.8)
  let camera=focus?at(3.7,point.y+2.25,dist-3.3):at(4.3,p.y+3.1,-4.2)
  if(phase==='Casting'){target=point.clone();camera=at(5,point.y+3.6,dist-6)}
  if(phase==='Lift'||win){target=point.clone();target.y-=.55;camera=at(3.55,point.y+.32,3.65)}
  if(phase==='Lost'){target=tip.clone();camera=at(4.8,p.y+3.4,-3)}
  if(win){
   const u=smooth((age-.62)/1.45)
   target.lerp(at(.64,p.y+.44,-1.4),u)
   camera.lerp(at(2.05,p.y+2.13,-2.9),u)
  }
  const ease=1-Math.exp(-dt*7)
  eye=eye?eye.lerp(camera,ease):camera;aim=aim?aim.lerp(target,ease):target
  eye.y=Math.max(eye.y,wave(eye.x,eye.z,t)+1.35)
  $('gauge').hidden=!fight
  $('gauge').firstElementChild.style.left=stress*100+'%'
  const label={Ready:'Lempar',Casting:'Melempar…',Waiting:'Tunggu',Bite:'Sentak!',Reeling:'Gulung',Lift:'Mengangkat…',Caught:'Pancing lagi',Lost:'Coba lagi'}
  $('reel').textContent=label[phase]+' · E'
  if(fight)return (stress>.75?'Kendurkan':stress<.32?'Gulung sekarang':'Jaga di hijau')+' · '+Math.round(stress*100)+'% · '+((1-progress)*length).toFixed(1)+' m'
  if(win)return s.name+' · '+s.grade+' · '+kg+' kg · '+Math.round(kg*s.rate)+' koin · Masuk ember'
  return {Ready:'Pilih umpan dan jarak lempar',Casting:'Melempar umpan…',Waiting:'Perhatikan pelampung · '+length+' m',Bite:'Ikan menyambar! Sentak sekarang!',Lost:reason,Lift:'Angkat perlahan…'}[phase]
 }
 return {ready,reset,tick,get data(){return data},get active(){return !!phase},
  camera(){
   const v=aim.clone().sub(eye)
   return {x:eye.x,y:eye.y,z:eye.z,angle:Math.atan2(v.x,-v.z),slope:-v.y/Math.max(.1,Math.hypot(v.x,v.z)),fov:innerWidth<innerHeight?63:48}
  }}
}
