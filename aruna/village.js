// Desa Aruna. Satuan dunia dalam meter.
import * as T from './three.module.min.js'
import {ruralCanvas} from './rural.js'
const pi=Math.PI,{sin,cos,abs}=Math
let seed=913
const random=()=> (seed=seed*16807%2147483647)/2147483647
export const wardrobe=['#175744','#277677','#a64538','#596062','#578345','#7b4275','#365478','#93412b','#ad7732','#983b5c','#316e66','#325177','#346b75','#a3552c','#803651','#365372','#456437','#9d6b2f']
export function style(i){
let k=i<0?17:i
return {i,cloth:i<0?'#ae5226':wardrobe[k%wardrobe.length],skin:['#ba734b','#d4996f','#c58358','#b57b55','#bd7851','#d69a75'][k%6],scarf:[1,2,5,9,10].includes(i)||i>=12&&i%3===1,hat:[0,3,8].includes(i)||i>=12&&i%4===0,grey:[3,7,8].includes(i)||i>12&&i%7===0,spec:[1,3,4,10,11].includes(i)||i>=12&&i%6===0}}
export const plots=[],trees=[]
for(let r=-3;r<=2;r++)for(let c=-3;c<=2;c++){
let x=r*24+12,z=c*24+12,home=(r===-1&&c===0||r===0&&c===-1||random()>.45)&&!(r===0&&c===0)
plots.push({x,z,home,color:['#f1d49d','#e6ddc1','#9ab8a5','#cbac82'][plots.length%4]})
for(let n=0;n<(home?5:2);n++)trees.push({x:x+(n%2?1:-1)*(7+random()*1.8),z:z+(n<2?6:-7)+random()*2,h:4+random()*4,palm:n%3!==2})
}
export function clearPath(x,z){return abs(x)<60&&abs(z)<60&&!plots.some(q=>q.home&&abs(x-q.x)<5.3&&abs(z-q.z)<4.9)}
export function createWorld(canvas){
let gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
if(!gl)return ruralCanvas(canvas,plots,trees,style)
const render=new T.WebGLRenderer({canvas,context:gl,antialias:true})
render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.055,420),light=new T.DirectionalLight(0xffe1ab,2.3)
const skyLight=new T.HemisphereLight(0xfff8ef,0x9b8d69,1.9)
scene.add(skyLight,light,light.target)
light.castShadow=true;light.shadow.mapSize.set(1536,1536);Object.assign(light.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.1,far:145});light.shadow.normalBias=.018;light.shadow.bias=-.00018
scene.fog=new T.FogExp2(0xece9c6,.013)
const sky=new T.Mesh(new T.SphereGeometry(285,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{sunny:{value:1}},vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec3 ray;uniform float sunny;
float h(vec2 p){return fract(sin(dot(p,vec2(45.1,79.7)))*5429.);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(ray);float y=max(d.y,0.);vec2 p=d.xz/(y+.01)*1.35;float clouds=n(p)*.52+n(p*2.3)*.26+n(p*4.9)*.16+n(p*8.)*.06;
vec3 c=mix(vec3(.99,.92,.72),vec3(.13,.52,.78),smoothstep(.0,.54,y));c=mix(c,vec3(1.,.976,.91),smoothstep(.51,.77,clouds)*.9);
float a=length(d-normalize(vec3(-.54,.4,-1.)));c+=vec3(1.,.86,.46)*(.064/(.05+a)+1.-smoothstep(.038,.042,a));gl_FragColor=vec4(mix(vec3(.085,.144,.24),c,sunny),1.);}`}))
scene.add(sky)
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,16,12),can=new T.CylinderGeometry(.5,.5,1,12),leaf=new T.IcosahedronGeometry(1,1),cone=new T.ConeGeometry(1,1,8),materials=new Map(),batches=new Map()
function mat(c){if(c.isMaterial)return c;if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.88}));return materials.get(c)}
function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function piece(shape,c,x,y,z,w,h,d,parent,rx=0,ry=0,rz=0){
let m=mat(c),o=parent?new T.Mesh(shape,m):new T.Object3D()
o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ')
if(parent){parent.add(o);o.castShadow=o.receiveShadow=true}
else{let key=shape.id+'-'+m.id;if(!batches.has(key))batches.set(key,[shape,m,[]]);o.updateMatrix();batches.get(key)[2].push(o.matrix)}
return o}
const box=(...args)=>piece(cube,...args),orb=(...args)=>piece(ball,...args),tube=(...args)=>piece(can,...args)
function surface(base,kind,repeat){
let a=document.createElement('canvas');a.width=a.height=512;let c=a.getContext('2d');c.fillStyle=base;c.fillRect(0,0,512,512)
for(let j=0;j<27000;j++){c.fillStyle=random()<.45?'#291d1230':'#fff2bb38';c.fillRect(random()*512,random()*512,random()*4+1,random()*2+1)}
if(kind==='roof')for(let i=0;i<512;i+=16){c.fillStyle='#67281588';c.fillRect(i,0,3,512);c.fillStyle='#ffbc8644';c.fillRect(i+4,0,2,512);if(i%32===0){c.fillStyle='#441f1b99';c.fillRect(0,i,512,2)}}
if(kind==='wood')for(let i=0;i<512;i+=32){c.fillStyle='#271b1388';c.fillRect(i,0,2,512)}
let t=new T.CanvasTexture(a);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.045,roughness:1})}
const ground=surface('#77934a','',[36,36]),earth=surface('#c0a071','',[1,50]),tile=surface('#ab5131','roof',[2,1]),boards=surface('#89502f','wood',[1,1])
box(0,-.15,0,205,.24,205,ground)
for(let i=-48;i<=48;i+=24){box(i,-.022,0,4.2,.045,144,earth);box(0,-.016,i,4.2,.045,144,earth,null,0,pi/2)}
for(let ring=0;ring<2;ring++)for(let i=0;i<52;i++){
let a=i*2*pi/52,h=17+random()*30+ring*24,d=98+ring*37
piece(cone,ring?'#5a8073':'#466e4a',d*sin(a),h*.16-8,d*cos(a),34,h,33,null,0,a)}
const rice=['#91ad35','#bac554','#80993b','#aec047'],timber='#613822'
for(let {x,z,home,color} of plots){
if(home){
box(x,.24,z,9.8,.54,8.9,'#938476');box(x,2.04,z,8.8,3.1,6.6,color)
for(let s of [-1,1]){
box(x,4.45,z+s*2.28,10.9,.19,5.76,tile,null,s*.447)
box(x,2.67,z+s*3.99,10.25,.12,2.46,tile,null,s*.24)
box(x,1.48,z+s*3.34,1.46,2.16,.14,boards)
box(x+.48,1.42,z+s*3.43,.08,.08,.08,'#f4cc62')
for(let j of [-4,-2,2,4])tube(timber,x+j,1.56,z+s*4.31,.16,2.46,.16)
for(let j of [-2.64,2.64]){
box(x+j,1.77,z+s*3.36,1.6,1.49,.12,'#362c25')
for(let k of [-.34,.34])box(x+j+k,1.8,z+s*3.435,.58,1.2,.059,'#536862')
box(x+j,1.79,z+s*3.48,1.56,.062,.062,timber)}
box(x, .14,z+s*4.72,2.1,.27,.58,'#938476')
for(let j=0;j<10;j++)box(x+4.4*s,3.62+j*.17,z,.18,.18,6.8-j*.67,boards)
for(let j=-9;j<=9;j+=1.5){if(abs(j)<2)continue;tube('#8a6839',x+j,.51,z+8*s,.085,1.06,.085)}
for(let j of [-5.6,5.6])for(let k of [.4,.8])box(x+j,k,z+8*s,7.4,.075,.08,'#b48c57')
}
tube('#77331d',x,5.78,z,.36,11,.36,null,0,0,pi/2)
}else{
for(let n=0;n<4;n++){
let Z=z-7.2+4.8*n,col=rice[Math.floor(random()*4)]
box(x,.045,Z,18.6,.1,4.47,col)
box(x,.09,Z-2.28,19,.19,.26,'#656b32')
for(let r=0;r<12;r++)box(x,.15,Z-2+r*.35,18,.17,.15,col)
for(let j=0;j<600;j++)piece(cone,col,x+random()*18-9,.325,Z+random()*4.3-2.15,.085,.34+random()*.35,.088,null,0,0,random()*.54-.27)
}
box(x-9.28,.055,z,.69,.04,19.2,'#79a89c')
}}
for(let {x,z,h,palm} of trees){
tube('#715139',x,h/2,z,palm?.23:.46,h,palm?.23:.46)
if(palm){for(let j=0;j<10;j++){
let a=j*2.4,b=random()*1.25
for(let n=0;n<5;n++){let l=n*.68,H=h+.6+b*l-.46*l*l
piece(leaf,j%2?'#37642e':'#527c2d',x+l*sin(a),H,z+l*cos(a),.47-n*.07,.087,.69,null,Math.atan(.92*l-b),a)}}}
else for(let n=0;n<11;n++){let a=n*2.4;piece(leaf,['#285835','#476e2b','#638739'][n%3],x+sin(a)*1.46,h+random()*1.8-1.1,z+cos(a)*1.55,1.9,1.82,1.82)}
}
for(let i=0;i<7e3;i++){let x=random()*122-61,z=random()*122-61;if(abs(x-Math.round(x/24)*24)<2.1||abs(z-Math.round(z/24)*24)<2.1)continue
piece(cone,i%2?'#829b37':'#66782b',x,.11,z,.07,random()*.44,.07,null,0,0,random()*.6)}
for(let [shape,m,arr] of batches.values()){let g=new T.InstancedMesh(shape,m,arr.length);arr.forEach((a,i)=>g.setMatrixAt(i,a));g.castShadow=shape!==cone&&shape!==leaf;g.receiveShadow=true;scene.add(g)}
// Avatar berengsel di panggul, bahu, siku, lutut dan leher.
function rig(i){
let {cloth,skin,hat,scarf,grey,spec}=style(i),hair=grey?'#98948b':'#231c19',pants=scarf?'#463148':'#28343b',root=group(scene),body=group(root),head=group(body,0,1.59,0),arms=[],legs=[],eyes=[]
let shade=orb('#352816',0,.013,0,.39,.009,.23,root);shade.castShadow=false
tube(skin,0,1.45,0,.165,.22,.165,body)
orb(cloth,0,1.167,0,.26,.36,.158,body)
tube(cloth,0,1.05,0,.47,.36,.296,body)
if(scarf)piece(cone,cloth,0,.8,0,.36,1.29,.28,body)
for(let j=0;j<4;j++)orb('#d2ae68',0,1.33-j*.107,.161,.012,.012,.008,body)
for(let s of [-1,1]){
let arm=group(body,s*.252,1.36,0),elbow=group(arm,0,-.307,0),leg=group(body,s*.125,.865,0),knee=group(leg,0,-.413,0)
arm.rotation.z=s*.14
orb(cloth,0,-.112,0,.09,.199,.093,arm)
tube(cloth,0,-.239,0,.148,.14,.15,arm)
orb(skin,0,-.128,0,.058,.18,.067,elbow)
orb(skin,0,-.332,.016,.052,.099,.066,elbow)
arms.push({arm,elbow,s});legs.push({leg,knee,s})
orb(pants,0,-.17,0,.119,.291,.124,leg)
tube(pants,0,-.19,0,.178,.39,.176,knee)
orb('#31231e',0,-.377,.053,.098,.081,.165,knee)
orb(skin,.145*s,.079,0,.034,.054,.023,head)
let eye=group(head,s*.064,.097,.138);eyes.push(eye)
orb('#fff4df',0,0,0,.032,.014,.012,eye);orb('#30231a',0,0,.011,.012,.013,.006,eye)
orb('#ffffff',-.004,.005,.017,.003,.003,.002,eye)
orb(hair,s*.064,.126,.141,.043,.008,.009,head,0,0,-s*.1)
if(spec){piece(new T.TorusGeometry(.05,.004,6,22),'#3a3031',s*.064,.096,.164,1,.83,1,head);box('#312825',0,.1,.164,.03,.005,.005,head)}
if(i===-1){box('#3e3226',s*.15,1.22,.12,.046,.42,.034,body)}
}
if(i===-1){orb('#304e44',0,1.18,-.19,.225,.27,.125,body);box('#6d8057',0,1.12,-.291,.292,.174,.068,body)}
orb(skin,0,.096,0,.155,.197,.161,head)
orb(skin,0,.012,.039,.127,.116,.111,head)
orb(skin,0,.061,.156,.022,.042,.029,head)
if(scarf){orb(cloth,0,.086,-.058,.192,.243,.198,head);orb(cloth,0,-.115,0,.241,.12,.181,head)
for(let s of [-1,1])orb(cloth,s*.151,.025,.028,.044,.207,.102,head,0,0,s*.11)}
else{orb(hair,0,.207,-.031,.168,.105,.17,head);orb(hair,0,.105,-.087,.164,.151,.104,head)
if(hat)tube('#212122',0,.274,-.005,.343,.135,.338,head)
else for(let j=0;j<7;j++)orb(hair,(j-3)*.039,.235+.018*sin(i+j),.071,.047,.056,.071,head)
if(grey||i===0)orb(hair,0,.025,.149,.066,.014,.012,head)}
let mouth=orb('#803f36',0,.002,.152,.044,.006,.007,head)
return {root,body,head,eyes,legs,arms,mouth}}
let rigs=new Map()
function avatar(a,t,speaking,camera){
if(!rigs.has(a.i))rigs.set(a.i,rig(a.i))
let {root,body,head,eyes,legs,arms,mouth}=rigs.get(a.i)
root.visible=true;root.position.set(a.x,.04,a.z);root.rotation.y=a.rot
let stride=a.stride,beat=sin(2*t+a.i)
body.position.y=.012*beat+.042*abs(stride);head.rotation.y=.09*sin(t+a.i);head.rotation.x=.035*sin(t*2)+.055*(speaking?1:0)*sin(t*4)
eyes.forEach(o=>o.scale.y=sin(t*2+a.i)>.991?.1:1)
mouth.scale.y=speaking?.012+.014*abs(sin(t*14)):.005
for(let {s,arm,elbow} of arms){arm.rotation.x=s*stride*.51-.045+.04*beat;elbow.rotation.x=-.19-(speaking&&s===1?.92+.28*beat:.17*abs(stride))}
for(let {leg,knee,s} of legs){leg.rotation.x=-s*.54*stride;knee.rotation.x=.06+Math.max(0,stride*s)*.75}
if(camera)root.rotation.y=pi-.12}
let lastW=0,lastH=0
return function draw(f){
let {W,H,p,yaw,t,actors,focus,say,night}=f
if(lastW!==W||lastH!==H){render.setPixelRatio(Math.min(1.45,devicePixelRatio));render.setSize(W,H,false);lastW=W;lastH=H}
cam.aspect=W/H;cam.clearViewOffset();cam.fov=focus?37:55
if(focus){
cam.position.set(focus.x,1.59,focus.z-1.58);cam.lookAt(focus.x,1.42,focus.z)
cam.setViewOffset(W,H,W>800?W*.245:0,W>800?0:H*.32,W,H)
}else{
cam.position.set(p.x-4.65*sin(yaw),2.19,p.z+4.65*cos(yaw))
cam.lookAt(p.x+3*sin(yaw),1.43,p.z-3*cos(yaw))}
cam.updateProjectionMatrix()
sky.position.copy(cam.position);sky.material.uniforms.sunny.value=night?.13:1
scene.fog.color.set(night?'#354956':'#ecedce')
light.position.set(cam.position.x-29,48,cam.position.z+20);light.target.position.copy(cam.position)
light.intensity=night?1:2.25;skyLight.intensity=night?1.25:1.9
for(let o of rigs.values())o.root.visible=false
for(let a of actors)if(focus?a===focus:Math.hypot(a.x-p.x,a.z-p.z)<27)avatar(a,t,a===focus&&say,a===focus)
render.render(scene,cam)}
}
