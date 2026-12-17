import {cast} from './cakrawala.js'
import {panorama} from './horizon.js'
import * as T from './three.module.min.js'
import {tiles,safe,colors,portals,relics} from './rules.js'
const {sin,cos,PI}=Math
// Each box has a centre, dimensions, colour and rotations about Y, X and Z.
export function figure(add,p,t,crown=false){
let {x,y,z,r,o}=p,arm=p.e,walk=p.m?sin(t*(p.m===2?13:9))*.62:0
let dance=arm==='dance',sit=arm==='sit',air=p.air
if(dance)r+=sin(t*6)*.75
let h=y+(sit?-.36:dance?.12*Math.abs(sin(t*6)):Math.abs(walk)*.07+.015*sin(t*3))
// CPU memakai balok semula. WebGL menempatkan satu rig per pemain.
let actor={p,t},prop=false
let box=(u,v,w,a,b,d,c,rx=0,rz=0)=>{
add(x+u*cos(r)+w*sin(r),h+v,z+w*cos(r)-u*sin(r),a,b,d,c,r,rx,rz,0,prop?null:actor);actor=true}
let ink='#182339',gold='#ffcb50',white='#f8faff'
box(0,1,0,.67,.71,.4,o.shirt);box(0,.69,0,.68,.11,.42,o.pants)
box(0,1.65,0,.58,.56,.53,o.skin)
for(let i of [-1,1]){
if(sit&&p.seat){
box(i*.177,.65,.19,.30,.32,.61,o.pants)
box(i*.177,.39,.40,.29,.50,.29,o.pants)
box(i*.177,.125,.46,.32,.18,.42,o.shoes)
}else{
let swing=sit?-1.48:air?i*.63:i*walk
box(i*.177,.65-.28*cos(swing),-.28*sin(swing),.304,.57,.33,o.pants,swing)
box(i*.177,.65-.555*cos(swing),.05-.555*sin(swing),.32,.18,.43,o.shoes,swing)}
let a=arm==='cheer'||air?i*2.43:arm==='wave'&&i===-1?-2.55+.5*sin(11*t):dance?i*(1.3+.65*sin(t*6)):i*.09
let b=air?0:-walk*i
if(i===-1&&p.food>=0){
 const n=p.food,drink=[11,12,17,18].includes(n),bite=(1-Math.cos(t*4.3))*.5
 const u=-.48+.42*bite,v=.91+.46*bite,w=.49+.13*Math.sin(bite*PI)
 box(-.45,1.08,.12,.23,.45,.29,o.shirt,-.62)
 box((u-.45)/2,(v+.96)/2,(w+.22)/2,.19,.2,.42,o.skin,-Math.atan2(v-.96,w-.22))
 box(u,v,w,.22,.2,.21,o.skin)
 prop=true
 if(drink){
 box(u,v+.05,w-.09,.22,.32,.21,['#f99bbf','#6bd19e','#b96620','#ffae27'][[11,12,17,18].indexOf(n)])
 box(u,v+.21,w-.09,.25,.045,.24,white);box(u,v+.27,w-.13,.025,.15,.025,'#ef5350',-.48)
 }else if([0,2,3,4,5,10,16].includes(n)){
 box(u,v+.06,w-.1,.024,.44,.024,'#e5c781')
 for(let j=0;j<3;j++)box(u,v+.09+j*.065,w-.1,.145,.09,.15,n===4?'#ffcb38':n===0?'#f2cc8a':j%2?'#8d3918':'#c4632a')
 }else{
 box(u,v+.07,w-.08,.31,.13,.25,n===19?'#ff90c7':white)
 for(let j=-1;j<=1;j++)box(u+j*.08,v+.17,w-.08,.11,.1,.18,n===19?'#ffc5de':n===7?'#ffc825':j===0?'#e69126':'#c35825')}
 prop=false
 }else{
 box(i*.46+.216*sin(a),1.27-.216*cos(a),-.216*sin(b),.225,.49,.37,o.shirt,b,a)
box(i*.46+.48*sin(a),1.27-.48*cos(a)*cos(b),-.48*sin(b),.22,.235,.31,o.skin,b,a)}
box(i*.126,1.67,.275,o.face===1?.232:.054,o.face===2?.026:.091,.048,ink,0,o.face===2?i*.34:0)
if(o.face===1)box(i*.13,1.695,.304,.124,.022,.016,'#6de8ff')
if(o.hair===2)box(i*.32,1.68,0,.13,.29,.27,'#52e9ca')
if(o.back===2)for(let j=0;j<5;j++)box(i*(.52+j*.125),1.03+j*.093,-.29,.165,.87-j*.1,.14,j%2?white:'#a1ecff',0,-i*.47)
if(o.back===4){box(i*.21,1,-.32,.24,.68,.29,'#8197ac');box(i*.21,.58,-.32,.17,.17,.19,'#ff9653')}
}
box(0,1.523,.276,o.face===3?.09:.15,p.food>=0?.067-.047*cos(t*4.3):o.face===3?.12:.037,.03,ink)
if(o.face!==3)for(let i of [-1,1])box(i*.084,1.55,.28,.03,.045,.035,ink)
if(o.hair!==5)box(0,1.934,0,.62,.17,.57,(['#392e32',o.shirt,ink,'#ef7756','#933e26'])[o.hair])
if(o.hair===1)box(0,1.9,.31,.63,.06,.28,o.shirt)
if(o.hair===3)box(0,2.08,0,.2,.17,.2,gold)
if(o.hair===4)for(let i=-1;i<=1;i++)box(i*.19,2.06,0,.16,.31,.35,'#763825',0,i*-.3)
if(o.back===1)box(0,1,-.29,.52,.59,.25,'#264e61')
if(o.back===3)box(0,.79,-.37,.78,1.15,.08,'#ef375a',.18)
prop=true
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
if(!mesh){mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),3200);mesh.frustumCulled=false;scene.add(mesh);meshCache.set(scene,mesh)}
mesh.count=0
const actors=[]
for(let [x,y,z,w,h,d,c,r=0,a=0,b=0,behind,actor] of boxes){
if(actor){if(actor!==true)actors.push(actor);continue}
if(mesh.count>=mesh.instanceMatrix.count)break
temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(a,r,b,'YXZ');temp.updateMatrix()
mesh.setMatrixAt(mesh.count,temp.matrix);mesh.setColorAt(mesh.count++,color.set(c))}
cast(scene,actors)
mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
}
export function software(ctx,list,project,boxes){
for(let [x,y,z,w,h,d,c,r=0,a=0,b=0,paintBehind=0] of boxes){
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
depth+=paintBehind
if(Math.max(w,d)>10&&y<60)depth+=60-y*14
list.push([depth,()=>{ctx.fillStyle=c;ctx.beginPath();for(let p of q)ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fill();if(j!==2){ctx.fillStyle=j>3?'#00153838':'#00153819';ctx.fill()}}])}
}}
export function viewport(canvas){
let scene=new T.Scene(),cam=new T.PerspectiveCamera(56,1,.08,120),renderer,ctx
scene.add(new T.HemisphereLight(0xffffff,0xb4caee,2.1))
let light=new T.DirectionalLight(0xfff3db,1.7);light.position.set(7,12,6);scene.add(light)
if(canvas.getContext('webgl2'))renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
else ctx=canvas.getContext('2d')
const horizon=renderer&&canvas.id==='plaza'?panorama(scene,11):null
const fountain=horizon&&archipelago(scene)
return (boxes,x,y,z,yaw,dist,pitch,inHub=false)=>{
fountain?.(inHub,performance.now()/1000)
let W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return
cam.aspect=W/H;cam.updateProjectionMatrix()
cam.position.set(x-dist*sin(yaw)*cos(pitch),y+dist*sin(pitch),z+dist*cos(yaw)*cos(pitch))
cam.lookAt(x,y,z);cam.updateMatrixWorld();horizon?.(performance.now()/1000,cam,false)
let project=(x,y,z)=>{let p=new T.Vector3(x,y,z).applyMatrix4(cam.matrixWorldInverse),d=-p.z;p.applyMatrix4(cam.projectionMatrix);return [(1+p.x)*W/2,(1-p.y)*H/2,d]}
if(renderer){if(canvas.width!==W||canvas.height!==H)renderer.setSize(W,H,false);batch(scene,boxes);renderer.render(scene,cam)}
else{if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
ctx.clearRect(0,0,W,H);let list=[];software(ctx,list,project,boxes);list.sort((a,b)=>b[0]-a[0]).forEach(a=>a[1]())}
return project}
}

