import {cascade,poseAir,cartSign,poseZoo,kkmpFront,livery,terminalSign} from './venues.js'
// Shared façade artwork for WebGL and perspective canvas.
export function frontage(q,night=false){
let {kind,h,name}=q,a=document.createElement('canvas'),w=a.width=512,H=a.height=Math.round(h*36),c=a.getContext('2d'),seed=kind*277+31
let rand=()=> (seed=seed*16807%2147483647)/2147483647
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function gradient(y,h,...colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
let trim=['#cec4ac','#a26243','#27495c','#557180','#d8c3a2','#9c634e','#e4dfcf','#789196','#b6b5aa','#a88d66','#768796','#c5d1ce'][kind]
let accent=['#253b4a','#683e2b','#0c4b6f','#243d50','#176358','#ab4d34','#255154','#14444b','#63513e','#243946','#232f40','#235648'][kind]
let shop=H-155,rows=Math.max(2,Math.round(shop/110)),rh=shop/rows,cols=kind%3===0?8:12,cw=w/cols
rect(0,0,w,H,gradient(0,H,...(night?['#304056','#102132','#142634']:['#4a7893','#92b6c7','#d2d7cf','#42566a'])))
for(let j=0;j<20;j++){
let u=j*33,y=shop*(.32+rand()*.6)
rect(u,y,50,H-y,'#18304850')
for(let k=y;k<shop;k+=20)rect(u,k,50,4,'#c4d9d622')}
for(let r=0;r<rows;r++){
let y=r*rh
for(let j=0;j<cols;j++){
let x=j*cw,lit=rand()<(night?.48:.12)
rect(x,y,cw,rh,lit?gradient(y,rh,'#493932','#f7cf96','#846349'):rand()<.5?'#07304938':'#e6f4ff17')
if(rand()<.42)rect(x+1,y+3,cw-3,rh*rand()*.6,lit?'#a68a68':'#bfd4d744')
if(lit)rect(x+5,y+rh*.29,cw-10,2.6,'#fff9d8')
rect(x,y,2,rh,'#142432');rect(x+2,y,1,rh,'#d0e3e6ad');rect(x,y+rh*.67,cw,2,'#203343a0')}
rect(0,y,w,6,'#1e303e');rect(0,y+5,w,2,'#c0d4d6')
if(kind%3!==2){rect(0,y+rh-16,w,16,trim);rect(0,y,w,8,'#18262765')}
}
for(let x=0;x<512;x+=kind%3?128:64){rect(x,0,kind%3?6:11,shop,trim);rect(x+6,0,3,shop,'#12263770')}
rect(0,shop,w,155,gradient(shop,155,'#0a1724','#35434b','#805c39','#1a232b'))
for(let i=0;i<12;i++){
let x=i*43
rect(x,shop+41,35,5,'#ffe3a5');rect(x,shop+49,29,4,'#fff2c94d')
for(let j=0;j<4;j++)rect(x+4+rand()*11,shop+87+13*j,7+rand()*15,7,'#ffd590a0')
rect(x,shop+40,4,119,'#18232b')}
rect(209,shop+42,94,113,'#122433');rect(215,shop+49,82,106,'#73969c7d');rect(253,shop+49,5,106,'#192739')
for(let x of [246,263])rect(x,shop+94,3,22,'#e7d8b8')
rect(0,shop,w,40,accent);rect(0,shop+37,w,2,'#ffeac1')
c.font='bold 24px Arial';c.textAlign='center';c.fillStyle='#fff8de';c.fillText(name,256,shop+28)
for(let x of [0,117,382,498])rect(x,shop+40,14,118,trim)
return a}
// Proyeksi perspektif untuk perangkat yang tidak menyediakan WebGL 2.
const {sin,cos,PI,abs}=Math
export function ruralCanvas(canvas,plots,trees,style,site,clearPath){
let c=canvas.getContext('2d'),W,H,F,Y,U,V,X,Z,seed=11,t
let rand=()=> (seed=seed*16807%2147483647)/2147483647
function grad(x,y,a,b,...stops){let g=c.createLinearGradient(x,y,a,b);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function poly(points,col){c.beginPath();for(let [x,y] of points)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
function oval(x,y,a,b,col,ang=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,ang,0,PI*2);c.fill()}
function line(x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function pt(x,z){return [(x-X)*U+(z-Z)*V,(x-X)*V-(z-Z)*U]}
let eye=2.15
function proj([x,d],h){return [W/2+x*F/d,Y+(eye-h)*F/d]}
function floor(x,z,w,d,col){let arr=[pt(x-w,z-d),pt(x+w,z-d),pt(x+w,z+d),pt(x-w,z+d)];groundPoly(arr,col)}
function groundPoly(arr,col){let b=[]
for(let i=0;i<4;i++){let u=arr[i],v=arr[(i+1)%4];if(u[1]>.5)b.push(u);if((u[1]>.5)!=(v[1]>.5))b.push([u[0]+(v[0]-u[0])*(.5-u[1])/(v[1]-u[1]),.5])}if(b.length>2)poly(b.map(a=>proj(a,0)),col)}
function stamp(w,h,paint){let a=document.createElement('canvas');a.width=w;a.height=h;let keep=c;c=a.getContext('2d');paint();c=keep;return a}
let broad=[0,1,2].map(n=>stamp(460,540,()=>{
line(230,540,210,130,36,'#583c27')
for(let i=0;i<14;i++){let x=230+sin(i*8)*122,y=182+cos(i*3)*82
line(220,380,x,y,13,'#624628');oval(x,y,84,81,'#305327')}
for(let i=0;i<2300;i++){let a=rand()*6.28,d=Math.sqrt(rand()),x=230+cos(a)*207*d,y=195+sin(a)*158*d
oval(x,y,4+rand()*13,4+rand()*11,['#274b2e','#3a632e','#63812c','#8ca138'][Math.max(0,Math.min(3,Math.floor((390-y-x*.24)/130+rand()*1.75)))])}}))
const grain=stamp(256,256,()=>{for(let i=0;i<24000;i++){c.fillStyle=i%2?'#1b240d19':'#ffe4a726';c.fillRect(rand()*256,rand()*256,rand()*3,1)}})
let tile=c.createPattern(grain,'repeat')

let fronts=new Map(),dark=false
const kkmpImage=site?kkmpFront():null
function drawCoop(list){
const {x,z,front,h,w}=site.kkmp
// Clip the two roof slopes and their gables at the near plane.
function facet(points,color){
let v=points.map(([u,y,l])=>[...pt(x+u,z+l),y]),out=[]
for(let j=0;j<v.length;j++){
let a=v[j],b=v[(j+1)%v.length]
if(a[1]>.25)out.push(a)
if((a[1]>.25)!==(b[1]>.25)){
let t=(.25-a[1])/(b[1]-a[1]);out.push([a[0]+t*(b[0]-a[0]),.25,a[2]+t*(b[2]-a[2])])}}
if(out.length>=3)list.push([out.reduce((s,a)=>s+a[1],0)/out.length,()=>poly(out.map(p=>proj(p,p[2])),color)])}
for(let sign of [-1,1]){
let end=sign*5.55
facet([[-9.4,4.14,end],[9.4,4.14,end],[9.4,5.6,0],[-9.4,5.6,0]],'#514453')
for(let n=-46;n<=46;n++){
let k=n*.2
facet([[k,4.15,end],[k+.032,4.15,end],[k+.032,5.61,0],[k,5.61,0]],'#807182')}
facet([[8.8*sign,4.12,-5.55],[8.8*sign,4.12,5.55],[8.8*sign,5.6,0]],'#544653')}
if(Z<=front)return
// Project in narrow strips so the artwork follows the wall when viewed obliquely.
const image=kkmpImage
for(let n=0;n<24;n++){
let u=n/24,v=(n+1)/24
let a=pt(x+(u-.5)*w,front+.026),b=pt(x+(v-.5)*w,front+.026)
if(a[1]<.1||b[1]<.1)continue
let left=proj(a,0)[0],right=proj(b,0)[0]
if(right<=left||right<0||left>W)continue
list.push([(a[1]+b[1])/2,()=>{
for(let px=Math.max(0,left);px<Math.min(W,right);px+=2){
let f=(px-left)/(right-left),inv=(1-f)/a[1]+f/b[1],k=F*inv
let start=u+(v-u)*f/b[1]/inv
let width=Math.max(1,image.width*(v-u)*2/((right-left)*a[1]*b[1]*inv*inv))
c.drawImage(image,image.width*start,0,width,image.height,px,Y+(eye-h)*k,2.5,h*k+.5)
}}])}
}
const skins=new Map(),signboard=[0,4,9].includes(site?.i)?terminalSign(site.i===9,site.i===0):null
function drawBus(list,b){
if(b.cabin)return
let {x,z,w,d,h,dir}=b,r=h*.137
if(pt(x,z)[1]<-w/2)return
if(!b.rail)floor(x,z,w*.52,d*.59,'#15243950')
for(let j=0;j<4;j++){
let sign=(j%2?-1:1)*dir,side=j<2
if(side?(Z-z)*sign<=d/2:(X-x)*sign<=w/2)continue
let key=b.k*4+j
if(!skins.has(key))skins.set(key,livery(b,j))
let img=skins.get(key)
function edge(f){return side?pt(x+sign*w*(f-.5),z+sign*d/2):pt(x+sign*w/2,z-sign*d*(f-.5))}
let n=side?24:6
for(let k=0;k<n;k++){
let u=edge(k/n),v=edge((k+1)/n)
if(Math.min(u[1],v[1])<.15)continue
let left=proj(u,0)[0],right=proj(v,0)[0]
if(right<=left||right<0||left>W)continue
list.push([(u[1]+v[1])/2,()=>{
let size=F*2/(u[1]+v[1])
c.drawImage(img,img.width*k/n,0,img.width/n,img.height,left,Y+(eye-h-(b.y||0))*size,right-left+1,(h-.32)*size+1)
}])}
if(side&&!b.rail)for(let f of [.18,.82]){
let a=edge(f)
if(a[1]<.3)continue
let [i,o]=proj(a,r),size=F*r/a[1],rx=size*Math.min(1,Math.abs(Z-z)/a[1])
list.push([a[1]-.36,()=>{oval(i,o,rx,size,'#15202b');oval(i,o,rx*.52,size*.52,'#bcc8ce')}])}
}}
const cartArt=site?.carts.map(cartSign)
function drawVenue(list){
drawCoop(list)
c.fillStyle=grad(0,0,0,Y,...site.sky);c.fillRect(0,0,W,Y+1)
c.fillStyle=site.ground;c.fillRect(0,Y,W,H)
for(let q of site.tiles)floor(q.x,q.z,q.w/2,q.d/2,q.c)
for(let q of site.walls)floor(q.x+.42,q.z+.52,q.w/2+.2,q.d/2+.2,'#131a3426')
c.fillStyle=tile;c.fillRect(0,Y,W,H)
if(site.i===7){
if(Z<-38&&Math.abs(X+13.5)<3.5){
c.fillStyle=grad(0,0,0,H,'#121923','#2c3a4c','#525b66');c.fillRect(0,0,W,H)
}else{
// Layered ridges beyond the playable hills.
for(let j=0;j<3;j++){
let ridge=[[0,Y],[W,Y]]
for(let u=W;u>=-6;u-=6){
let a=Math.atan2(V,U)+Math.atan((u-W/2)/F)
ridge.push([u,Y-F*(.29-j*.078+.048*sin(a*7+j*3)+.034*sin(a*13+j)+.015*cos(a*25+j))])}
poly(ridge,['#87bad0','#65a29e','#518967'][j])}
}
for(let z=-38;z<78;z+=2){
let x=site.bend(z),b=site.bend(z+2)
for(let [w,col] of [[4.6,'#a5dfbd'],[4.36,'#4acaba'],[3.6,'#23a9b3'],[2.25,'#168da6']]){
groundPoly([pt(x-w,z),pt(x+w,z),pt(b+w,z+2.025),pt(b-w,z+2.025)],col)}}
for(let j=0;j<490;j++){
let z=(j*17.71+t*1.52)%148-74,x=site.bend(z)+4.16*sin(j*31.2)+.08*cos(t*2+j)
if(z<-38||pt(x,z)[1]<.6)continue
floor(x,z,.022+.016*sin(t*3+j),.12+.38*Math.abs(sin(j)),j%3?'#c6fff38c':'#ffffffde')}
for(let z=-24;z<=48;z+=24){
for(let j=-12;j<=12;j++)floor(site.bend(z)+j*.48,z,.246,1.9,j%3?'#bd7942':'#d39152')}
}
if(site.i===7)cascade(t,(x,y,z,w,h,d,color,foam)=>{
let b=pt(x,z),depth=b[1]
if(depth<.24||depth>69)return
let [u,v]=proj(b,y),s=F/depth,r=w*s*.57
list.push([depth-.1,()=>{
if(foam)oval(u,v,r,h*s*.5,color)
else{c.fillStyle=color;c.fillRect(u-r,v-s*h*.5,r*2+.6,s*h)}}])})
for(let a of site.carts){
let x=a.x+1.24*a.nx,z=a.z+1.24*a.nz
if((X-x)*a.nx+(Z-z)*a.nz<0||pt(x,z)[1]>36)continue
let img=cartArt[a.n]
for(let j=0;j<32;j++){
let f=j/8-2,g=f+.125,u=pt(x+a.nz*f,z-a.nx*f),v=pt(x+a.nz*g,z-a.nx*g)
if(Math.min(u[1],v[1])<.2)continue
let left=proj(u,2.655),right=proj(v,2.655)
if(right[0]<0||left[0]>W||right[0]<=left[0])continue
list.push([u[1]-.25,()=>c.drawImage(img,j*16,0,16,88,left[0],left[1],right[0]-left[0]+1,.69*F/u[1])])}}
let boardZ=site.i===0?-6.65:site.i===9?9.74:17.11,boardY=site.i===0?5.485:site.i===9?3.245:6.115
if(signboard&&(site.i===0?Z>boardZ:Z<boardZ)){
for(let j=0;j<56;j++){
let dx=site.i===0?1:-1,a=pt(-12+dx*(j*.25-7),boardZ),b=pt(-12+dx*(j*.25-6.75),boardZ)
if(a[1]<.3||b[1]<.3)continue
let left=proj(a,boardY),right=proj(b,boardY)
if(right[0]<0||left[0]>W||right[0]<=left[0])continue
list.push([a[1]-.2,()=>c.drawImage(signboard,j*1024/56,0,1024/56,112,left[0],left[1],right[0]-left[0]+1,1.53*F/a[1])])}}
for(let a of site.flights){
let b=pt(a.x,a.z)
if(b[1]>1){
let [u,v]=proj(b,0)
oval(u,v,.32*a.span*F/b[1],.09*a.span*F/b[1],'#1c34452b')}}
for(let [animate,models] of [[poseAir,site.skyFleet],[poseZoo,site.zoo]])animate(models,t,X,Z,(x,y,z,w,h,d,color,turn)=>{
let b=pt(x,z),depth=b[1]
if(depth<.5||Math.abs(b[0])>depth*W/(2*F)+2)return
let [u,v]=proj(b,y),s=F/depth,ct=cos(turn)*U+sin(turn)*V,st=sin(turn)*U-cos(turn)*V
let r=s*Math.hypot(w*ct,d*st),rh=h*s,tilt=0
if(animate===poseAir){
 // Project the three radii to screen space, including foreshortening on the rug.
 const k=b[0]/depth,l=(eye-y)/depth
 const ax=w*(ct+k*st),ay=w*l*st,bx=d*(k*ct-st),by=d*l*ct
 const xx=ax*ax+bx*bx,yy=ay*ay+by*by+h*h,xy=ax*ay+bx*by
 const spread=Math.hypot(xx-yy,2*xy)
 r=s*Math.sqrt((xx+yy+spread)*.5);rh=s*Math.sqrt(Math.max(0,(xx+yy-spread)*.5))
 tilt=Math.atan2(2*xy,xx-yy)*.5
}
if(r<.7)return
list.push([depth-.45*Math.hypot(w*st,d*ct),()=>{
oval(u,v,r,rh,color,tilt)
if(r>6)oval(u,v-rh*.24,r*.69,rh*.61,'#ffffff16',tilt)}])})
for(let b of site.fleet)drawBus(list,b)
for(let line of site.rail)for(let car of line.cars)drawBus(list,car)
for(let q of site.rail.length?site.parts.concat(...site.rail.map(a=>a.details)):site.parts){
let {x,y,z,w,h,d,c:tone,shape}=q,b=pt(x,z),dist=b[1],size=Math.max(w,h,d)
if(site.i===7&&w===50)continue
if(site.i===7&&Math.abs(x+13.5)<5&&z<=-38&&h===.06){floor(x,z,w/2,d/2,tone);continue}
if(site.i===7&&h===.09&&d===3.8)continue
if(dist<.25||dist>60+size||Math.abs(b[0])>dist*W/(2*F)+size||size<.5&&dist>26||d>100)continue
if(shape==='oval'){
let [u,v]=proj(b,y),r=F*(w*Math.abs(U)+d*Math.abs(V))/(2*dist),rh=F*h/(2*dist)
list.push([dist-Math.min(w,d)*.35,()=>{oval(u,v,r,rh,tone);oval(u-r*.16,v-rh*.23,r*.74,rh*.64,'#ffffff12')}])
continue}
let corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,l])=>pt(x+a*w/2,z+l*d/2))
let top=corners.map(([x,d])=>proj([x,Math.max(.2,d)],y+h/2)),low=corners.map(([x,d])=>proj([x,Math.max(.2,d)],y-h/2))
for(let j=0;j<4;j++){
let k=(j+1)%4
if(shape==='cooperative'&&j===2)continue
if(top[j][0]<=top[k][0]||Math.max(corners[j][1],corners[k][1])<.3)continue
let face=[top[j],top[k],low[k],low[j]]
list.push([(corners[j][1]+corners[k][1])/2,()=>{poly(face,tone);if(j%2)poly(face,'#11223e55')}])}
if(y+h/2<eye)list.push([dist,()=>{poly(top,tone);poly(top,'#ffffff20')}])
else if(y-h/2>eye)list.push([dist,()=>{poly(low,tone);poly(low,'#11223e44')}])
}}
function tower(q,list){
let {x,z,h,w,kind}=q,idx=kind+(dark?12:0)
if(!fronts.has(idx))fronts.set(idx,frontage(q,dark))
let img=fronts.get(idx)
for(let side of [0,1]){
let pos=side?X-x:Z-z
if(abs(pos)<=w)continue
let sign=Math.sign(pos),edge=u=>side?pt(x+sign*w,z-u*sign):pt(x+u*sign,z+sign*w)
let b=edge(-w),e=edge(w)
if(b[1]<.35&&e[1]<.35)continue
function clip(u,v){let a=(.35-u[1])/(v[1]-u[1]);u[0]+=a*(v[0]-u[0]);u[1]=.35;return a}
let start=0,end=1
if(b[1]<.35)start=clip(b,e);if(e[1]<.35)end=1-clip(e,b)
let left=proj(b,0)[0],right=proj(e,0)[0]
if(right<left){[left,right]=[right,left];[b,e]=[e,b];[start,end]=[1-end,1-start]}
if(right<0||left>W||right-left<.3)continue
let d=Math.max(.1,Math.min(b[1],e[1])*.72+Math.max(b[1],e[1])*.28)
list.push([d,()=>{
let stride=d<17?2:4
for(let u=Math.max(0,left);u<Math.min(W,right);u+=stride){
let f=(u-left)/(right-left),inv=(1-f)/b[1]+f/e[1],k=F*inv
let a=start+(end-start)*f/e[1]/inv
let sw=Math.max(1,512*(end-start)*stride/((right-left)*e[1]*b[1]*inv*inv))
c.drawImage(img,Math.min(511,Math.max(0,a*512)),0,sw,img.height,u,Y+(eye-h)*k,stride+1,h*k+1)}
if(side)poly([proj(b,0),proj(e,0),proj(e,h),proj(b,h)],'#0b1a3242')
for(let [h1,h2,col] of [[h,h+.23,'#465969'],[4.23,4.48,'#203140'],[4.18,4.23,'#ffe2a2']])poly([proj(b,h1),proj(e,h1),proj(e,h2),proj(b,h2)],col)
}])}}
function lamp(x,z,list){
let p=pt(x,z),d=p[1];if(d<1||abs(p[0])>W*d/F*.52+2)return
let [a,b]=proj(p,0),k=F/d
list.push([d,()=>{line(a,b,a,b-5*k,.093*k,'#29343a');line(a,b-5*k,a+.9*k,b-5*k,.11*k,'#29343a')
line(a+.48*k,b-4.95*k,a+.9*k,b-4.95*k,.065*k,'#ffe7a2')
c.fillStyle='#127477';c.fillRect(a+.043*k,b-4.28*k,k*.65,k*1.43)
c.fillStyle='#f4ead5';c.font='bold '+Math.max(1,.14*k)+'px Arial';c.fillText('ARUNA',a+.08*k,b-3.86*k)
for(let j=0;j<3;j++)line(a+.15*k,b-(3.38-j*.14)*k,a+.55*k,b-(3.5-j*.14)*k,.038*k,'#b2ece2') }])}
function avatar(x,y,k,a,front,say){
let {cloth,skin,scarf,spec,grey,hat,i}=style(a.i),hair=grey?'#a59886':'#29201c',s=a.stride
c.save();c.translate(x,y);c.scale(k/200,k/200);c.lineCap='round'
oval(0,0,51,7,'#16231550')
let pose=a.pose,seat=pose==='sit',read=pose==='read',chat=pose==='chat',sell=pose==='sell',wave=pose==='wave',beat=sin(3*t+i)
if(seat){
for(let j of [-1,1])line(j*57,-40,j*57,-3,7,'#26394b')
for(let n of [43,65,82])line(-143,-n,143,-n,13,'#ac6336')}
c.translate(0,seat?36-2*sin(2*t+i):i<0?-2*sin(2*t+i)-4*abs(s):0)
if(!seat)for(let j of [-1,1]){let xx=j*13,h=j*s*16;line(xx,-86,xx-h*.4,-47+h*.42,21,'#28363b');line(xx-h*.4,-47+h*.42,xx,-11+Math.min(0,h),17,'#334044');oval(xx,-7+Math.min(0,h),10,6,'#291f19')}
if(scarf&&!seat)poly([[-22,-112],[22,-112],[34,-42],[-34,-42]],'#513d44')
if(seat)for(let j of [-1,1]){
line(j*12,-85,j*19,-73,23,'#263543');line(j*19,-73,j*19,-42,16,'#364452');oval(j*19,-40,10,6,'#291f19')}
for(let j of [-1,1]){let h=s*j*11-(say&&j>0?26+5*sin(t*6):0)
let ex=j*33,ey=-107,hx=j*(35-h*.45),hy=-79+h*1.6
if(read||seat||sell){hx=j*22;hy=read?-122:seat?-86:-102+6*beat*j}
if(chat&&j===1){hx=44+6*beat;hy=-130+10*beat}
if(wave&&j===1){ex=51;ey=-145;hx=52+12*sin(t*5);hy=-174}
line(j*25,-137,ex,ey,16,cloth);line(ex,ey,hx,hy,11,skin);oval(hx,hy,7,9,skin)}
let g=grad(-28,0,29,0,'#0006','#fff1','#0005')
for(let m of [cloth,g]){c.fillStyle=m;c.beginPath();c.moveTo(-23,-84);c.quadraticCurveTo(-27,-117,-28,-139);c.quadraticCurveTo(0,-155,28,-139);c.lineTo(23,-84);c.fill()}
if(!front&&i<0){line(-22,-134,-16,-110,7,'#67482b');line(22,-134,16,-110,7,'#67482b');c.fillStyle='#27443c';c.beginPath();c.roundRect(-22,-139,44,49,8);c.fill();c.fillStyle='#52644e';c.fillRect(-18,-119,36,22);c.fillStyle='#cb9045';c.fillRect(-5,-117,10,6)}
else{for(let j=0;j<4;j++)oval(0,-133+11*j,1,1,'#f2ce86')}
if(read){
c.fillStyle='#22506c';c.fillRect(-24,-133,48,31)
for(let j of [-1,1]){c.fillStyle='#fff1d0';c.fillRect(j*11-10,-131,20,26);for(let n=0;n<4;n++)line(j*11-7,-127+n*5,j*11+7,-127+n*5,1,'#856e54')}}
if(sell){
c.fillStyle='#944826';c.fillRect(-90,-85,180,83)
c.fillStyle='#d69860';c.fillRect(-95,-88,190,13)
for(let j=-4;j<=4;j++){c.fillStyle=j%2?'#cf5832':'#ffe0b4';c.fillRect(j*20-10,-80,20,21)}
for(let j=-3;j<=3;j++)oval(j*23,-96,12,11,['#f07523','#a9c94f','#e9b429'][Math.floor((j+3)/3)])}
line(0,-153,0,-145,16,skin)
c.translate(0,-167);c.rotate((read?.13:0)+.033*sin(t*1.6+i))
if(scarf){oval(0,5,22,30,cloth);oval(0,21,26,12,cloth)}
oval(0,-3,18,21,hair)
if(front){
if(!scarf)for(let j of [-1,1])oval(j*16,2,3.2,5,skin)
oval(0,1,16,20,skin);oval(0,1,16,20,grad(-16,0,16,0,'#57261955','#ffcc880e','#54201250'))
for(let j of [-1,1]){
let y=sin(t*2.6+i)>.97?.1:1
oval(j*6.5,0,3.6,1.66*y,'#fff5e6');oval(j*6.5,0,1.55,1.7*y,'#382015');oval(j*6.5-.45,-.48,.4,.4*y,'white')
oval(j*6.6,-3.7,4.4,.95,hair,.07*j)
if(spec){c.strokeStyle='#332a25';c.lineWidth=.65;c.beginPath();c.ellipse(j*6.7,.2,5.7,4.75,0,0,7);c.stroke();line(-1,.3,1,.3,.65,'#302720')}}
oval(-.3,5,2.3,1,'#7a341d66')
if(grey&&!scarf||!scarf&&i===0)oval(0,8,6,1.8,hair)
oval(0,10,4.8,say||chat&&beat>0?1+2.2*abs(sin(t*12)):.67,'#6a2d26')
if(!hat&&!scarf)oval(-5,-15,12,5.7,hair,-.3)
if(scarf){oval(6,-16,16,7,cloth,.5);oval(-12,-12,11,5,cloth,-.9)}}
if(hat)poly([[-18,-10],[-17,-26],[17,-26],[18,-10]],'#211f22')
c.restore()}
return f=>{
W=f.W;H=f.H;t=f.t;F=H*1.02;Y=(site?.i===0&&!f.focus?.55:site?.i===3&&!f.focus?.61:site?.i===9&&!f.focus?.55:site?.i===2&&!f.focus?.47:.382)*H
if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
let a=f.focus?0:f.seat?f.seat.angle:f.watch?.air?(f.watch.air.z<0?0:PI):f.yaw

dark=f.night;eye=2.15
U=cos(a);V=sin(a)
let reach=window.aruna?.zoom||4.65,cx=f.p.x+U*f.offset,cz=f.p.z+V*f.offset
if(!f.focus)for(let k=.5;k<reach+.04;k+=.2)if(!clearPath(cx-V*k,cz+U*k,site?.i===7)){reach=k-.24;break}
X=f.focus?f.focus.x:cx-reach*V;Z=f.focus?f.focus.z+5:cz+reach*U
if(site?.i===7&&!f.focus&&Math.abs(f.p.x+13.5)<4&&f.p.z>=-37&&f.p.z<-18){
let view=Math.max(0,U)*Math.min(1,(f.p.z+37)/10)
Y+=H*.225*view;F-=H*.56*view}
if(f.seat){
X=f.seat.x;Z=f.seat.z;eye=f.seat.y;F=H*.5/Math.tan((f.seat.fov||60)*PI/360);Y=H*.5-F*f.seat.slope
}else if(f.watch?.air){
let air=f.watch.air
X=air.x;Z=air.z+(air.z<0?1:-1)*air.span*1.35
F=Math.min(H*1.14,W*1.08)
eye=air.y+(air.k===9?3:0)+air.span*.24
Y=H*.49-F*.24/1.35
}else if(f.watch?.line){
X=f.p.x;Z=f.p.z;F=Math.min(H*.96,W*1.04)
Y=H*.48+F*(f.watch.line.y+1.68-2.15)/Math.abs(f.watch.line.z-Z)
}else if(f.watch){X=f.p.x+1.45;Z=f.p.z;F=Math.min(H*1.22,W*1.26);Y=H*(f.watch.high?.59:.48)}
let list=[]
if(f.store){c.fillStyle='#fff1ce';c.fillRect(0,0,W,H)}
else if(site)drawVenue(list);else{
c.fillStyle=grad(0,0,0,Y,...(dark?['#122239','#2d4864','#876975']:['#72acdb','#c0d9eb','#ffe5c7']));c.fillRect(0,0,W,H)
for(let layer=0;layer<2;layer++)for(let j=0;j<100;j++){
let b=j*PI/50-a
if(cos(b)<.25)continue
let x=W*.5+F*Math.tan(b),w=.084*F/cos(b)**2,h=H*(.057+abs(sin(j*52+layer))*.16)*(1.45-layer*.66)
c.fillStyle=dark?'#132b41':layer?'#698495':'#91a9b8';c.fillRect(x,Y-h,w,h+2)
for(let y=Y-h+2;y<Y;y+=8){c.fillStyle=dark?'#fdd49788':'#c9d8db55';c.fillRect(x+2,y,w-4,2)}}
c.fillStyle=grad(0,Y,0,H,'#797d85','#515967','#353a42');c.fillRect(0,Y,W,H)
for(let q of plots){
let {x,z,home}=q,[l,d]=pt(x,z);if(d< -16||abs(l)>Math.max(d,0)*W/F+26)continue
floor(x,z,9,9,'#c3bfb7')
if(d<34){
for(let j=-8;j<=8;j++){floor(x+j,z,.013,9,'#848b8d');floor(x,z+j,9,.013,'#848b8d')}
for(let s of [-1,1]){
floor(x+s*7.78,z,.105,7.8,'#ce9442');floor(x,z+s*7.78,7.8,.105,'#ce9442')
for(let j=-8;j<=8;j++){floor(x+s*8.94,z+j,.065,.5,j%2?'#eef2df':'#39424c');floor(x+j,z+s*8.94,.5,.065,j%2?'#eef2df':'#39424c')}}}
if(home){floor(x+1,z+1,7.1,7.3,'#1428343d');tower(q,list)}
else{floor(x,z,6,6,'#75924c');floor(x,z,3.7,3.7,'#e3d9c9');floor(x,z,3.35,3.35,'#6ca7b3')}
for(let k of [-1,1])lamp(x+8.42*k,z-6*k,list)}
for(let i=-48;i<=48;i+=24)for(let j=-48;j<=48;j+=24){
let [l,d]=pt(i,j);if(d< -22||d>44||abs(l)>55)continue
for(let s of [-1,1]){
for(let n=-3;n<=3;n++){floor(i+s*3.5,j+n*.81,.82,.19,'#f5f3e6');floor(i+n*.81,j+s*3.5,.19,.82,'#f5f3e6')}
for(let n of [6,10,14,18]){floor(i+s*.11,j+n,.04,1.15,'#efb961');floor(i+n,j+s*.11,1.15,.04,'#efb961')}}}
for(let z=-60;z<=60;z+=24){
floor(0,z,3.02,7,'#b8b9b9')
for(let j=-6;j<=6;j++)floor(0,z+j,3,.012,'#808695')
for(let s of [-1,1]){
floor(s*1.52,z,.07,7,'#ce994a')
for(let j of [-5.9,0,5.9]){
let p=pt(s*2.75,z+j),d=p[1];if(d<1||d>42)continue
list.push([d,()=>{let [x,y]=proj(p,0),k=F/d;line(x,y,x,y-.85*k,k*.15,'#22364b');line(x,y-.71*k,x,y-.78*k,k*.155,'#ffe8b3')}])}}}
c.fillStyle=tile;c.fillRect(0,Y,W,H)
for(let q of trees){let {x,z,h,palm}=q,b=pt(x,z),d=b[1];if(d<.7||abs(b[0])>d*W/F*.5+5)continue
let [u,v]=proj(b,0),k=F*h/d
list.push([d,()=>{oval(u+k*.09,v,k*.29,k*.04,'#2725194d');c.drawImage(broad[Math.floor(h*2)%3],u-.3*k,v-k,k*.6,k);c.fillStyle='#505c66';c.fillRect(u-F*.52/d,v-F*.44/d,F*1.04/d,F*.44/d)}])}
}
if(!f.focus)for(let q of f.actors){let b=pt(q.x,q.z),d=b[1];if((q.i===-1&&(reach<1.8||window.aruna?.enabled))||d<.7||d>60)continue
let [x,y]=proj(b,0)
list.push([d,()=>{avatar(x,y,F/d*2,q,q.i>=0,false)
if(q.pin){let [,top]=proj(b,(q.pose==='sit'?2.06:2.48)+.08*sin(t*3)),r=Math.max(8,F*.18/d)
let diamond=[[x,top-r*1.25],[x+r,top],[x,top+r*1.25],[x-r,top]]
poly(diamond,q.pin===2?'#deff51':'#ffac39');c.strokeStyle='#263216';c.lineWidth=1.5;c.stroke()
poly([diamond[0],diamond[1],diamond[2]],'#0002')}}])}
window.aruna?.cpu(c,list,(x,y,z)=>{let pos=pt(x,z);return [...proj(pos,y),pos[1]]},f,reach<1.8)
list.sort((a,b)=>b[0]-a[0]).forEach(([d,paint])=>{c.globalAlpha=Math.max(.35,1-Math.max(d-14,0)/95);paint()});c.globalAlpha=1
if(f.focus){
let {x,y,scale}=f.portraitFrame
// Canvas avatars use a 200-unit rig with the face 167 units above the feet.
avatar(x,y+1.67*scale,2*scale,{...f.focus,pose:null,stride:0},true,f.say)}
}}
