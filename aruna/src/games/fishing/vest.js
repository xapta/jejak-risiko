import * as T from '../../../three.module.min.js'
const orange=0xff611c,navy=0x102739,reflect=0xfff6bd
function block(parent,c,x,y,z,w,h,d){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.66}))
 m.position.set(x,y,z);parent.add(m);return m
}
const ease=(a,b,t)=>{const f=T.MathUtils.clamp((t-a)/(b-a),0,1);return f*f*(3-2*f)}
function vest(parent){
 const root=new T.Group();parent.add(root)
 const panels=[],clips=[]
 block(root,orange,0,1.22,-.159,.424,.47,.124)
 block(root,navy,0,1.19,-.225,.423,.052,.015)
 block(root,reflect,0,1.357,-.226,.325,.052,.017)
 for(const s of [-1,1]){
  const wing=new T.Group();root.add(wing);panels.push({s,wing})
  wing.position.set(s*.19,1.22,-.13)
  const pad=block(wing,orange,-s*.078,0,.297,.204,.465,.132)
  pad.rotation.z=-s*.043
  block(wing,orange,s*.008,-.08,.127,.059,.28,.3)
  block(wing,orange,-s*.052,.218,.115,.123,.084,.36).rotation.x=.13
  block(wing,reflect,-s*.068,.124,.369,.092,.102,.015)
  for(const h of [-.16,.003]){
   block(wing,navy,-s*.078,h,.369,.224,.041,.019)
   block(wing,navy,s*.038,h,.125,.017,.041,.45)
  }
 }
 for(const h of [1.06,1.223]){
  const buckle=block(root,0x263340,0,h,.262,.097,.062,.036)
  block(buckle,0xd6e2dd,0,0,.022,.051,.024,.008);clips.push(buckle)
 }
 return {root,panels,clips}
}
// Tiga bagian adegan: mengangkat rompi, memasukkan kedua lengan, mengunci gesper.
export function fitVest(rig,p){
 if(!p.vest){if(rig.vest)rig.vest.root.visible=false;return}
 const {root,panels,clips}=rig.vest??=vest(rig.body)
 root.visible=true
 const t=p.fitting??9,up=ease(.35,1.85,t),down=ease(1.84,3.35,t),wrap=ease(3,4.2,t)
 root.position.set(0,-.28+1.1*up-.82*down,.45*(1-up)-.12*(up-down))
 root.rotation.x=-.24*(1-up)
 for(const {s,wing} of panels)wing.rotation.y=s*.94*(1-wrap)
 clips.forEach((clip,i)=>clip.visible=t>=4.33+i*.78)
 if(p.fitting==null)return
 const fasten=ease(3.45,4.15,t)-ease(5.3,6.2,t)
 rig.head.rotation.x=.28*(1-up)+.37*fasten-.24*(up-down)
 for(const {arm,elbow,s} of rig.arms){
  const reach=ease(.08,.6,t)-ease(2.3,3.4,t)
  arm.rotation.x=-.14-reach*(.94+1.55*up)-.52*fasten
  arm.rotation.z=s*(.12+.68*(up-down)+.17*fasten)
  elbow.rotation.x=-.17-.49*reach-(1.19+.25*Math.sin(t*7))*fasten
  elbow.rotation.z=-s*.98*fasten
 }
}
export function kiosk(scene){
 const g=new T.Group();scene.add(g);g.position.set(50,0,20.5)
 block(g,navy,0,1.27,-.9,4.2,2.55,.16)
 for(const x of [-2,2])for(const z of [-.85,.85])block(g,0xf2ca80,x,1.31,z,.13,2.62,.13)
 for(let j=0;j<10;j++){
  const c=j%2?0x08877d:0xffefcb,x=(j-4.5)*.47
  block(g,c,x,2.88,0,.47,.14,2.65).rotation.x=.08
  block(g,c,x,2.68,1.28,.47,.26,.075)
 }
 block(g,0x157079,0,.48,.68,4,.92,.64)
 block(g,0xffd89a,0,.96,.68,4.14,.11,.76)
 for(let j=-2;j<=2;j++){
  const v=vest(g);v.root.position.set(j*.75,.04,-.46);v.root.scale.setScalar(1.16)
 }
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=144
 const ctx=canvas.getContext('2d');ctx.fillStyle='#102d42';ctx.fillRect(0,0,1024,144)
 ctx.fillStyle='#ffdf9e';ctx.font='900 83px sans-serif';ctx.textAlign='center';ctx.fillText('SEWA PELAMPUNG',512,103)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const sign=new T.Mesh(new T.PlaneGeometry(4.14,.59),new T.MeshBasicMaterial({map}))
 sign.position.set(0,2.3,1.13);g.add(sign)
}
export function fittingCamera(t){
 const push=ease(.15,2.85,t),detail=ease(3.25,4.08,t)-ease(5.3,6.7,t)
 const arc=-.74+1.17*push-.46*detail+.4*ease(5.35,7,t)
 const d=4.2-1.43*push-1.33*detail+1.04*ease(5.38,7,t)
 const y=1.62+.49*push-.75*detail-.52*ease(5.4,7,t)
 const aim=1.19+.35*push-.33*detail-.48*ease(5.5,7,t)
 return {x:50+d*Math.sin(arc),y,z:23.3+d*Math.cos(arc),angle:-arc,slope:(y-aim)/d,fov:(innerWidth<innerHeight?53:43)-7*detail}
}