// Vehicle coordinates use +X along the route. Only the cabin camera removes
// the near wall. The exterior model remains intact for street observers.
export function openDeck(b){return !!b.span && [9,10,11].includes(b.k)}
export function riders(b,people,t,view,aspect){
 const boxes=[],labels=[],deck=openDeck(b),cabin=(view===1||view===4)&&!deck
 const turn=b.turn??(b.dir<0?PI:0),ca=cos(turn),sa=sin(turn)
 const point=(u,v,w)=>[b.x+ca*u-sa*w,(b.y||0)+v,b.z+sa*u+ca*w]
 const part=(u,v,w,l,h,d,c,paintBehind=0)=>boxes.push([...point(u,v,w),l,h,d,c,-turn,0,0,paintBehind])
 const rug=deck&&b.k===10,coach=deck&&b.k===11,ship=deck&&b.k===9
 const ufo=b.span&&b.k===8,airship=b.span&&b.k===3
 const y=b.span?(airship?-3:ufo?1.36:0):b.h*.57
 const count=people.length,cols=Math.min(count,deck?4:12),rows=Math.ceil(count/cols)
 const scale=deck?Math.min(coach?.75:1,3.38/cols,1.95/rows):1
 const spacing=deck?scale*1.33:1.65
 const accent=ufo?'#6bffec':b.color||'#58c6e5',trim=ufo?'#33245c':'#243d55'
 const mid=people.findIndex(p=>p.self),center=coach?-2.42:ship?-.65:0
 const xAt=i=>center+((i%cols)-(Math.min(cols,count-Math.floor(i/cols)*cols)-1)*.5)*spacing
 const target=mid<0?0:xAt(mid)
 if(cabin){
  const length=count+4
  for(let i=0;i<length;i++){
   const u=(i-(length-1)*.5)*spacing
   part(u,y-1.18,.6,spacing+.01,.14,4.25,trim,3)
   part(u,y+1.34,.6,spacing+.01,.15,4.25,trim,3)
   part(u,y+1.23,-.82,spacing,.065,.12,ufo?accent:'#fff5cf')
   part(u,y-.66,-1.22,spacing,.98,.18,trim)
   part(u,y+1.14,-1.22,spacing,.24,.18,trim)
   part(u,y-.19,-1.1,spacing,.065,.17,accent)
   part(u+.78,y+.42,-1.22,.16,1.42,.2,trim)
   part(u+.78,y+.42,-1.11,.04,1.36,.04,accent)
   part(u,y-.68,0,1.14,.22,.98,'#162943')
   part(u,y-.96,-.14,.72,.34,.54,'#53697d')
   part(u,y-.14,-.45,1.14,1.19,.22,ufo?'#674590':'#166079')
   part(u,y+.45,-.455,.96,.24,.245,accent)
   for(let s of [-1,1])part(u+.61*s,y-.42,0,.12,.15,.71,trim)
   if(ufo)for(let j=-2;j<=2;j++)part(u+.18*j,y-.83,.5,.1,.04,.05,j===0?'#ffaf55':accent)
  }
 }
 for(let [i,p] of people.entries()){
  let u=xAt(i),w=ship?1.26-Math.floor(i/cols)*scale*1.15:deck?(Math.floor(i/cols)-(rows-1)*.5)*scale*1.2:0
  let surface=rug?.148+.24*sin(t*2.2-u*4)+u*u*.052:ship?Math.max(1.26,1.69*Math.sqrt(Math.max(0,1-u*u/43.4-w*w/3.45))):coach?.88:y-.57
  const origin=surface-.113*scale
  if(deck||cabin){
   const put=(x,h,z,a,b,d,c,r,rx,rz,_,actor)=>{
    if(actor&&actor!==true){
     const [X,Y,Z]=point(u,origin,w)
     actor={...actor,p:{...actor.p,x:X,y:Y,z:Z,r:actor.p.r-turn,scale}}
    }
    boxes.push([...point(u+x*scale,origin+h*scale,w+z*scale),a*scale,b*scale,d*scale,c,r-turn,rx,rz,0,actor])
   }
   figure(put,{x:0,y:0,z:0,r:deck?1.04:.08*sin(t*.8+i),e:'sit',seat:cabin,o:{...p.o,trail:0}},t)
  }
  const top=deck||cabin?origin+1.94*scale:(b.h||b.span*.27)+.68+i*.65
  labels.push([...point(u,top,w),p.o.name,p.peer])
 }
 if(view===0||!deck&&(view===2||view===3))return {boxes,labels}
 let distance,angle,aim,slope,offset
 if(cabin){
  const pair=count>1&&aspect>1.18
  offset=pair?target+(mid===count-1?-.825:.825):target
  distance=Math.max(3.08,2.04/aspect);aim=y-.12;angle=0;slope=.065
  if(view===4){offset=0;distance=Math.max(3.65,(count*spacing+.4)/aspect);slope=0}
 }else{
  const close=view===2
  offset=close?target:center
  distance=close?Math.max(3.7,2.1/aspect)+(ship?1.25:0):Math.max(ship?12:coach?8:6.4,(ship?14:coach?10:5.7)/aspect)
  angle=view===3?(ship?.69:coach?.46:1.32):coach?.12:ship?.04:.55
  aim=ship?(close?2.42:3.2):coach?1.12:.41
  slope=coach?.04:ship?.10:.33
 }
 const [x,h,z]=point(offset+sin(angle)*distance,aim+slope*distance,cos(angle)*distance)
 return {boxes,labels,camera:{x,y:h,z,angle:turn-angle,slope}}
}

