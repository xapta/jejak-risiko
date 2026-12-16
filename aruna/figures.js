import * as T from './three.module.min.js'
import {tiles,safe,colors,portals,relics} from './rules.js'
const {sin,cos,PI}=Math
// Each box has a centre, dimensions, colour and rotations about Y, X and Z.
export function figure(add,p,t,crown=false){
let {x,y,z,r,o}=p,arm=p.e,walk=p.m?sin(t*(p.m===2?13:9))*.62:0
let dance=arm==='dance',sit=arm==='sit',air=p.air
if(dance)r+=sin(t*6)*.75
let h=y+(sit?-.36:dance?.12*Math.abs(sin(t*6)):Math.abs(walk)*.07+.015*sin(t*3))
let box=(u,v,w,a,b,d,c,rx=0,rz=0)=>add(x+u*cos(r)+w*sin(r),h+v,z+w*cos(r)-u*sin(r),a,b,d,c,r,rx,rz)
let ink='#182339',gold='#ffcb50',white='#f8faff'
box(0,1,0,.67,.71,.4,o.shirt);box(0,.69,0,.68,.11,.42,o.pants)
box(0,1.65,0,.58,.56,.53,o.skin)
for(let i of [-1,1]){
let swing=sit?-1.48:air?i*.63:i*walk
box(i*.177,.65-.28*cos(swing),-.28*sin(swing),.304,.57,.33,o.pants,swing)
box(i*.177,.65-.555*cos(swing),.05-.555*sin(swing),.32,.18,.43,o.shoes,swing)
let a=arm==='cheer'||air?i*2.43:arm==='wave'&&i===-1?-2.55+.5*sin(11*t):dance?i*(1.3+.65*sin(t*6)):i*.09
let b=air?0:-walk*i
box(i*.46+.216*sin(a),1.27-.216*cos(a),-.216*sin(b),.225,.49,.37,o.shirt,b,a)
box(i*.46+.48*sin(a),1.27-.48*cos(a)*cos(b),-.48*sin(b),.22,.235,.31,o.skin,b,a)
box(i*.126,1.67,.275,o.face===1?.232:.054,o.face===2?.026:.091,.048,ink,0,o.face===2?i*.34:0)
if(o.face===1)box(i*.13,1.695,.304,.124,.022,.016,'#6de8ff')
if(o.hair===2)box(i*.32,1.68,0,.13,.29,.27,'#52e9ca')
if(o.back===2)for(let j=0;j<5;j++)box(i*(.52+j*.125),1.03+j*.093,-.29,.165,.87-j*.1,.14,j%2?white:'#a1ecff',0,-i*.47)
if(o.back===4){box(i*.21,1,-.32,.24,.68,.29,'#8197ac');box(i*.21,.58,-.32,.17,.17,.19,'#ff9653')}
}
box(0,1.523,.276,o.face===3?.09:.15,o.face===3?.12:.037,.03,ink)
if(o.face!==3)for(let i of [-1,1])box(i*.084,1.55,.28,.03,.045,.035,ink)
if(o.hair!==5)box(0,1.934,0,.62,.17,.57,(['#392e32',o.shirt,ink,'#ef7756','#933e26'])[o.hair])
if(o.hair===1)box(0,1.9,.31,.63,.06,.28,o.shirt)
if(o.hair===3)box(0,2.08,0,.2,.17,.2,gold)
if(o.hair===4)for(let i=-1;i<=1;i++)box(i*.19,2.06,0,.16,.31,.35,'#763825',0,i*-.3)
if(o.back===1)box(0,1,-.29,.52,.59,.25,'#264e61')
if(o.back===3)box(0,.79,-.37,.78,1.15,.08,'#ef375a',.18)
if(o.back===5){
let b=1.45+.14*sin(t*3)
box(.9,b,-.32,.44,.4,.43,'#f9ac50')
for(let i of [-1,1]){box(.9+i*.13,b+.24,-.32,.11,.17,.12,'#ffcc79');box(.9+i*.09,b,-.095,.052,.073,.03,ink)}}
if(crown)for(let j=0;j<10;j++){let a=t+j*PI/5;box(.28*cos(a),2.33+.055*sin(t*3),.28*sin(a),.17,j%2?.14:.31,.16,j%2?gold:'#fff088')}
if(o.trail&&(p.m===2||air||o.trail===2))for(let j=0;j<14;j++){
let a=t*4+2*PI*j/14,b=(t+j/14)%1
if(o.trail===2)box(.69*cos(a),.13,.69*sin(a),.25,.045,.11,'#55ffee')
else box(.41*sin(j*32),.2+b*(o.trail===3?1.47:.6),-.39-b*1.77,.1,.1,.1,j%3?'#fff091':o.trail===3?'#fa97ff':'#ff9743',a,a)}
}
export function stage(add,g,R,t,drop){
let stone='#35526f',snow='#ebfaf9',mint='#39dcc0',gold='#ffc751'
let slab=(x,z,w,d,c,y=0)=>{add(x,y-.28,z,w,.49,d,stone);add(x,y-.055,z,w,.11,d,c)}
for(let j=0;j<14;j++){
let a=j*2.4
add(36*cos(a),-5+6*sin(4*a),36*sin(a)-10,8,1.26,3,'#ecfcff')
add(36*cos(a)+1,-4+6*sin(4*a),36*sin(a)-10,3,1.5,2,'#fffaff')}
if(!g){
slab(0,0,30,30,'#7abeb0');add(0,.013,0,6,.018,30,'#f4d9af');add(0,.025,1,30,.018,5,'#f4d9af')
for(let side of [-1,1]){
for(let i=0;i<15;i++){add(side*14.73,.21,i*2-14,.42,.44,1.96,i%2?snow:mint);add(i*2-14,.21,side*14.73,1.96,.44,.42,i%2?snow:mint)}
for(let i=0;i<8;i++){let x=side*(4.8+Math.sin(i)*.4)
add(x,.15,4+i*1.3,1.47,.29,.92,i%2?'#67af73':'#61bf80')
add(x,.4,4+i*1.3,.28,.28,.29,i%2?gold:'#ff9284',i)}}
// Café terrace and the ramp to its south.
slab(-8,6.5,6,5,'#d39461',1.8)
add(-8,.87,11,6,.09,4.39,'#d59667',0,.423)
for(let i=0;i<10;i++)add(-10.7+i*.6,4.84,6.4,.61,.25,5.1,i%2?'#ff7772':snow)
for(let s of [-1,1]){
add(-8+s*2.6,3.3,4.4,.21,3,.21,stone)
add(-8+s*1.8,2.17,6.7,1.2,.74,.58,stone)
add(-8+s*1.8,2.56,6.7,1.36,.12,.75,gold)}
for(let x of [7,10]){add(x,.52,6,.18,1,.18,stone);add(x,1.07,6,2,.14,1.42,snow)
for(let z of [4.8,7.2])add(x,.38,z,1.4,.69,.55,'#ff9e6a')}
for(let i=0;i<12;i++){let a=i*PI/6;add(2.08*cos(a),.59,1+2.08*sin(a),.41,.33,.42,mint,a)}
slab(0,1,4.2,4.2,snow,.58);slab(0,1,3.88,3.88,'#39bde4',.61)
for(let j=0;j<7;j++){let a=j*PI*2/7;add(cos(a),1.14+.25*sin(t*4+j),1+sin(a),.19,1.1,.19,'#94f7ff')}
add(0,1.45,1,.5,2.38,.5,'#e0ffff')
for(let i=0;i<3;i++)slab([0,-2.55,2.55][i],-5,2.45,2.65,[gold,snow,'#e88e58'][i],1.8-i*.44)
portals.forEach((x,i)=>{slab(x,-11,4,3,colors[i],.05)
for(let a of [-1,1])add(x+a*1.92,1.58,-11,.21,3.2,.35,colors[i])
add(x,3.23,-11,4.08,.28,.35,colors[i])})
for(let x of [-12,12])for(let z of [-6,1,8]){add(x,1.55,z,.58,3.1,.58,'#966342');add(x,3.8,z,2.56,2.66,2.56,'#278769',z);add(x,5.22,z,1.87,1,1.83,'#64b658',x)}
return}
let time=Math.max(0,R.t)
tiles(g,time).forEach(([x,z,w,on,kind],i)=>{
if(!on||i===drop&&g===3&&i>0)return
let col=g===3?(i===R.lit&&i?'#ffffff':colors[i-1]||stone):g===4?'#684876':kind==='flag'?mint:kind==='pad'?gold:kind==='end'?'#ff78b0':g===1&&[4,8].includes(i)?'#ff805f':'#6499c0'
slab(x,z,w,w,col)
if(g===1&&i===6)add(x,.31,z,4.9,.24,.21,'#ff4f68',time*2.8)
if(g===1&&kind==='flag'){add(x-1.89,1,z,.09,2,.09,snow);add(x-1.49,1.73,z,.81,.45,.08,mint)}
if(g===3&&i===R.lit&&i)add(x,.74,z,.61,.61,.61,colors[i-1],t,t)
})
if(g===2)relics.forEach(([x,z,h],i)=>{
if(h){slab(x,z,2.8,2.8,stone,h)
add(x,.42,z,2.7,.85,2.7,'#425c88')
for(let j of [-1,1])add(x+j*1.19,.56,z,.12,1.12,2.75,gold)}
if(i>=8&&i<16){
for(let j of [-1,1]){add(x+j*1.54,.77,z,.36,1.54,1,'#386077')
add(x+j*1.54,1.6,z,.57,.22,1.14,mint)}
add(x,2.01,z,3.45,.32,.9,stone)}
if(R.taken?.[i]>time)return
add(x,h+.83+.13*sin(3*t+i),z,.54,.73,.54,h?gold:'#89fffa',2*t,.76,.33)
add(x,h+1.45,z,.12,.12,.12,snow,t)})
if(g===4){let [x,z,r]=safe(time)
for(let i=0;i<36;i++){let a=PI*i/18;add(x+r*sin(a),.14,z+r*cos(a),r*.19,.24,.19,mint,a)}
for(let i=0;i<12;i++){let a=i*PI/6+time*.42;add(x+(r-.24)*sin(a),.2,z+(r-.24)*cos(a),.31,.16,.34,gold,a)}
add(x,.08,z,1,.08,1,gold,time)}
}
// One instanced batch for the whole room. Software fallback projects the same 3D geometry.
const meshCache=new WeakMap(),temp=new T.Object3D(),color=new T.Color()
export function batch(scene,boxes){
let mesh=meshCache.get(scene)
if(!mesh){mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),1600);mesh.frustumCulled=false;scene.add(mesh);meshCache.set(scene,mesh)}
mesh.count=0
for(let [x,y,z,w,h,d,c,r=0,a=0,b=0] of boxes){
temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(a,r,b,'YXZ');temp.updateMatrix()
mesh.setMatrixAt(mesh.count,temp.matrix);mesh.setColorAt(mesh.count++,color.set(c))}
mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
}
export function software(ctx,list,project,boxes){
for(let [x,y,z,w,h,d,c,r=0,a=0,b=0] of boxes){
let center=project(x,y,z)
if(center[2]<-Math.max(w,h,d)||center[2]>68)continue
temp.rotation.set(a,r,b,'YXZ')
let v=Array.from({length:8},(_,i)=>{
let p=new T.Vector3((i&1?.5:-.5)*w,(i&2?.5:-.5)*h,(i&4?.5:-.5)*d).applyQuaternion(temp.quaternion)
return [x+p.x,y+p.y,z+p.z]})
for(let [j,face] of [[0,[0,1,3,2]],[1,[4,6,7,5]],[2,[2,3,7,6]],[3,[0,4,5,1]],[4,[1,5,7,3]],[5,[0,2,6,4]]]){
let pts=face.map(i=>v[i]),q=[]
for(let i=0;i<4;i++){
let u=pts[i],w=pts[(i+1)%4],A=project(...u),B=project(...w)
if(A[2]>.1)q.push(A)
if((A[2]>.1)!==(B[2]>.1))q.push(project(...u.map((n,k)=>n+(w[k]-n)*(.1-A[2])/(B[2]-A[2]))))}
if(q.length<3)continue
let depth=q.reduce((s,p)=>s+p[2],0)/q.length
if(Math.max(w,d)>10)depth+=60-y*14
list.push([depth,()=>{ctx.fillStyle=c;ctx.beginPath();for(let p of q)ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fill();if(j!==2){ctx.fillStyle=j>3?'#00153838':'#00153819';ctx.fill()}}])}
}}
export function viewport(canvas){
let scene=new T.Scene(),cam=new T.PerspectiveCamera(56,1,.08,120),renderer,ctx
scene.add(new T.HemisphereLight(0xffffff,0xb4caee,2.1))
let light=new T.DirectionalLight(0xfff3db,1.7);light.position.set(7,12,6);scene.add(light)
if(canvas.getContext('webgl2'))renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
else ctx=canvas.getContext('2d')
return (boxes,x,y,z,yaw,dist,pitch)=>{
let W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return
cam.aspect=W/H;cam.updateProjectionMatrix()
cam.position.set(x-dist*sin(yaw)*cos(pitch),y+dist*sin(pitch),z+dist*cos(yaw)*cos(pitch))
cam.lookAt(x,y,z);cam.updateMatrixWorld()
let project=(x,y,z)=>{let p=new T.Vector3(x,y,z).applyMatrix4(cam.matrixWorldInverse),d=-p.z;p.applyMatrix4(cam.projectionMatrix);return [(1+p.x)*W/2,(1-p.y)*H/2,d]}
if(renderer){if(canvas.width!==W||canvas.height!==H)renderer.setSize(W,H,false);batch(scene,boxes);renderer.render(scene,cam)}
else{if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
ctx.clearRect(0,0,W,H);let list=[];software(ctx,list,project,boxes);list.sort((a,b)=>b[0]-a[0]).forEach(a=>a[1]())}
return project}
}
