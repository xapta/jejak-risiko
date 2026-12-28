import {fitVest} from './src/games/fishing/vest.js'
// Model Cakrawala III, diekspor dari mesh Unity ke koordinat lokal Three.
import * as T from './three.module.min.js'
import packed from './silk.js'
const bytes=Uint8Array.from(atob(packed),c=>c.charCodeAt(0)),data=new DataView(bytes.buffer),parts={}
let cursor=0
const byte=()=>data.getUint8(cursor++),short=()=>{cursor+=2;return data.getInt16(cursor-2,true)}
while(cursor<bytes.length){
 const name=String.fromCharCode(...Array.from({length:byte()},byte)),rgb=byte()*65536+byte()*256+byte(),n=short(),nt=short()
 const vertices=new Float32Array(n*3),indices=new Uint16Array(nt*3)
 for(let j=0;j<vertices.length;j++)vertices[j]=short()/12000
 let last=0
 for(let j=0;j<indices.length;j++){
  let d=byte();if(d>127)d=(d&127)|(byte()<<7)
  indices[j]=last+=(d>>>1)^-(d&1)
 }
 ;(parts[name]??=[]).push({vertices,indices,rgb})
}
const {sin,cos,abs,PI}=Math
const palettes=['#1b6974','#8e4451','#2e5374','#784875','#4c6863','#af613d','#66598a','#336457','#305173','#79394e']
const skins=['#cf8256','#bb7449','#e49864','#b3714d','#eeb27d']
export const outfitFor=(i,s)=>i===-1?{shirt:'#086a78',pants:'#182340',shoes:'#302639',skin:'#dc976b',hair:0,back:3,hero:true}:
 {shirt:palettes[i%10],pants:'#202c48',shoes:'#462e32',skin:skins[i%5],hair:s.hat?1:i%5===3?4:0,face:s.spec?1:0,wrap:s.scarf,grey:s.grey,back:i%4===1?3:0,variant:i}