// Ruang toko dipisahkan secara vertikal dari kulit luar gedung.
export function shopInterior(add,x,z,t){
 const y=80,navy='#13404b',red='#b52e3c',light='#fff4df'
 const box=(u,v,w,...rest)=>add(x+u,y+v,z+w,...rest)
 for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)box(i*1.8,-.07,j*1.8,1.8,.14,1.8,(i+j)%2?'#dddbcb':'#eae8db',0,0,0,1)
 box(0,2.8,-5,16,5.6,.14,light)
 box(0,3.8,-4.85,16,.87,.14,red)
 const letters=['1001101011001010','1001101011001010','1001111111111001','1110100111101000']
 letters.forEach((grid,i)=>{
  for(let n=0;n<16;n++)if(grid[n]==='1')box((i-1.5)*.85+(n%4-1.5)*.14,4.04-Math.floor(n/4)*.15,-4.76,.145,.155,.04,light)
 })
 for(let side of [-1,1]){
  box(side*7.5,2.8,0,.16,5.6,12,light)
  for(let bay=0;bay<3;bay++){
   const center=side*(2.85+bay*1.72)
   box(center,1.51,-4.26,1.68,3,.12,navy)
   for(let j=0;j<4;j++){
    box(center,.33+j*.68,-3.94,1.72,.1,.78,'#d6a560')
    for(let n=0;n<5;n++){
     let u=center+(n-2)*.31,h=.31+((j+bay)%3)*.1
     box(u,.38+j*.68+h/2,-3.86,.27,h,.32,['#ffc552','#239c90',red,'#658ab5','#f58444'][(j+bay*2+(side+1))%5])
     box(u,.48+j*.68,-3.69,.21,.09,.02,light)
    }
   }
  }
  for(let q=-1;q<2;q++){
   box(side*5.95,.58,q*2,1.5,1.16,1.97,navy)
   box(side*5.95,1.2,q*2,1.6,.13,2,'#b58253')
   for(let k=0;k<5;k++)box(side*5.85,1.42,q*2+k*.34-.68,.93,.39,.29,['#64b553','#ee8843','#efcb48'][q+1])
  }
 }
 box(0,.57,-1.87,3.45,1.14,.78,red);box(0,1.16,-1.87,3.65,.1,.88,light)
 box(0,.61,-1.46,3.32,.18,.03,light)
 box(1.1,1.43,-1.9,.72,.48,.13,navy)
 figure(add,{x,y,z:z-2.84,r:0,o:{shirt:red,pants:navy,skin:'#c48357',shoes:navy,hair:1}},t)
}
export const gates=[.18,.35,.52,.69,.86]
export function cable(u){return [-13.5-.5*u,24.45*(1-u)-4.2*u*(1-u)+.2,-36+36*u]}
export function zipCourse(add,progress,hits){
 for(let j=0;j<40;j++){
  if(progress>=0&&(j+.5)/40>progress+.01&&(j+.5)/40<progress+.18)continue
  let [x,y,z]=cable((j+.5)/40),a=cable(j/40),b=cable((j+1)/40)
  add(x,y+2.28,z,.065,.065,Math.hypot(.9,a[1]-b[1])+.05,'#1a3041',0,Math.atan2(a[1]-b[1],.9))
 }
 for(let i of [0,1]){
  let [x,y,z]=cable(i)
  if(!i)add(x,y-.15,z-1.25,5,.3,3.5,'#995834')
  for(let s of [-1,1])add(x+s*1.9,y+1.24,z,.2,3,.2,'#984c26')
  add(x,y+2.57,z,4.2,.28,.3,'#ffb943')
 }
 gates.forEach((u,i)=>{
  const [x,y,z]=cable(u)
  if(progress>u+.12)return
  for(let j=0;j<16;j++){
   let a=j*PI/8
   add(x+cos(a)*1.65,y+1.21+sin(a)*1.65,z,.16,.68,.15,hits[i]?'#63fdd1':Math.abs(progress-u)<.047?'#fffc80':'#f49030',0,0,a)
  }
 })
}
export function glider(add,q,t){
 figure(add,{...q,e:'cheer',r:0,air:false,m:0},t)
 add(q.x,q.y+2.28,q.z,.35,.28,.28,'#ee773d')
 add(q.x,q.y+1.73,q.z,1.56,.09,.12,'#354458')
 for(let s of [-1,1])add(q.x+s*.31,q.y+2,q.z,.06,.87,.07,'#253142',0,0,s*.84)
 add(q.x,q.y+.84,q.z,.76,.15,.46,'#ffd452')
}

