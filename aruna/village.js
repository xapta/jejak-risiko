// Kota Aruna. Satuan dunia dalam meter.
import * as T from './three.module.min.js'
import {ruralCanvas,frontage} from './rural.js'
const pi=Math.PI,{sin,cos,abs}=Math
let seed=913
const random=()=> (seed=seed*16807%2147483647)/2147483647
export const wardrobe=['#175744','#277677','#a64538','#596062','#578345','#7b4275','#365478','#93412b','#ad7732','#983b5c','#316e66','#325177','#346b75','#a3552c','#803651','#365372','#456437','#9d6b2f']
export function style(i){
let k=i<0?17:i
return {i,cloth:i<0?'#ae5226':wardrobe[k%wardrobe.length],skin:['#ba734b','#d4996f','#c58358','#b57b55','#bd7851','#d69a75'][k%6],scarf:[1,2,5,9,10].includes(i)||i>=12&&i%3===1,hat:[0,3,8].includes(i)||i>=12&&i%4===0,grey:[3,7,8].includes(i)||i>12&&i%7===0,spec:[1,3,4,10,11].includes(i)||i>=12&&i%6===0}}
export const plots=[],trees=[]
const names=['GALERI  ARUNA','KOPI  SENJA','BANK  ARUNA','PUSAT  DATA','KOPERASI','PASAR  KOTA','BALAI  KOTA','TRANSIT','PUSTAKA','STUDIO  08','RUANG  KERJA','KLINIK']
for(let r=-3;r<=2;r++)for(let c=-3;c<=2;c++){
let x=r*24+12,z=c*24+12,id=plots.length,kind=(id*5+Math.floor(id/6)*3)%12
if(r===0&&c===0)kind=1
if(r===-1&&c===0)kind=4
if(r===0&&c===-1)kind=6
let park=(r===-1&&c===-1)||(r===1&&c===1)||(r===-2&&c===1)
plots.push({x,z,home:!park,kind,name:names[kind],h:[20,14,45,28,11,14,18,34,25,39,56,22][kind],w:6.5})
for(let s of [-1,1]){
trees.push({x:x+8.5*s,z:z+3.6*s,h:4.8+random()*1.8,palm:id%4===0})
trees.push({x:x-2.9*s,z:z+8.35*s,h:5.1+random()*1.7,palm:false})
if(park)trees.push({x:x+s*4,z:z-s*3,h:6.6,palm:true})}}
import {cascade,poseAir,cartSign,poseZoo,venue,kkmpFront,riverBlocked,livery,terminalSign} from './venues.js'
let district=null
export let site=null
export function layout(i,r){
district=r;seed=913+31*(i+1)
site=i<0?null:venue(i)
}
export function clearPath(x,z,camera=false){
if(camera&&site?.fleet.some(b=>abs(b.x-x)<b.w/2+.25&&abs(b.z-z)<b.d/2+.25))return false
if(site?.i===7&&!(camera&&z>-35&&z<-17)&&riverBlocked(x,z))return false
if(abs(x)>=59||abs(z)>=59)return false
return site?!site.walls.some(q=>abs(x-q.x)<q.w/2+.28&&abs(z-q.z)<q.d/2+.28):!plots.some(q=>q.home&&abs(x-q.x)<6.85&&abs(z-q.z)<6.85)
}
export function createWorld(canvas){
let gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
if(!gl)return ruralCanvas(canvas,plots,trees,style,site,clearPath)
const render=new T.WebGLRenderer({canvas,context:gl,antialias:true})
render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.055,420),light=new T.DirectionalLight(0xffe1ab,2.3)
const skyLight=new T.HemisphereLight(0xfff8ef,0x9b8d69,1.9)
scene.add(skyLight,light,light.target)
light.castShadow=true;light.shadow.mapSize.set(1536,1536);Object.assign(light.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.1,far:145});light.shadow.normalBias=.018;light.shadow.bias=-.00018
scene.fog=new T.FogExp2(0xc9d8e0,.009)
const sky=new T.Mesh(new T.SphereGeometry(285,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{sunny:{value:1}},vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec3 ray;uniform float sunny;
float h(vec2 p){return fract(sin(dot(p,vec2(45.1,79.7)))*5429.);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(ray);float y=max(d.y,0.);vec2 p=d.xz/(y+.01)*1.35;float clouds=n(p)*.52+n(p*2.3)*.26+n(p*4.9)*.16+n(p*8.)*.06;
vec3 c=mix(vec3(.99,.92,.72),vec3(.13,.52,.78),smoothstep(.0,.54,y));c=mix(c,vec3(1.,.976,.91),smoothstep(.51,.77,clouds)*.9);
float a=length(d-normalize(vec3(-.54,.4,-1.)));c+=vec3(1.,.86,.46)*(.064/(.05+a)+1.-smoothstep(.038,.042,a));gl_FragColor=vec4(mix(vec3(.085,.144,.24),c,sunny),1.);}`}))
if(site){
let colors=site.sky.map(c=>new T.Color(c))
sky.material.uniforms.zenith={value:colors[0]};sky.material.uniforms.horizon={value:colors[1]}
sky.material.fragmentShader='uniform vec3 zenith;uniform vec3 horizon;'+sky.material.fragmentShader.replace('vec3(.99,.92,.72),vec3(.13,.52,.78)','horizon,zenith').replace('vec3(.085,.144,.24)','mix(horizon,zenith,smoothstep(.0,.55,y))')
}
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
if(kind==='stone')for(let i=0;i<512;i+=64){c.fillStyle='#43555b66';c.fillRect(i,0,1,512);c.fillRect(0,i,512,1)}
let t=new T.CanvasTexture(a);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.045,roughness:1})}

const block=(x,y,z,w,h,d,color,...rest)=>box(color,x,y,z,w,h,d,...rest)
if(site?.i===4||site?.i===9||site?.i===0){
let map=new T.CanvasTexture(terminalSign(site.i===9,site.i===0));map.colorSpace=T.SRGBColorSpace
const sign=new T.Mesh(new T.PlaneGeometry(14,1.53),new T.MeshBasicMaterial({map}))
sign.position.set(-12,site.i===9?2.48:5.35,site.i===9?9.74:17.11);sign.rotation.y=pi
if(site.i===0){sign.position.set(-12,4.72,-6.65);sign.rotation.y=0}
scene.add(sign)}
let wildlife
const pose=new T.Object3D(),pigment=new T.Color()
const models=site?[...site.skyFleet,...site.zoo]:[]
if(models?.length){
wildlife=new T.InstancedMesh(new T.SphereGeometry(1,12,8),new T.MeshStandardMaterial({roughness:.87}),models.reduce((sum,a)=>sum+a.model.length,0))
wildlife.castShadow=wildlife.receiveShadow=true
wildlife.frustumCulled=false
scene.add(wildlife)}
const vehicles=[],paints=new Map()
const rolling=[]
for(let line of site?.rail||[]){
let root=group(scene)
rolling.push([line,root])
for(let q of line.details)box(q.c,q.shift,q.y,q.z,q.w,q.h,q.d,root)}
for(let b of site?[...site.fleet,...site.rail.flatMap(a=>a.cars)]:[]){
const root=group(scene),{w,d,h}=b,r=h*.137
vehicles.push([b,root])
root.rotation.y=b.dir===1?0:pi
box(b.color,0,(h+.32)/2,0,w-.03,h-.32,d-.03,root)
if(!b.rail)box('#e6e4d7',-.35,h+.065,0,w*.53,.14,d*.73,root)
for(let j=0;j<4;j++){
let key=b.k*4+j,s=j%2?-1:1
if(!paints.has(key)){
let map=new T.CanvasTexture(livery(b,j));map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
paints.set(key,new T.MeshBasicMaterial({map}))}
let panel=new T.Mesh(new T.PlaneGeometry(j<2?w:d,h-.32),paints.get(key))
panel.position.set(j<2?0:w*.5*s,(h+.32)/2,j<2?d*.5*s:0)
panel.rotation.y=[0,pi,pi/2,-pi/2][j];root.add(panel)}
if(!b.rail)for(let s of [-1,1])for(let x of [-w*.32,w*.32]){
tube('#15202b',x,r,s*d*.465,2*r,.3,2*r,root,pi/2)
tube('#b3bfc1',x,r,s*(d*.465+.16),r,.05,r,root,pi/2)}
}
let falling=null
const glass=new Map(),windows=[],flow={value:0}
if(site?.i===7){
const strip=new T.PlaneGeometry(9,162,1,162)
const pos=strip.attributes.position
for(let j=0;j<pos.count;j++){
let z=Math.max(-37.95,pos.getY(j))
pos.setXYZ(j,pos.getX(j)+site.bend(z),.023,z)}
const water=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock:flow},
vertexShader:`varying vec2 p; void main(){p=vec2(uv.x*9.,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec2 p;uniform float clock;
void main(){
float x=p.x,z=p.y-clock*1.55;
float a=sin(x*4.+z*1.9+sin(z*3.-clock))*.4+sin(7.*x+3.*z)*.32+sin(18.*x+sin(9.*z+x)*2.+clock)*.28;
float edge=smoothstep(2.5,4.55,abs(x-4.5)+a*.34);
vec3 col=mix(vec3(.035,.51,.61),vec3(.35,.84,.76),edge+.21*a);
float glint=smoothstep(.58,.88,a+.28*edge);
gl_FragColor=vec4(mix(col,vec3(.92,1.,.97),glint),1.);}`})
scene.add(new T.Mesh(strip,water))
falling=new T.InstancedMesh(cube,new T.MeshBasicMaterial(),256)
falling.frustumCulled=false
scene.add(falling)
}
if(site){
const {ground,tiles,parts,i}=site
const emissions=new Map()
function paint(c){
if(!['#45e4fa','#ffb144','#fff3b0','#246298'].includes(c))return c
if(!emissions.has(c))emissions.set(c,new T.MeshBasicMaterial({color:c}))
return emissions.get(c)}
block(0,-.09,0,212,.16,212,surface(ground,'road',[26,26]))
for(let [n,{x,z,w,d,c}] of tiles.entries())block(x,-.006+n*.00025,z,w,.017,d,c)
for(let {x,y,z,w,h,d,c,shape} of parts){
if(shape==='oval')orb(paint(c),x,y,z,w/2,h/2,d/2)
else if(shape==='round')tube(paint(c),x,y,z,w,h,d)
else block(x,y,z,w,h,d,paint(c))}
for(let a of site.carts){
let map=new T.CanvasTexture(cartSign(a));map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
let panel=new T.Mesh(new T.PlaneGeometry(4,.69),new T.MeshBasicMaterial({map}))
panel.position.set(a.x+a.nx*1.23,2.31,a.z+a.nz*1.23)
panel.rotation.y=Math.atan2(a.nx,a.nz);scene.add(panel)}
const depot=site.kkmp
let texture=new T.CanvasTexture(kkmpFront());texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
const face=new T.Mesh(new T.PlaneGeometry(depot.w,depot.h),new T.MeshBasicMaterial({map:texture}))
face.position.set(depot.x,depot.h/2,depot.front+.018);scene.add(face)
for(let sign of [-1,1]){
let pitch=sign*Math.atan2(1.4,5.55),length=Math.hypot(5.55,1.4)
block(depot.x,4.87,depot.z+sign*2.775,18.8,.12,length,'#463845',null,pitch)
for(let j=-52;j<=52;j++)block(depot.x+j*.18,4.95,depot.z+sign*2.775,.032,.04,length,'#766272',null,pitch)}

}else{
const asphalt=surface('#454d55','road',[30,30])
block(0,-.15,0,208,.24,208,asphalt)
const lit=new T.MeshBasicMaterial({color:0xffe3a1}),white='#e5e4d7',black='#203343',steel='#687985',gold='#cf9b52'
function facade(q){
if(!glass.has(q.kind)){
let textures=[false,true].map(n=>{let t=new T.CanvasTexture(frontage(q,n));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})
let m=new T.MeshStandardMaterial({map:textures[0],emissiveMap:textures[0],emissive:0xffffff,emissiveIntensity:.27,roughness:.24,metalness:.16})
glass.set(q.kind,m);windows.push({m,textures})}
return glass.get(q.kind)}
// Trotoar utama bebas kendaraan di sepanjang sumbu utara–selatan.
const granite=surface('#babad0','stone',[1,3])
for(let z=-60;z<=60;z+=24){
block(0,-.012,z,6.06,.035,14,granite)
for(let s of [-1,1]){
block(s*1.52,.01,z,.14,.015,14,gold)
for(let j of [-5.9,0,5.9]){
tube(black,s*2.75,.43,z+j,.16,.86,.16);tube(lit,s*2.75,.75,z+j,.168,.09,.168)
}}}
for(let j=-48;j<=48;j+=24)for(let k=-48;k<=48;k+=24)for(let s of [-1,1]){
for(let i=-3;i<=3;i++){block(j+s*3.5,-.012,k+i*.81,1.65,.014,.39,white);block(j+i*.81,-.012,k+s*3.5,.39,.014,1.65,white)}
for(let i of [6,10,14,18]){if(j!==0)block(j+s*.11,-.012,k+i,.08,.008,2.3,gold);block(j+i,-.012,k+s*.11,2.3,.008,.08,gold)}}
for(let q of plots){
let {x,z,h,w,home,kind}=q
block(x,-.07,z,18,.15,18,'#babbb7')
for(let r=-8;r<=8;r++){
block(x,.012,z+r,18,.008,.018,'#858b8d');block(x+r,.013,z,.018,.008,18,'#858b8d')}
for(let s of [-1,1]){
block(x+s*7.78,.028,z,.24,.02,15.7,'#d3aa5a');block(x,.028,z+s*7.78,15.7,.02,.24,'#d3aa5a')
for(let k=0;k<18;k++){
let color=k%2?white:steel
block(x-8.5+k,.015,z+s*8.965,.998,.06,.105,color)
block(x+s*8.965,.015,z-8.5+k,.105,.06,.998,color)}
let X=x+s*8.42,Z=z-6*s
tube(black,X,2.57,Z,.114,5.1,.114);tube(steel,X,.5,Z,.2,.94,.2)
block(X+s*.55,5.12,Z,1.3,.1,.17,black);block(X+s,5.055,Z,.6,.044,.16,lit)
block(X-s*.43,3.55,Z,.76,1.65,.044,district?district[5]:kind%2?'#bf623f':'#007d82')
for(let j=0;j<3;j++)block(X-s*.43,3.9-j*.25,Z,.47,.059,.059,white,null,0,0,.25)
for(let j of [-1,1])block(x+1.75*s+j*.82,.24,z+s*8.48,.12,.44,.5,black)
for(let j=0;j<4;j++)block(x+1.75*s,.47,z+s*(8.24+j*.14),2,.1,.12,'#a4734b')
}
if(!home){
block(x,.1,z,13,.19,13,'#74945a');block(x,.16,z,7,.24,7,'#e4ddd1');block(x,.31,z,6.4,.04,6.4,'#60999f')
tube(white,x,1.04,z,.65,2,.65);tube(white,x,2,z,2.5,.16,2.5)
continue}
block(x,h/2,z,w*2,h,w*2,facade(q))
block(x,h+.12,z,13.24,.33,13.24,steel);block(x,h+.72,z,8,1.12,8,steel)
for(let s of [-1,1]){
block(x,4.42,z+s*6.55,13.9,.21,2.27,black);block(x+s*6.55,4.42,z,2.27,.21,13.9,black)
block(x,4.31,z+s*7.58,13.82,.056,.055,lit);block(x+s*7.58,4.31,z,.055,.056,13.82,lit)
for(let k of [-6.42,-3.25,3.25,6.42]){
let tone=kind%3===1?'#bb9873':kind%3===0?'#dedbd1':steel
block(x+k,h*.5,z+s*6.56,.23,h,.32,tone);block(x+s*6.56,h*.5,z+k,.32,h,.23,tone)}
if(kind%2===0)for(let y=7.3;y<h;y+=3.01){
block(x,y,z+s*6.58,13.45,.17,.55,white);block(x+s*6.58,y,z,.55,.17,13.45,white)}
}
}
for(let k=0;k<65;k++){
let a=k*2.4,h=25+random()*82,d=100+random()*42
let X=sin(a)*d,Z=cos(a)*d
block(X,h/2,Z,14,h,15,facade(plots[k%plots.length]));block(X,h+.5,Z,11,1,12,steel)}
for(let {x,z,h,palm} of trees){
block(x,.22,z,1.16,.42,1.18,steel);block(x,.44,z,1.06,.055,1.08,'#38352c')
tube('#695346',x,h*.37,z,.19,h*.74,.19)
for(let j=0;j<11;j++){let a=j*2.4;piece(leaf,['#2c5940','#477046','#688848'][j%3],x+sin(a)*.64,h*.74+random()*1.13-.52,z+cos(a)*.63,.91,.96,.93)}
}
}
if(district){
let accent=new T.MeshBasicMaterial({color:district[5]})
for(let x of [-55,55]){
for(let z of [-3,3]){block(x,2.6,z,.6,5.2,.6,'#687985');block(x,2.55,z,.66,4.8,.23,accent)}
block(x,5.1,0,.75,.55,6.6,accent)
for(let j=-2;j<=2;j++)block(x+j*.9,.025,0,.2,.03,5,accent)}
}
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
function equipment(root,pose){
let g=group(root),timber='#a66039',dark='#233647'
if(pose==='sit'){
for(let side of [-1,1]){
box(dark,1.25*side,.22,0,.075,.45,.41,g)
box(dark,1.25*side,.65,-.22,.066,.89,.066,g)}
for(let j=0;j<3;j++){
box(timber,0,.415,j*.15-.15,2.95,.08,.143,g)
box(timber,0,.68+j*.18,-.22,2.95,.144,.07,g)}}
if(pose==='sell'){
box(timber,0,.41,.66,1.94,.79,.67,g)
box('#efd4a4',0,.82,.66,2.08,.075,.79,g)
for(let j=-4;j<=4;j++)box(j%2?'#d95b3a':'#ffe2b4',j*.214,.71,1.04,.215,.26,.055,g)
for(let j=-3;j<=3;j++)for(let n=-1;n<=1;n++)orb(['#e56032','#8ebe4f','#f7af36'][Math.floor((j+3)/3)],j*.245,.945,.65+n*.206,.119,.116,.112,g)}
if(pose==='read'){
box('#255875',0,1.13,.4,.47,.35,.048,g,-.52)
for(let s of [-1,1])box('#f2e4c9',s*.115,1.14,.374,.216,.314,.02,g,-.52)}
return g}
let rigs=new Map()
function avatar(a,t,speaking,camera){
if(!rigs.has(a.i))rigs.set(a.i,rig(a.i))
let {root,body,head,eyes,legs,arms,mouth}=rigs.get(a.i)
root.visible=true;root.position.set(a.x,.04,a.z);root.rotation.y=a.rot
let rigData=rigs.get(a.i),pose=camera?'':a.pose,seat=pose==='sit',reading=pose==='read',talking=pose==='chat',selling=pose==='sell',wave=pose==='wave'
if(rigData.prop)rigData.prop.visible=false
if(seat||reading||selling){
rigData.gear??={}
rigData.prop=rigData.gear[pose]??=equipment(root,pose)
rigData.prop.visible=true}
let stride=camera?0:a.stride,beat=sin(2*t+a.i),gesture=sin(3*t+a.i)
body.position.y=(seat?-.36:0)+.009*beat+.042*abs(stride)
body.rotation.x=reading?.07:seat?.055:abs(stride)*.08
head.rotation.y=.09*sin(t+a.i)
head.rotation.x=reading?.34+.04*beat:.035*sin(t*2)+.055*(speaking||talking?1:0)*sin(t*4)
eyes.forEach(o=>o.scale.y=sin(t*2+a.i)>.991?.1:1)
mouth.scale.y=speaking||talking&&beat>0?.012+.009*abs(sin(t*14)):.005
for(let {s,arm,elbow} of arms){
arm.rotation.x=s*stride*.51-.045+.04*beat
arm.rotation.z=s*.14;elbow.rotation.z=0
elbow.rotation.x=-.19-(speaking&&s===1?.92+.28*beat:.17*abs(stride))
if(reading||seat||selling){
arm.rotation.x=seat?-.34:reading?-.28:-.57-.18*gesture*s
elbow.rotation.x=seat?-.73:reading?-1.57:-.74-.25*beat
arm.rotation.z=0;elbow.rotation.z=-s*.13}
if(talking&&s===1){arm.rotation.x=-.48-.19*beat;elbow.rotation.x=-1.21+.4*gesture}
if(wave&&s===1){arm.rotation.z=1.87;elbow.rotation.z=1.15+.45*sin(t*5)}}
for(let {leg,knee,s} of legs){
leg.rotation.x=seat?-1.60:-s*.54*stride
knee.rotation.x=seat?1.54:.06+Math.max(0,stride*s)*.75}
if(camera)root.rotation.y=-.08}
let lastW=0,lastH=0
const pins=new Map()
function draw(f){
let {W,H,p,yaw,t,actors,focus,say,night}=f,nearWall=false
for(let [line,root] of rolling)root.position.x=line.x||0
for(let [b,root] of vehicles){root.visible=!b.cabin;root.position.set(b.x,b.y||0,b.z)}
if(wildlife){
let n=0
for(let [animate,list] of [[poseAir,site.skyFleet],[poseZoo,site.zoo]])animate(list,t,p.x,p.z,(x,y,z,w,h,d,c,r)=>{
pose.position.set(x,y,z);pose.rotation.y=-r;pose.scale.set(w,h,d);pose.updateMatrix()
wildlife.setMatrixAt(n,pose.matrix);wildlife.setColorAt(n++,pigment.set(c))})
wildlife.count=n;wildlife.instanceMatrix.needsUpdate=true
if(n)wildlife.instanceColor.needsUpdate=true}
flow.value=t
if(falling){
let n=0
cascade(t,(x,y,z,w,h,d,c)=>{
pose.position.set(x,y,z);pose.scale.set(w,h,d);pose.rotation.set(0,0,0);pose.updateMatrix()
falling.setMatrixAt(n,pose.matrix);falling.setColorAt(n++,pigment.set(c))})
falling.count=n;falling.instanceMatrix.needsUpdate=falling.instanceColor.needsUpdate=true}
if(lastW!==W||lastH!==H){render.setPixelRatio(Math.min(1.45,devicePixelRatio));render.setSize(W,H,false);lastW=W;lastH=H}
cam.aspect=W/H;cam.clearViewOffset();cam.fov=55;cam.near=.055
if(focus){
// The head pivot is at 1.59 m and the eyes sit about 0.1 m above it.
const {x,y,scale}=f.portraitFrame,distance=2.75
cam.fov=2*Math.atan(H/(2*scale*distance))*180/pi
cam.near=distance-.68
cam.position.set(focus.x,1.68,focus.z+distance)
cam.lookAt(focus.x,1.68,focus.z)
cam.setViewOffset(W,H,W/2-x,H/2-y,W,H)
 }else if(f.seat){
let {x,y,z,angle,slope}=f.seat
cam.position.set(x,y,z);cam.lookAt(x+sin(angle),y-slope,z-cos(angle));cam.fov=f.seat.fov||60
}else if(f.watch?.air){
let a=f.watch.air,r=a.span*Math.max(1.08,1.25/cam.aspect),s=a.z<0?1:-1
cam.position.set(a.x+.22*r,a.y+.42*r,a.z+s*r)
cam.lookAt(a.x,a.y+(a.k===9?3:0),a.z)
}else if(f.watch?.line){
let line=f.watch.line
cam.position.set(p.x,3.1,p.z)
cam.lookAt(-10,line.y+1.7,line.z)
cam.fov=cam.aspect<.8?73:55
}else if(f.watch){
cam.position.set(p.x+1.45,2.7,p.z)
cam.lookAt(p.x+1.45,f.watch.high?3.5:1.8,p.z-11.75*cos(yaw))
cam.fov=Math.max(44,Math.min(89,2*Math.atan(.38/cam.aspect)*180/pi))
}else{
let range=window.aruna?.zoom||4.65,X=p.x+cos(yaw)*f.offset,Z=p.z+sin(yaw)*f.offset
for(let b=.4;b<range+.04;b+=.18)if(!clearPath(X-b*sin(yaw),Z+b*cos(yaw),true)){range=Math.max(.32,b-.25);break}
nearWall=range<1.8;cam.position.set(X-range*sin(yaw),2.19,Z+range*cos(yaw))
let view=site?.i===7&&Math.abs(p.x+13.5)<4&&p.z>=-37&&p.z<-18?Math.max(0,cos(yaw))*Math.min(1,(p.z+37)/10):0
cam.fov+=27*view
cam.lookAt(X+3*sin(yaw),view?1.43+2.73*view:site?.i===0?2.53:site?.i===3?2.94:site?.i===9?2.52:site?.i===2?2.15:1.43,Z-3*cos(yaw))}
cam.updateProjectionMatrix()
sky.material.uniforms.sunny.value=night?0:1;scene.fog.color.set(site?site.sky[1]:night?'#2a3748':'#c9d8e0')
for(let {m,textures} of windows){m.map=m.emissiveMap=textures[night?1:0];m.emissiveIntensity=night?.78:.28}
light.position.set(cam.position.x-29,f.store?121:48,cam.position.z+20);light.target.position.copy(cam.position)
light.intensity=night?.47:2.35;skyLight.intensity=night?.93:1.83

for(let o of rigs.values())o.root.visible=false
for(let a of actors)if(!(window.aruna?.enabled&&a.i===-1))if(focus?a===focus:(!nearWall||a.i!==-1)&&Math.hypot(a.x-p.x,a.z-p.z)<27)avatar(a,t,a===focus&&say,a===focus)
for(let pin of pins.values())pin.visible=false
if(!focus)for(let a of actors)if(a.pin&&Math.hypot(a.x-p.x,a.z-p.z)<36){
if(!pins.has(a.i)){let pin=new T.Mesh(new T.OctahedronGeometry(.19),new T.MeshBasicMaterial());pins.set(a.i,pin);scene.add(pin)}
let pin=pins.get(a.i);pin.visible=true;pin.position.set(a.x,(a.pose==="sit"?2.06:2.48)+.08*sin(t*3),a.z);pin.scale.setScalar(Math.max(1,Math.hypot(a.x-p.x,a.z-p.z)*.082));pin.rotation.y=t;pin.material.color.set(a.pin===2?'#deff51':'#ffac39')}
window.aruna?.gl(scene,cam,f,nearWall);render.render(scene,cam)}
draw.dispose=()=>{
scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()})
windows.forEach(w=>w.textures.forEach(t=>t.dispose()));light.shadow.dispose();render.dispose()}
return draw
}