function cloth(material){
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float edge = pow(1.0 - clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),3.);
    float lightness=dot(outgoingLight,vec3(.21,.72,.07));
    outgoingLight = mix(outgoingLight*vec3(.81,.91,1.08),outgoingLight*vec3(1.11,1.045,.96), smoothstep(.07,.25,lightness));
    outgoingLight+=vec3(.96,.73,.39)*edge*.26;
    #include <opaque_fragment>`)
 }
 return material
}
function join(name,o){
 const pos=[],idx=[],colors=[]
 for(const {vertices,indices,rgb} of parts[name]){
  const head=name==='Head',hair=rgb===0x212138||rgb===0x302e47
  let c=rgb
  if(rgb===0xdc976b)c=o.skin
  if(rgb===0x086a78)c=o.shirt
  if(name.startsWith('Shin')&&rgb===0x302639)c=o.shoes
  if(name.startsWith('Leg')||name==='Torso'&&rgb===0x182340)c=o.pants
  if(head&&hair)c=o.grey?'#9b9a99':['#212138','#392631','#291d28','#432b29','#1b2331'][o.variant%5]||rgb
  if(head&&o.hair===5&&hair)c=o.skin
  if(head&&o.wrap&&hair)c=o.shirt
  if(name==='Cape'&&!o.hero&&rgb===0xf4e7ca)c=o.shirt
  const tint=new T.Color(c??rgb),base=pos.length/3
  for(let i=0;i<vertices.length;i+=3){
   let x=vertices[i],y=vertices[i+1],z=vertices[i+2]
   if(head&&hair&&y>1.71){
    if(o.hair===4)y+=(y-1.71)*.45
    if(o.hair===5||o.wrap)y=1.71+(y-1.71)*.66
   }
   pos.push(x,y,z);colors.push(tint.r,tint.g,tint.b)
  }
  for(const j of indices)idx.push(base+j)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
export function traveller(scene,o){
 const root=new T.Group(),body=new T.Group(),satin=cloth(new T.MeshStandardMaterial({vertexColors:true,roughness:.78}))
 scene.add(root);root.add(body)
 function part(name,x,y,z,parent=body){
  const node=new T.Group(),model=new T.Mesh(join(name,o),satin)
  node.position.set(x,y,z);parent.add(node)
  if(parent!==body)node.position.sub(parent.position)
  model.position.set(-x,-y,-z);model.castShadow=true;model.receiveShadow=true;node.add(model);return node
 }
 const torso=part('Torso',0,0,0),head=part('Head',0,1.536,0)
 head.scale.setScalar(1.065)
 const gold='#f5bf63',ink='#16273e',mint='#80f4dc',arms=[],legs=[]
 const ornament=(parent,c,x,y,z,w,h,d,geometry=new T.SphereGeometry(1,12,8))=>{
  let m=new T.Mesh(geometry,new T.MeshStandardMaterial({color:c,roughness:.6}))
  parent.add(m);m.scale.set(w,h,d);m.position.set(x,y,z);return m
 }
 if(o.wrap){
  ornament(head,o.shirt,0,.17,-.044,.147,.166,.14)
  ornament(body,o.shirt,0,1.483,-.032,.182,.109,.147)
  ornament(head,gold,.124,.109,.018,.013,.018,.015)
 }else if(o.hair===1||o.hair===3){
  ornament(head,o.hair===3?'#8c3340':o.shirt,0,.264,0,.152,.094,.158)
  ornament(head,gold,0,.243,0,.153,.014,.161)
  if(o.hair===1)ornament(head,o.shirt,0,.234,.142,.139,.016,.097)
  else ornament(head,gold,0,.363,0,.027,.027,.027)
 }
 const mouth=ornament(head,'#742c38',0,.053,.119,.024,.004,.005)
 for(const s of [-1,1]){
  let arm=part('Arm'+s,.212*s,1.4,0),leg=part('Leg'+s,.083*s,.87,0)
  arms.push({s,arm,elbow:part('Wrist'+s,.27*s,1.12,0,arm)})
  legs.push({s,leg,knee:part('Shin'+s,.096*s,.485,0,leg)})
  if(o.face===1){
   ornament(head,ink,.048*s,.125,.131,.044,.03,.009)
   ornament(head,gold,.048*s,.125,.129,.047,.034,.006)
  }
  if(o.face===2)ornament(head,'#ac514c',.069*s,.094,.105,.024,.006,.006)
  if(o.hair===2){ornament(head,ink,.134*s,.111,0,.039,.065,.062);ornament(head,mint,.164*s,.111,0,.014,.04,.04)}
  if(o.back===2)part('Wing'+s,0,1.37,-.16)
  if(o.back===4){ornament(body,ink,.108*s,1.16,-.21,.101,.315,.092);ornament(body,mint,.108*s,.897,-.21,.071,.062,.073)}
 }
 if(o.back===1){
  ornament(body,'#3c4952',0,1.172,-.184,.228,.312,.118)
  ornament(body,'#976043',0,1.21,-.253,.187,.176,.064)
  ornament(body,gold,0,1.186,-.32,.026,.039,.012)
 }
 let cape=o.back===3?part('Cape',0,1.41,-.12):null
 let shadow=new T.Mesh(new T.CircleGeometry(.325,24),new T.MeshBasicMaterial({color:'#202239',transparent:true,opacity:.23,depthWrite:false}))
 root.add(shadow);shadow.rotation.x=-PI/2;shadow.position.y=.024
 return {root,body,head,arms,legs,eyes:[],mouth,cape,shadow,o}
}
// Tumpuan kaki bergantian. Saat menapak, kaki bergerak ke belakang
// sejauh perpindahan badan. Saat mengayun, lutut menekuk dan kaki terangkat.
export function footwork(r,phase,blend,run){
 if(!(blend>.001))return
 const u=(phase/PI)%1,arc=Math.sin(PI*u),step=run?1.27:.92
 const contact=run?.66:.9,reach=step*contact*.5
 const drop=(.017+(1-arc*arc)*(run?.12:.113))*blend
 r.body.position.y=-drop
 r.body.rotation.x=(run?.17:.048)*blend
 r.body.rotation.y=-.09*cos(phase)*blend
 for(const {s,leg,knee} of r.legs){
  const f=(phase/PI+(s<0?1:0))%2
  const t=Math.max(0,(f-contact)/(2-contact))
  const z=blend*(f<contact?reach-f*step:reach*(t*t*(6-4*t)-1))
  const h=.79-drop-blend*(run?.285:.154)*sin(PI*t)**2
  const a=.385,b=.405
  const angle=Math.acos(Math.max(-1,Math.min(1,(z*z+h*h-a*a-b*b)/(2*a*b))))
  leg.rotation.x=-Math.atan2(z,h)-Math.atan2(b*sin(angle),a+b*cos(angle))
  knee.rotation.x=angle
 }
}
// Jejak kaki warga dan pekerja. Satu telapak menopang tubuh selama kaki lain berayun.
const soleTransform=new T.Matrix4()
export function npcFeet(r,phase,blend){
 const {body,legs}=r
 body.position.y=0
 body.rotation.x=.055*blend
 body.rotation.y=.047*Math.sin(phase)*blend
 body.updateMatrix()
 let floor=Infinity
 for(const {leg,knee,s} of legs){
  const u=(phase/PI+(s<0?1:0))%2,t=Math.max(0,u-1)
  const reach=blend*(.47+.29*blend)*(u<1?.5-u:t*t*(3-2*t)-.5)
  const h=.789-blend*(.036+.13*sin(PI*t)**2)-.17*reach*reach
  const bend=Math.acos(Math.max(-1,Math.min(1,(reach*reach+h*h-.385**2-.405**2)/(2*.385*.405))))
  leg.rotation.x=-Math.atan2(reach,h)-Math.atan2(.405*sin(bend),.385+.405*cos(bend))-body.rotation.x
  knee.rotation.x=bend
  const shoe=knee.children[0]
  leg.updateMatrix();knee.updateMatrix();shoe.updateMatrix()
  soleTransform.copy(body.matrix).multiply(leg.matrix).multiply(knee.matrix).multiply(shoe.matrix)
  const e=soleTransform.elements,v=shoe.geometry.attributes.position.array
  for(let j=0;j<v.length;j+=3)floor=Math.min(floor,e[1]*v[j]+e[5]*v[j+1]+e[9]*v[j+2]+e[13])
 }
 body.position.y=.002-floor
}
export function motion(r,p,t){
 const {root,body,head,arms,legs,cape,mouth,shadow,o}=r
 if(p.duet)t=p.beat
 const sit=p.e==='sit',dance=p.e==='dance',air=p.air,wave=p.e==='wave'
 const phase=p.phase??(t*(p.m===2?15.83:11.78)%(PI*2))
 const blend=p.blend??(p.m?1:0)
 const stride=p.stride??(cos(phase)*blend*.83)
 body.rotation.y=0
 root.position.set(p.x,p.y||0,p.z);root.scale.setScalar(p.scale||1)
 root.rotation.y=(p.r||0)+(dance?sin(t*6)*.75:0)
 body.position.y=sit?-.36:air?0:dance?.13*abs(sin(t*6)):.009*sin(t*3)+.046*abs(stride)
 body.rotation.x=air?.15:abs(stride)*.073
 shadow.visible=!air&&!sit
 head.rotation.set(.024*sin(t*3),.07*sin(t*1.6),dance?.22*sin(t*7):0)
 mouth.scale.y=p.food>=0?.008+.006*sin(t*13):o.face===3?.014:.004
 if(cape){cape.visible=!sit;cape.rotation.x=.08+abs(stride)*.31+.045*sin(t*4)+(air?.58:0)}
 for(const {s,arm,elbow} of arms){
  arm.rotation.set(s*stride*.68-.05,0,s*(air?1.46:.05))
  elbow.rotation.set(-.14-.55*abs(stride),0,0)
  if(sit){arm.rotation.x=-.39;elbow.rotation.x=-.84}
  if(p.rod!=null){
   arm.rotation.x=-.78-.2*p.rod;arm.rotation.z=s===1?-.56:.04
   elbow.rotation.x=-1.04+(s===1?.22*sin(t*12):0)
  }
  if(p.e==='cheer'||dance||wave&&s===-1){arm.rotation.z=s*(dance?1.6+.63*sin(t*6):2.34);elbow.rotation.z=s*.46*sin(t*9)}
  if(p.duet==='five'){
   const lift=Math.min(1,Math.max(0,Math.min(t-.33,1.85-t)*2))
   arm.rotation.set(-.12,0,.06*s);elbow.rotation.set(-.17,0,0)
   if(s===(p.side?1:-1)){
    arm.rotation.x-=lift*1.64
    elbow.rotation.x-=lift*.91
   }
  }
  if(p.duet==='ball'){
   arm.rotation.set(-1.08-.37*sin(t*4),0,s*.18)
   elbow.rotation.set(-.87+.33*sin(t*4),0,-s*.18)
  }
  if(p.duet==='suit'&&p.e!=='cheer'&&s===-1){
   arm.rotation.set(-.74+.29*sin(t*7),0,-.12);elbow.rotation.set(-1.27,0,.3)
  }
  if(p.food>=0&&s===-1){let a=.5-.5*cos(t*4.3);arm.rotation.x=-.66-.52*a;arm.rotation.z=.17*a;elbow.rotation.set(-.61-1.34*a,0,.59*a)}
 }
 for(const {s,leg,knee} of legs){
  leg.rotation.x=sit?-1.54:air?-.68+s*.43:-s*stride*.66
  knee.rotation.x=sit?1.51:air?.91:Math.max(0,s*stride)*.82
 }
 if(dance&&p.duet){
  body.rotation.z=.13*sin(t*6);head.rotation.y=-.29*sin(t*6)
  for(const {s,leg,knee} of legs){leg.rotation.x=-.56*Math.max(0,s*sin(t*6));knee.rotation.x=-leg.rotation.x*1.8}
 }else body.rotation.z=0
 fitVest(r,p)
 if(p.dockWalker)npcFeet(r,phase,blend)
 else if(!sit&&!air&&!dance)footwork(r,phase,blend,p.m===2)
}
const crowds=new WeakMap()
export function cast(scene,entries){
 let pool=crowds.get(scene)
 if(!pool){pool=new Map();crowds.set(scene,pool)}
 for(const rig of pool.values())rig.root.visible=false
 for(const {p,t} of entries){
  let key=[p.o.skin,p.o.shirt,p.o.pants,p.o.shoes,p.o.hair,p.o.face,p.o.back].join(':')
  while(pool.get(key)?.root.visible)key+='+'
  let rig=pool.get(key)
  if(!rig){rig=traveller(scene,p.o);pool.set(key,rig)}
  rig.root.visible=true;motion(rig,p,t)
 }
 for(const [key,r] of pool)if(!r.root.visible&&pool.size>entries.length+3){
  r.root.traverse(n=>{n.geometry?.dispose();n.material?.dispose()});scene.remove(r.root);pool.delete(key)
 }
}