// Lapisan kamera mata memakai warna avatar, terpisah dari tubuh yang dilihat pemain lain.
export function drawRightHand(canvas,o,food,width,height){
 const ratio=Math.min(1,1050/Math.max(width,height))
 const W=Math.round(width*ratio),H=Math.round(height*ratio)
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 ctx.clearRect(0,0,W,H)
 const phase=Math.min(1,Math.max(0,1-(food.until-performance.now())/4500))
 const lift=sin(PI*phase*2)**2,lower=1-Math.min(1,phase*9,(1-phase)*9)
 const x=.225-.157*lift,y=-.214+.062*lift-.52*lower,z=.84-.255*lift
 const boxes=[],list=[],scale=Math.min(W*.96,H*.89)
 const skin=o?.skin||'#bc784f',shirt=o?.shirt||'#df622b',white='#fff7e8'
 const box=(a,b,c,w,h,d,color,pitch=0,roll=0)=>boxes.push([x+a,y+b,z+c,w,h,d,color,0,pitch,roll])
 // Pergelangan kanan, lengan dan ibu jari di sisi dalam.
 box(.17,-.213,-.175,.178,.33,.19,shirt,.65,.64)
 box(.086,-.105,-.102,.129,.212,.143,skin,.63,.63)
 box(.049,-.023,-.025,.123,.116,.138,skin)
 const n=food.n
 if([11,12,17,18].includes(n)){
  const color=food.item===31?'#55cef3':food.item===30?'#e1f4ff':({11:'#ff93bf',12:'#65cba1',17:'#c56c23',18:'#ffaa28'})[n]
  box(-.022,.011,0,.119,.188,.119,color)
  box(-.022,.012,0,.121,.049,.121,white)
  if(food.item===31){
   box(-.022,.119,0,.063,.035,.063,color)
   box(-.022,.144,0,.069,.024,.069,'#1879b7')
  }else{
   box(-.022,.111,0,.134,.017,.134,white)
   box(-.043,.153,-.018,.012,.09,.012,'#ee5840',-.37)
  }
 }else if([0,2,3,4,5,10,16].includes(n)){
  box(-.009,.059,0,.012,.295,.012,'#efc686')
  for(let i=0;i<3;i++)box(-.009,.073+i*.053,0,.082,.055,.081,n===4?'#ffc943':n===0?'#f4c686':i===1?'#934324':'#c66322',0,i*.18)
 }else if(food.item===28){
  box(-.017,.068,0,.134,.144,.093,'#c26b28')
  box(-.017,.135,0,.152,.057,.098,'#f9bc62')
  box(-.017,.085,-.047,.127,.018,.01,'#66351d')
 }else{
  box(-.027,.019,0,.172,.087,.144,white)
  box(-.027,.063,0,.205,.02,.174,'#41b9ad')
  for(let i=0;i<6;i++)box(-.083+i%3*.056,.087,.032-.065*(i%2),.054,.04,.055,n===19?'#ff95c7':i%2?'#f6b849':'#d57524',0,i*.18)
 }
 box(.008,-.012,-.078,.108,.049,.048,skin,0,-.33)
 software(ctx,list,(a,b,c)=>[W/2+scale*a/c,H/2-scale*b/c,c],boxes)
 list.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]())
}

// Kepulauan di luar arena, seluruhnya dibuat sekali saat plaza dibuka.
function archipelago(scene){
 const island=new T.IcosahedronGeometry(1,1),disk=new T.CylinderGeometry(1,.88,1,16),shaft=new T.CylinderGeometry(.73,1,1,8)
 const group=new T.Group(),pieces=new Map()
 function shape(g,c,x,y,z,w,h,d){
  const key=g.id+c
  if(!pieces.has(key))pieces.set(key,[g,c,[]])
  pieces.get(key)[2].push(new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z))
 }
 for(let n=0;n<21;n++){
  const a=n*2.4,r=48+n%6*5,x=r*cos(a),z=r*sin(a),y=sin(n*5)*8-2,w=3+n%5
  shape(island,'#637797',x,y-4,z,w,5,w)
  shape(island,'#536181',x+.4,y-7,z,w*.68,5,w*.63)
  shape(disk,'#8ecf85',x,y+.22,z,w,1.38,w)
  if(n%3){
   for(let j=0;j<5;j++){
    let u=x+cos(j*3)*w*.5,v=z+sin(j*3)*w*.5
    shape(shaft,'#674446',u,y+2,v,.24,3,.24)
    shape(island,j%2?'#ed91ac':'#ffc0ba',u,y+4+j*.25,v,2.3,1.54,2.1)
   }
  }else{
   for(let j=0;j<6;j++){
    let u=x+cos(j*Math.PI/3)*2,v=z+sin(j*Math.PI/3)*2
    shape(shaft,'#fff2d2',u,y+4,v,.34,6.2,.34)
   }
   shape(disk,'#e9b756',x,y+7,z,3,.52,3)
   shape(island,'#236678',x,y+7.28,z,2.87,1.86,2.87)
   shape(shaft,'#ffe299',x,y+9,z,.15,3,.15)
  }
 }
 for(const [geo,color,rows] of pieces.values()){
  const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({color}),rows.length)
  rows.forEach((m,i)=>mesh.setMatrixAt(i,m));scene.add(mesh)
 }
 scene.add(group)
 for(let [w,y,c] of [[3,.065,'#eab868'],[2.8,.07,'#fff0d4'],[2.23,.66,'#eac781'],[2,.67,'#39bde4']]){
  let mesh=new T.Mesh(new T.TorusGeometry(w,.055,7,64),new T.MeshStandardMaterial({color:c}))
  mesh.rotation.x=Math.PI/2;mesh.position.set(0,y,1);group.add(mesh)
 }
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,7,5),new T.MeshBasicMaterial({color:'#d3ffff'}),120)
 drops.frustumCulled=false;group.add(drops)
 const m=new T.Matrix4()
 return (active,t)=>{
  group.visible=active
  if(!active)return
  for(let j=0;j<120;j++){
   let a=j%8*Math.PI/4+t*.3,f=(t*.84+Math.floor(j/8)/15)%1
   drops.setMatrixAt(j,m.makeScale(.042,.074,.042).setPosition(cos(a)*1.79*f,2.34+f*(2.54-f*4.2),1+sin(a)*1.79*f))
  }
  drops.instanceMatrix.needsUpdate=true
 }
}
