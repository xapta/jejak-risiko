import * as T from './three.js'
const view=$('view'),gl=view.getContext('webgl2',{alpha:true,antialias:true}),ctx2=gl?null:view.getContext('2d'),PI=Math.PI,{sin,cos,hypot,abs,max,min,floor}=Math,clamp=(a,b,c)=>max(b,min(a,c))
const sheet=(a,b=a)=>Object.assign(document.createElement('canvas'),{width:a,height:b}),load=name=>new Promise((yes,no)=>{let img=new Image;img.onload=()=>yes(img);img.onerror=no;img.src=name+'.webp'})
const [fac,tex,trees,sky,warga,room,flowers]=await Promise.all(['fasad','tekstur','pohon','langit','warga','ruangan','bunga'].map(load))
function tile(im,x,y,w,h,n=512,m=n){let c=sheet(n,m);c.getContext('2d').drawImage(im,x,y,w,h,0,0,n,m);return c}
const tiles=[fac,tex].flatMap(im=>[0,1,2,3].map(k=>tile(im,k%2*627+6,floor(k/2)*627+6,615,615)))
const rooms=[0,1,2,3].map(k=>tile(room,k%2*room.width/2+4,floor(k/2)*room.height/2+4,room.width/2-8,room.height/2-8,850,425))
const leaves=[[0,489],[491,888],[1392,382]].map(([u,b])=>tile(trees,u,0,b,887,b,887))
const shadows=leaves.map(m=>{let v=sheet(256,256),a=v.getContext('2d');a.drawImage(m,0,0,256,256);a.globalCompositeOperation='source-in';a.fillStyle='#102020';a.fillRect(0,0,256,256);return v})
const pano=sheet(3072,1024),pc=pano.getContext('2d');pc.drawImage(sky,0,0);pc.translate(3072,0);pc.scale(-1,1);pc.drawImage(sky,0,0)
$('sky').style.backgroundImage='url('+pano.toDataURL('image/jpeg',.92)+')'
const places=[[0,-13,0],[-24,4,1], [24,4,-1],[24,-15,-1],[-24,-15,1],[24,25,-1],[-24,25,1],[16,48,2],[-16,48,2],[0,48,2]]
const blocks=[],sites=[],objects=[],flora=[],persons=[],fixed=[],moving=[],dynamic=[],materials=new Map()
let group=fixed,base=[0,0,0,1],seed=923
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
const local=(x,y,z)=>[base[0]+x*base[3]+z*base[2],y,base[1]+z*base[3]-x*base[2]]
function set(x=0,z=0,a=0){base=[x,z,sin(a),cos(a)]}
function block(x,z,b,d){let [a,,e]=local(x,0,z),c=abs(base[3]),v=abs(base[2]),w=(c*b+v*d)/2,h=(c*d+v*b)/2;blocks.push([a-w,e-h,a+w,e+h])}
function quad(m,...p){group.push([m,...p.map(v=>local(...v))])}
function wall(x,y,z,b,h,m){quad(m,[x-b/2,y+h,z],[x+b/2,y+h,z],[x+b/2,y,z],[x-b/2,y,z])}
function box(x,y,z,b,h,d,m,side=m,top=m){
let l=x-b/2,r=x+b/2,f=z+d/2,k=z-d/2,t=y+h
wall(x,y,f,b,h,m);wall(x,y,k,b,h,m)
for(let a of [l,r])quad(side,[a,t,k],[a,t,f],[a,y,f],[a,y,k])
quad(top,[l,t,k],[r,t,k],[r,t,f],[l,t,f])
}
const floorMap=sheet(4096),g=floorMap.getContext('2d'),scale=32
g.translate(2048,2048);g.scale(scale,scale)
function ground(x,z,b,d,m){g.save();if(typeof m==='string')g.fillStyle=m;else{let pat=g.createPattern(tiles[m],'repeat');pat.setTransform(new DOMMatrix().scale(.009));g.fillStyle=pat}g.fillRect(x-b/2,z-d/2,b,d);g.restore()}
ground(0,0,128,128,7);ground(0,13,56,78,5)
for(let x of [-16,16]){ground(x,12,6,62,6);for(let z=-18;z<44;z+=4)ground(x,z,.13,1.8,'#f3e5ba');for(let j of [-1,1])ground(x+2.7*j,12,.10,62,'#cbc8af')}
for(let z of [-7,36]){ground(0,z,38,6,6);for(let x=-12;x<13;x+=4)ground(x,z,1.8,.12,'#f3e5ba');for(let u of [-1,1])ground(0,z+u*2.7,26,.1,'#efe7c9');for(let x=-1;x<=1;x+=.5)ground(0,z+x*2.35,3,.28,'#ede6d3')}
for(let x of [-8,8])for(let z of [3,23]){ground(x,z,7.4,13.4,'#e3d9c4');ground(x,z,7,13,7)}
function shadow(x,z,b,d,opacity=.35){g.save();g.translate(x,z);g.scale(b,d);let a=g.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,'rgba(9,19,27,'+opacity+')');a.addColorStop(1,'transparent');g.fillStyle=a;g.fillRect(-1,-1,2,2);g.restore()}
function plant(x,z,k,h,solid=false){
let m=leaves[k],b=h*m.width/m.height;flora.push([x,z,m,b,h]);shadow(x,z,2,1,.55)
g.save();g.translate(x,z);g.transform(.78,.15,-.67,.55,0,0);g.globalAlpha=.48;g.drawImage(shadows[k],-b/2,-h,b,h);g.restore()
if(solid){set();block(x,z,.6,.6)}
}
for(let x of [-1,1]){
for(let z of [3,23]){
for(let k=-2;k<=2;k++){plant(x*11.2,z+k*2.1,1,1.65)}
}

for(let z of [-2,8,17,28]){plant(10.5*x,z,z===8||z===28?1:0,10+rnd()*4,true);plant(6*x,z,2,4+rnd()*2,true)}
for(let z=-22;z<53;z+=10)plant(21*x,z,0,9+rnd()*4,true)
for(let k=0;k<14;k++){plant(x*38,k*6-30,k%3,12+rnd()*8);plant(k*6-39,x<0?-27:59,k%3,10+rnd()*9)}
}
function plaq(t,ratio=5,col='#153433',ink='#ffe4a0'){let c=sheet(768,Math.round(768/ratio)),p=c.getContext('2d');p.fillStyle=col;p.fillRect(0,0,c.width,c.height);p.strokeStyle=ink;p.lineWidth=4;p.strokeRect(8,8,c.width-16,c.height-16);p.fillStyle=ink;p.font='bold '+min(c.height*.6,1100/t.length)+'px Georgia';p.textAlign='center';p.textBaseline='middle';p.fillText(t,384,c.height/2,720);return c}
function roof(b,y,d,h){
let a=b/2+.72,f=.85,k=-d-.85,e=-d/2,r=max(.1,a-d/2)
quad(tiles[4],[-r,y+h,e],[r,y+h,e],[a,y,f],[-a,y,f]);quad(tiles[4],[r,y+h,e],[-r,y+h,e],[-a,y,k],[a,y,k])
for(let t of [-1,1])quad('#753a24',[t*r,y+h,e],[t*r,y+h+.01,e],[t*a,y,k],[t*a,y,f])
box(0,y-.17,-d/2,2*a,.16,d+1.7,'#472b22');box(0,y+h,e,2*r+.3,.13,.22,'#8c4324')
}
function house(j,x,z,a){
set(x,z,a*PI/2)
let main=j===0,shop=[1,6].includes(j),storage=[5,7,8].includes(j),b=main?20:shop?15:12,d=8,h=main?4.3:3.8,paint=main?'#f7ebd7':shop?'#e2b678':storage?'#9faeb0':'#eee3cc',side='#928674',wood='#523524',door=main?3.5:2.7
let p=local(1.25,0,1.5);sites[j]=p
g.save();g.translate(x,z);g.rotate(-a*PI/2)
ground(0,-4,b,8,5);ground(0,-4,b,8,'#120e0877')
if(main)ground(0,1.7,9,3.4,'#201b194d')
g.restore();shadow(x,z,b*.95,6,.54)
for(let t of [-1,1]){
let bw=(b-door)/2,u=t*(door/2+bw/2)
block(u,0,bw,.32);block(t*b/2,-d/2,.4,d)
box(u,0,0,bw,h,.32,paint,side)
box(t*b/2,0,-d/2,.4,h,d,side,paint)
let n=main?2:1
for(let k=0;k<n;k++)wall(t*(door/2+(k+.5)*bw/n),.05,.18,bw/n-.16,h-.17,tiles[shop?3:storage?2:0])
box(t*(door/2+.02),0,.18,.18,h,.3,wood)
}
block(0,-d,b,.4);box(0,0,-d,b,h,.4,'#937b5f',side)
wall(0,.02,-d+.25,min(10,b-.4),h-.04,rooms[main||j===9?0:shop?1:storage?2:3])
box(0,3.2,0,door,.95,.3,paint)
quad('#827668',[-b/2,h,-d],[b/2,h,-d],[b/2,h,0],[-b/2,h,0])
box(0,.02,-5,4,1,1.2,wood,'#402b20','#936041');block(0,-5,4,1.2)
box(-.6,1.03,-5,.92,.04,.52,'#f6e7c7')
wall(.58,1.03,-5,.96,.58,plaq('BAB '+roman[j],1.7,'#13333a','#f8cf72'))
wall(0,.26,-4.37,2.6,.48,plaq('ARSIP  •  '+q[j][4].toUpperCase(),5.4))

for(let u of [-1,1])for(let k=0;k<3;k++){box(u*(b/2-1.24),0,-2.4-k*1.7,1.55,1+k*.34,1.3,'#ab7a42','#87592c','#c69a6b');block(u*(b/2-1.24),-2.4-k*1.7,1.55,1.3)}
if(main){
box(0,h,-d/2,b,3.8,d,paint,side)
for(let k=-2;k<=2;k++)wall(k*4,h,.02,3.93,3.75,tiles[0])
box(0,h-.12,-d/2,b+.5,.25,d+.55,'#cabeac')
for(let u of [-3.9,-2.6,2.6,3.9]){
box(u,0,2.8,.47,4.9,.47,'#fff7e6','#b7a997');block(u,2.8,.47,.47)
for(let v of [0,4.42])box(u,v,2.8,.69,.38,.69,'#ebe1cb','#b5a799')}
box(0,4.76,1.6,9.4,.46,3.6,'#eadfcb','#ac9f8c')
quad('#f4e3c7',[-4.7,5.21,3.4],[0,7.2,3.4],[.01,7.2,3.4],[4.7,5.21,3.4])
wall(0,5.37,3.44,4.1,.69,plaq('BALAI KOTA',6))
for(let u of [-1,1]){box(u*5.8,0,2,.064,6,.064,'#bab9b0')}
roof(b,h+3.8,d,3.9)
}else{
roof(b,h,d,shop?2:2.5)
wall(0,3.01,.99,5.1,.59,plaq(q[j][4].toUpperCase(),6,shop?'#922d1b':'#163834'))
if(shop)for(let u=-7;u<=7;u++)quad(u%2?'#bd4024':'#ffdf9c',[u-.5,3.12,.22],[u+.5,3.12,.22],[u+.5,2.5,2],[u-.5,2.5,2])
}
}
places.forEach((p,j)=>house(j,...p))
set()
for(let t of [-1,1])for(let z of [-2,8,17,28]){let x=t*4.1;block(x,z,.22,.22);box(x,0,z,.13,3.25,.13,'#172623');box(x,0,z,.28,.5,.28,'#20322f');box(x,3.23,z,.34,.53,.34,'#ffefbb');box(x,3.75,z,.51,.1,.51,'#122323');box(x,3.85,z,.15,.19,.15,'#102021');shadow(x+.9,z-.3,1.8,.3)}
for(let t of [-1,1])for(let z of [4,22]){
let x=t*4.6;block(x,z,1,2.6);box(x,.43,z,.76,.12,2.6,'#5b3924','#71422a','#ad6b35');box(x+t*.4,.48,z,.11,.62,2.6,'#71412b');for(let u of [-1,1])box(x,0,z+u,.6,.45,.14,'#172725');shadow(x,z,1,2)}
const tones=new Map()
function tint(hex,f){let k=hex+f;if(!tones.has(k)){let v=parseInt(hex.slice(1),16);tones.set(k,'#'+[16,8,0].map(i=>min(255,floor(((v>>i)&255)*f)).toString(16).padStart(2,'0')).join(''))}return tones.get(k)}
function lathe(x,y,z,rings,col,n=9,tilt=0){
let prev
for(let [dy,rx,rz,off=0] of rings){
let pts=[]
for(let u=0;u<n;u++){let a=u*2*PI/n,k=cos(a)*rz+off;pts.push([x+sin(a)*rx,y+dy*cos(tilt)-k*sin(tilt),z+dy*sin(tilt)+k*cos(tilt)])}
if(prev)for(let u=0;u<n;u++){let k=(u+1)%n;quad(tint(col,.8+.19*cos((u+1)*2*PI/n)+.1*sin((u+1)*2*PI/n)),prev[u],prev[k],pts[k],pts[u])}
prev=pts}}
function person(x,z,a,step,shirt,hero=false){
set(x,z,a);let skin='#b67750',pants='#26303c',hair='#201a19',y=.93+abs(step)*.025
for(let u of [-1,1]){
let t=step*u*.62,k=max(0,-t)*1.2+.09,leg=y-.43*cos(t),dz=-.43*sin(t)
lathe(u*.108,y,0,[[.06,.108,.12],[-.18,.104,.11],[-.46,.084,.09]],pants,8,t)
lathe(u*.108,leg,dz,[[.035,.086,.091],[-.16,.075,.087],[-.42,.068,.07]],pants,8,t+k)
lathe(u*.108,leg-.4*cos(t+k),dz-.4*sin(t+k),[[.07,.066,.08],[-.015,.085,.148,.052],[-.063,.085,.15,.05],[-.064,0,0]],'#372820',8)
lathe(u*.242,y+.445,0,[[.07,.02,.03],[.01,.084,.094],[-.23,.074,.077],[-.38,.065,.06]],shirt,8,-t*.8)
lathe(u*.242,y+.445,0,[[-.34,.055,.061],[-.53,.044,.046,.035],[-.62,.043,.055,.055],[-.7,.026,.033,.08],[-.705,0,0,.08]],skin,7,-t*.8)
}
lathe(0,y,0,[[-.06,.207,.145],[.05,.212,.15],[.22,.205,.14],[.41,.26,.16],[.49,.223,.126],[.535,.087,.09]],shirt,12)
lathe(0,y,0,[[.48,.08,.076],[.625,.078,.08]],skin)
lathe(0,y,0,[[.56,.05,.061,.051],[.62,.096,.106,.012],[.716,.113,.118],[.807,.11,.113],[.85,.04,.05]],skin,12)
lathe(0,y,0,[[.64,.097,.066,-.056],[.766,.121,.135,-.007],[.85,.115,.122],[.889,.07,.088],[.902,0,0]],hair,12)
for(let u of [-1,1]){wall(u*.043,y+.697,.111,.029,.012,hair);wall(u*.045,y+.722,.107,.048,.009,hair);wall(u*.108,y+.65,.008,.028,.055,skin)}
wall(0,y+.614,.118,.057,.008,'#70372a')
if(hero){
for(let u of [-1,1]){
lathe(.112*u,y+.69,0,[[.044,.009,.01],[.014,.023,.026],[-.039,.018,.018]],skin,7)
box(.155*u,y+.368,-.128,.053,.122,.088,'#493223')
box(.17*u,y+.116,-.156,.047,.13,.065,'#4e3427')
box(.091*u,y+.205,-.322,.008,.042,.014,'#bc9658')
}
lathe(0,y+.515,0,[[0,.108,.103],[.043,.096,.091]],'#133d3d')

lathe(0,y,-.19,[[.018,.12,.047],[.06,.177,.095],[.344,.17,.102],[.43,.138,.087],[.45,.09,.06],[.45,0,0]],'#503b2a',12)
box(0,y+.075,-.284,.28,.193,.054,'#745034','#3d291b','#996039')
wall(0,y+.209,-.316,.249,.008,'#251d17');wall(0,y+.31,-.295,.097,.045,'#bc8e4d')
for(let u of [-1,1])box(u*.149,y+.31,-.048,.05,.19,.29,'#513d2f')
}}
function car(x,z,m){
set(x,z);block(0,0,2.2,4.6);box(0,.32,0,2,.82,4.4,m,'#b6aa94');box(0,1.14,-.3,1.89,.77,2.75,'#284049','#27393b');box(0,1.9,-.3,1.93,.11,2.84,m);box(0,.51,2.24,1.06,.37,.1,'#183035');for(let u of [-1,1]){box(.73*u,.78,2.23,.41,.22,.08,'#ffedd4');for(let k of [-1,1])box(u,.03,k*1.44,.29,.61,.64,'#1a1d1e')}shadow(x,z,2.7,4)}
car(18.1,16,'#e8e6d6');car(-18.2,10,'#8d3430');car(17.7,-2,'#e5eeee');car(-18.2,29,'#dcd5c9')
set()
for(let u of [-1,1]){
for(let z of [-1.4,8.3,17.6,28.7]){
 let x=6.1*u;shadow(x,z,2.4,1.1,.65);box(x,0,z,3.15,.31,1,'#8b7257','#5f5347','#d4baa3');box(x,.28,z,3.3,.11,1.14,'#cbb296','#b09c88','#f5dfcd')
 wall(x,.3,z+.52,3.22,1.01,flowers);wall(x,.3,z-.52,3.22,.91,flowers)
 block(x,z,3.22,1.13)
}
for(let z of [-2,8,17,28]){let x=u*4.1;for(let side of [-1,1]){box(x+side*.165,3.22,z,.032,.53,.36,'#2f3430');box(x,3.46,z+side*.18,.36,.028,.025,'#2f3430')}
lathe(x,0,z,[[0,.23,.23],[.24,.18,.18],[.32,.14,.14],[.56,.14,.14],[.69,.085,.085]],'#273535')}
for(let z of [4,22]){let x=4.6*u;for(let j=0;j<5;j++){box(x+u*.34,.49+j*.119,z,.035,.086,2.68,'#ae7046','#a46a42','#dbac7c');box(x-.3+j*.146,.55,z,.129,.028,2.66,'#966544','#845637','#bd8259')}}
}
shadow(0,24,3.65,3.65,.78);block(0,24,4.6,4.6)
lathe(0,0,24,[[0,2.44,2.44],[.13,2.44,2.44],[.17,2.32,2.32],[.49,2.32,2.32],[.52,2.42,2.42],[.61,2.42,2.42],[.61,2.15,2.15],[.44,2.15,2.15]],'#ba9d7a',32)
if(!gl)lathe(0,0,24,[[.49,2.16,2.16],[.49,.01,.01]],'#3d9ba2',32)
lathe(0,0,24,[[.45,.66,.66],[.66,.54,.54],[.85,.23,.23],[1.46,.19,.19],[1.67,.66,.66],[1.8,.69,.69],[1.8,.03,.03]],'#887563',16)
set(0,20.95,PI);block(0,0,1.8,.24)
for(let u of [-.72,.72])box(u,0,0,.09,1.85,.09,'#463525')
box(0,.86,0,1.86,1,.10,'#244138');wall(0,1.27,.06,1.75,.53,plaq('TINGGI AIR',3.3));wall(0,.91,.06,1.75,.36,plaq('POS PANTAU',5,'#e8cc88','#152927'))
set()

const human=[0,1,2,3].map(k=>tile(warga,k*443,0,443,887,443,887))
for(let j=0;j<10;j++){let [x,,z]=sites[j];set();block(x,z,.45,.45);shadow(x,z,.85,.5,.86);flora.push([x,z,human[q[j][3]],.92,1.84])}
for(let u of [-1,1])for(let z of [-29,57]){set(u*19,z);box(0,0,0,38,1.9,.3,'#b7a88a')}
set()
let Xp=0,Zp=10,heading=0,look=.425,first=false,running=false,speed=0,phase=0,bearing=PI,aim=0,nearest=-1,mouse=null,stick=[0,0],dirty=true,last=0,distances=[],motion=0
let width,height,focal,mid,eye,camx,camz,sn,cs,ratio,renderer,scene,camera,floorMesh
function resizeScene(){ratio=min(devicePixelRatio,gl?1.65:1.1,(gl?2200:1350)/innerWidth);width=view.width=floor(innerWidth*ratio);height=view.height=floor(innerHeight*ratio);focal=max(height*.85,width*.63);dirty=true;if(gl)renderer.setSize(width,height,false)}
let sun,hemi,water,glints,fog,environment=state.weather||0,lightPool=[],night=false,rainOn=false,field=-1,prevDraw=0
const rainCanvas=$('rain'),rc=rainCanvas.getContext('2d'),weather=$('weather')
const forecasts=[
 ['Pagi cerah','07.30','#ffe1aa',2.05,1.86,0xffefdc,.009,'none'],
 ['Sore keemasan','17.20','#ffaf64',2.1,1.35,0xffbf86,.014,'sepia(.32) saturate(1.6) brightness(.92)'],
 ['Hujan deras','15.45','#d8e7ff',.32,1.95,0xaabdc3,.027,'grayscale(.72) brightness(.69)'],
 ['Malam','19.10','#bfd6ff',.30,.62,0x0b2037,.025,'brightness(.27) saturate(1.25) hue-rotate(15deg)']
]
function refreshLight(){
 let [title,time,col,power,fill,tint,density,filter]=forecasts[environment];night=environment===3;rainOn=environment===2
 weather.innerHTML='<svg viewBox="0 0 24 24"><path d="'+['M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0','M2 17h20M6 21h12M6 17a6 6 0 0 1 12 0M12 3v4M3 7l3 3m12 0 3-3','M6 14a4 4 0 1 1 0-8 7 7 0 0 1 13 3 3 3 0 0 1 0 6M8 16l-2 4m7-4-2 5m7-5-2 4','M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z'][environment]+'"/></svg><span>'+time+' &nbsp; '+title+'</span>'
 $('sky').style.filter=filter
 view.style.filter=gl?'none':['saturate(1.07) contrast(1.03)','sepia(.3) saturate(1.45) brightness(.95)','saturate(.64) brightness(.75)','brightness(.48) saturate(.8) hue-rotate(9deg)'][environment]
 if(gl){
 sun.color.set(col);sun.intensity=power;hemi.intensity=fill;sun.position.set(environment===1?31:-22,environment===1?20:42,34)
 scene.fog.color.setHex(tint);scene.fog.density=density
 floorMesh.material.roughness=rainOn?.23:.86;floorMesh.material.metalness=rainOn?.19:.01
 lightPool.forEach(a=>a.intensity=night?32:rainOn?9:0)
 }
 dirty=true
}
function weatherMenu(){panel(window.heading('Suasana kota')+'<p>Pilih waktu dan cuaca untuk menjelajah. Saat hujan, periksa papan tinggi air di dekat air mancur.</p>'+forecasts.map(([name,time],k)=>'<button class=option onclick="changeWeather('+k+')"><b>'+time+'</b><span>'+name+'</span>'+(k===environment?icon(18):'')+'</button>').join('')+'<button class=gold onclick="visitGauge()">Kunjungi pos pantau air '+icon(16)+'</button><p class=minor>'+(gl?'Three.js • WebGL 2 • Pencahayaan dinamis':'Mode kompatibilitas • Canvas 3D. WebGL 2 dibutuhkan untuk bayangan dinamis.')+'</p>')}
function changeWeather(k){if(environment!==k)state.surge=false;environment=state.weather=k;refreshLight();closePanel();toast(forecasts[k][0])}
Object.assign(window,{weatherMenu,changeWeather})
function installLighting(){
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 hemi=new T.HemisphereLight(0xeaf5ff,0xffdbbd,1.85);scene.add(hemi)
 sun=new T.DirectionalLight(0xffeacc,2.18);sun.castShadow=true
 let n=innerWidth<800?1024:2048
 sun.shadow.mapSize.set(n,n);Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:.2,far:135});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00018;sun.shadow.normalBias=.025
 sun.target.position.set(0,0,11);scene.add(sun,sun.target)
 for(let x of [-4.1,4.1])for(let z of [-2,17]){let lamp=new T.PointLight(0xffc576,0,11,1.75);lamp.position.set(x,3.09,z);scene.add(lamp);lightPool.push(lamp)}
 let plaza=new T.PointLight(0xffcb8b,0,17,1.4);plaza.position.set(0,4,-7);scene.add(plaza);lightPool.push(plaza)
 let geometry=new T.CircleGeometry(2.16,72,0,Math.PI*2)
 water=new T.Mesh(geometry,new T.MeshPhysicalMaterial({color:0x298993,metalness:.2,roughness:.16,clearcoat:.95,side:T.DoubleSide}))
 water.rotation.x=-PI/2;water.position.set(0,.49,24);scene.add(water)
 let pts=new T.BufferGeometry();pts.setAttribute('position',new T.BufferAttribute(new Float32Array(450*3),3))
 glints=new T.Points(pts,new T.PointsMaterial({color:0xb5eeff,size:.056,transparent:true,opacity:.72}));glints.frustumCulled=false;scene.add(glints)
}
function fountain(t){
 let arr=gl?glints.geometry.attributes.position:null
 let n=gl?450:75
 for(let k=0;k<n;k++){
 let theta=(k%10)*.62831853,dt=(k*.618+t*.87)%1,reach=1.57*dt+.12+.042*sin(k*4343),h=.65+dt*4.35-4.5*dt*dt+.06*sin(t*3+k)
 let x=sin(theta)*reach,z=24+cos(theta)*reach
 if(gl)arr.setXYZ(k,x,h,z)
 else if(hypot(camx,camz-24)<25){let [a,b,d]=camSpace([x,h,z]);if(d>.2){let [u,v]=proj([a,b,d]);rc.fillStyle='#bdedffaa';rc.fillRect(u,v,clamp(24/d,1,6),clamp(32/d,1,7))}}
 }
 if(gl){arr.needsUpdate=true;water.material.roughness=.14+.05*sin(t*3)}
}
function atmosphere(t){
 if(rainCanvas.width!==width||rainCanvas.height!==height){rainCanvas.width=width;rainCanvas.height=height}
 rc.clearRect(0,0,width,height)
 let inside=places.some(([x,z,a])=>{let A=a*PI/2,dx=camx-x,dz=camz-z,y=dx*sin(A)+dz*cos(A);return y<0&&y>-8&&abs(dx*cos(A)-dz*sin(A))<6})
 if(!inside&&rainOn){
 rc.strokeStyle='#ccedff77';rc.lineWidth=.85;rc.beginPath()
 for(let k=0;k<520;k++){let h=12+(k%19),y=((k*.19243+t*(.75+h*.048))%1)*height,x=(k*.618%1)*width-y*.08+35;rc.moveTo(x,y);rc.lineTo(x-1.9,y+h)}
 rc.stroke()}
 if(!inside&&night)for(let x of [-4.1,4.1])for(let z of [-2,8,17,28]){
 let [a,b,d]=camSpace([x,3.5,z]);if(d<1||d>32)continue
 let [u,v]=proj([a,b,d]),radius=clamp(focal*.94/d,14,150),grad=rc.createRadialGradient(u,v,0,u,v,radius)
 grad.addColorStop(0,'#fff4adf0');grad.addColorStop(.21,'#ffc36c83');grad.addColorStop(1,'#ff9f3400');rc.fillStyle=grad;rc.fillRect(u-radius,v-radius,radius*2,radius*2)}
 if(!inside||gl)fountain(t)
}
function flags(t){
 set()
 for(let x of [-5.8,5.8])for(let row=0;row<2;row++){
 let p=(k,v)=>[x+k*.15,5.91-v*.5+.014*k*sin(k*.58-t*3)-.013*k,-11+.022*k*sin(k*.89-t*3)]
 for(let k=0;k<10;k++)quad(row?'#fffaf1':'#d32327',p(k,row),p(k+1,row),p(k+1,row+1),p(k,row+1))
 }}

function gauge(){
 let h=[46,72,85,63][environment],level=state.surge&&rainOn?105:h
 panel(window.heading('Pos pantau air')+'<p>Simulasi lapangan · Bab IX</p><div class=box><small>Sensor jembatan</small><h1>'+level+' cm</h1><div style="height:10px;border-radius:8px;background:linear-gradient(to right,#63ca95 66.66%,#f4c244 66.66% 83.33%,#f67662 83.33%)"><div style="height:18px;width:4px;background:white;transform:translateY(-4px);margin-left:'+level/1.2+'%"></div></div><p>Peringatan 80 cm · Penutupan 100 cm</p></div><p>Truk pengangkut beras menunggu keputusan Anda. Jalan memutar menambah dua jam.</p>'+['Lanjutkan rute dan pantau berkala','Siapkan jalur cadangan dan cek setiap 15 menit','Tutup akses dan alihkan truk'].map((a,j)=>'<button class=option onclick="responsePlan('+j+','+level+')">'+a+'</button>').join('')+'<button class=ghost onclick="weatherMenu()">Ubah cuaca</button>')
}
function responsePlan(j,h){
 let v=h>=100?2:h>=80?1:0,ok=j===v;let msg=['Di bawah 80 cm, pantau tren agar tim siap jika air naik.','Air melewati batas peringatan. Persiapkan kendaraan dan jalur alternatif sebelum akses tertutup.','Batas penutupan terlampaui. Alihkan pengiriman dan sampaikan perkiraan tiba kepada warung.'][v]
 if(ok){state.observed=(state.observed||0)|(1<<v);if(v===1)state.surge=true;save()}tone(ok?670:185)
 panel(window.heading(ok?'Keputusan tepat':'Periksa ambang lagi')+'<p>'+msg+'</p><p class=minor>Skenario tuntas '+[1,2,4].filter(k=>state.observed&k).length+' / 3</p><button class=gold onclick="'+(!ok||v===1?'gauge()':'closePanel()')+'">'+(!ok?'Ulangi':v===1?'15 menit kemudian · Cek sensor':'Kembali ke kota')+'</button>')
}
function visitGauge(){closePanel();Xp=0;Zp=17.8;heading=PI;bearing=0;look=.42;dirty=true;remember()}
Object.assign(window,{visitGauge,gauge,responsePlan})

function material(m){if(!materials.has(m)){let options={side:T.DoubleSide}
if(typeof m=='string')options.color=m;else{let t=new T.CanvasTexture(m);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;options.map=t;options.alphaTest=.4}
if(m===floorMap||tiles.includes(m)){options.bumpMap=options.map;options.bumpScale=m===floorMap?.026:.012}
materials.set(m,leaves.includes(m)||human.includes(m)||m===flowers?new T.MeshLambertMaterial(options):new T.MeshStandardMaterial({...options,roughness:.84}))}
return materials.get(m)}
function mesh(arr){
let sets=new Map(),root=new T.Group()
for(let [m,...v] of arr){let plain=typeof m==='string',key=plain?'colors':m,col=plain?new T.Color(m):null;if(!sets.has(key))sets.set(key,[]);let a=sets.get(key);for(let k of [0,1,2,0,2,3]){if(plain)a.push(...v[k],col.r,col.g,col.b);else a.push(...v[k],+(k===1||k===2),+(k<2))}}
for(let [m,p] of sets){let geo=new T.BufferGeometry(),data=new T.InterleavedBuffer(new Float32Array(p),m==="colors"?6:5)
geo.setAttribute('position',new T.InterleavedBufferAttribute(data,3,0));if(m==='colors')geo.setAttribute('color',new T.InterleavedBufferAttribute(data,3,3));else geo.setAttribute('uv',new T.InterleavedBufferAttribute(data,2,3));geo.computeVertexNormals();let obj=new T.Mesh(geo,m==='colors'?solid:material(m));obj.castShadow=true;obj.receiveShadow=true;root.add(obj)}
return root}
const solid=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true});let transient
if(gl){
renderer=new T.WebGLRenderer({canvas:view,context:gl,alpha:true,antialias:true});scene=new T.Scene;scene.fog=new T.FogExp2(0xffeedb,.009);camera=new T.PerspectiveCamera()
installLighting();scene.add(mesh(fixed));floorMesh=new T.Mesh(new T.PlaneGeometry(128,128),material(floorMap));floorMesh.rotation.x=-PI/2;floorMesh.receiveShadow=true;scene.add(floorMesh)
for(let [x,z,m,b,h] of flora){let t=new T.Mesh(new T.PlaneGeometry(b,h),material(m));t.position.set(x,h/2,z);t.castShadow=true;t.receiveShadow=true;scene.add(t);objects.push(t)}
}
function webgl(){
camera.position.set(camx,eye,camz);camera.rotation.y=-heading
camera.projectionMatrix.makePerspective(-width*.05/focal,width*.05/focal,mid*.1/focal,(mid-height)*.1/focal,.1,125)
for(let t of objects)t.rotation.y=-heading
if(transient){scene.remove(transient);transient.children.forEach(o=>o.geometry.dispose())}
transient=mesh(moving);scene.add(transient);renderer.render(scene,camera)
}
const camSpace=([x,y,z])=>[(x-camx)*cs+(z-camz)*sn,eye-y,(x-camx)*sn-(z-camz)*cs]
const proj=([x,y,d])=>[width/2+x*focal/d,mid+y*focal/d]
let pixels,buffer,out,terrain
if(!gl){
terrain=sheet(2048)
let tg=terrain.getContext('2d',{willReadFrequently:true});tg.drawImage(floorMap,0,0,2048,2048)
pixels=new Uint32Array(tg.getImageData(0,0,2048,2048).data.buffer)
}
function soft(){
let c=ctx2
if(!buffer||buffer.width!==width||buffer.height!==height){buffer=c.createImageData(width,height);out=new Uint32Array(buffer.data.buffer)}
out.fill(0)
for(let y=Math.floor(mid+eye*focal/82);y<height;y++){
let d=eye*focal/(y-mid+0.5),u=cs*d*16/focal,v=sn*d*16/focal,
sx=(camx+64+d*sn)*16-width*u*.5,sz=(camz+64-d*cs)*16-width*v*.5,j=y*width
for(let x=0;x<width;x++,sx+=u,sz+=v){
if(sx>=0&&sx<2048&&sz>=0&&sz<2048)out[j+x]=pixels[(sx|0)+((sz|0)<<11)]
}}
c.putImageData(buffer,0,0)
c.resetTransform();let list=[]
function push(f){let m=f[0],p=[camSpace(f[1]),camSpace(f[2]),camSpace(f[3]),camSpace(f[4])]
if(p.every(v=>v[2]<.12)||p.every(v=>v[0]*focal<-width*.51*v[2])||p.every(v=>v[0]*focal>width*.51*v[2]))return
let d=p.reduce((a,v)=>a+v[2],0)*.25
if(p.some(v=>v[2]<.12)){
let out=[];for(let k=0;k<p.length;k++){let u=p[k],v=p[(k+1)%p.length];if(u[2]>=.12)out.push(u);if((u[2]>=.12)!=(v[2]>=.12))out.push(u.map((a,j)=>a+(v[j]-a)*(.12-u[2])/(v[2]-u[2])))}
p=out;if(typeof m!=='string')m='#95846f'
}
if(p.length<3)return
let a=p.map(proj)
if(a.every(p=>p[1]<0)||a.every(p=>p[1]>height))return
list.push([d,m,a,p])}
fixed.forEach(push);moving.forEach(push)
for(let [x,z,m,b,h] of flora){let u=b/2*cs,v=b/2*sn;push([m,[x-u,h,z-v],[x+u,h,z+v],[x+u,0,z+v],[x-u,0,z-v]])}
list.sort((a,b)=>b[0]-a[0])
for(let [d,m,a,p] of list){
let [r,t,u,v]=a
if(typeof m!=='string'&&v&&abs(r[0]-v[0])<.01&&abs(t[0]-u[0])<.01){
if(abs(t[0]-r[0])<.25)continue
if(abs(r[1]-t[1])<.5){c.drawImage(m,r[0],r[1],t[0]-r[0],v[1]-r[1]);continue}
let n=clamp(Math.ceil(abs(t[0]-r[0])/7),1,80)
for(let k=0;k<n;k++){let a=k/n,b=(k+1)/n,x=r[0]+(t[0]-r[0])*a,top=r[1]+(t[1]-r[1])*a,h=v[1]+(u[1]-v[1])*a-top
if(x<-width/n||x>width+width/n)continue
let uv=f=>f*p[0][2]/(p[1][2]*(1-f)+f*p[0][2])
c.drawImage(m,uv(a)*m.width,0,(uv(b)-uv(a))*m.width,m.height,x,top,(t[0]-r[0])/n+Math.sign(t[0]-r[0]),h)}
continue}
c.beginPath();c.moveTo(...r);for(let k=1;k<a.length;k++)c.lineTo(...a[k]);c.closePath()
if(typeof m==='string'){c.fillStyle=m;c.fill();c.strokeStyle=m;c.lineWidth=.6;c.stroke()}
else{c.save();c.clip();let left=min(...a.map(v=>v[0])),top=min(...a.map(v=>v[1]));c.drawImage(m,left,top,max(...a.map(v=>v[0]))-left,max(...a.map(v=>v[1]))-top);c.restore()}
}}
function resetPosition(){delete state.seek;state.surge=false;state.observed=0;Xp=0;Zp=10;heading=0;bearing=PI;look=.425;dirty=true}
function valid(x,z,r=.29){return abs(x)<34&&z>-25&&z<55&&!blocks.some(([l,b,u,v])=>x>l-r&&x<u+r&&z>b-r&&z<v+r)}
if(state.place&&valid(...state.place.slice(0,2))){[Xp,Zp,heading]=state.place;bearing=PI-heading}
function remember(){state.place=[Xp,Zp,heading];save()}
const mini=$('mini'),tracker=$('tracker'),pin=$('pin3'),act=$('interact'),walk=$('walk')
function radar(canvas,big=false){
let c=canvas.getContext('2d'),b=canvas.width,k=b/(big?94:112),ox=b/2,oz=b/2-15*k
c.resetTransform();c.fillStyle='#183635';c.fillRect(0,0,b,b)
c.drawImage(floorMap,ox-64*k,oz-64*k,k*128,k*128)
c.fillStyle='#08212270';c.fillRect(0,0,b,b)
for(let [j,[x,z,a]] of places.entries()){
let u=ox+x*k,v=oz+z*k;c.save();c.translate(u,v);c.rotate(-a*PI/2);c.fillStyle='#71462f';c.fillRect(-6*k,-8*k,12*k,8*k);c.restore()
c.fillStyle=s[j]===3?'#5bd4a5':j===i?'#ffcc58':'#fff3d7';c.beginPath();c.arc(u,v,big?21:j===i?15:9,0,2*PI);c.fill()
if(big){c.font='bold 22px Arial';c.textAlign='center';c.fillStyle='#142c2a';c.fillText(j+1,u,v+7);c.font='bold 15px Arial';c.strokeStyle='#142c2a';c.lineWidth=5;c.strokeText(q[j][4],u,v+39);c.fillStyle='white';c.fillText(q[j][4],u,v+39)}
}
c.translate(ox+Xp*k,oz+Zp*k);c.rotate(heading);c.fillStyle='#60d6ff';c.strokeStyle='#0c384f';c.lineWidth=4;c.beginPath();c.moveTo(0,-22);c.lineTo(14,14);c.lineTo(0,9);c.lineTo(-14,14);c.closePath();c.stroke();c.fill()}
function city(){panel(window.heading('Peta kota')+'<p>Pilih lokasi untuk langsung berpindah ke pintu masuk. Nomor menunjukkan bab.</p><canvas id=bigmap width=760 height=760></canvas><button class=gold onclick="closePanel()">Lanjut menjelajah '+icon(16)+'</button>');let e=$('bigmap');radar(e,true);e.onclick=ev=>{let r=e.getBoundingClientRect(),x=((ev.clientX-r.left)/r.width-.5)*94,z=((ev.clientY-r.top)/r.height-.5)*94+15;let j=places.findIndex(([a,b])=>hypot(a-x,b-z)<6.5);if(j>=0)go(j)}}
function hud(){
let a=q[i],n=count(),seeking=state.seek===i&&!s[i];dirty=true
$('book').innerHTML=icon(10)+'<span class=skip>Jurnal Misi</span><b>'+n+'/10</b>'
tracker.innerHTML=n===10?'<small>10 / 10 misi tuntas</small><button onclick="journal()">Tinjau hasil</button>':'<small>Bab '+roman[i]+' &nbsp; / &nbsp; Misi aktif</small><h2>'+a[5]+'</h2><p>'+(seeking?'Masuk dan periksa bukti di meja arsip.':a[8])+'</p><button onclick="'+(seeking?'route(i)':'go(i)')+'">Pindah ke '+(seeking?'meja arsip':a[4])+' '+icon(16)+'</button>'
pin.innerHTML='<span>'+(state.seek===i&&!s[i]?'Meja arsip':a[4])+' &nbsp; <b></b></span><i>'+icon(i)+'</i>';radar(mini)}
function halt(){keys={};stick=[0,0];mouse=null;speed=0;walk.firstChild.style.transform='';remember()}
function go(j){closePanel();i=j;let [x,z,a]=places[j];heading=-a*PI/2;Xp=x+sin(-heading)*4.4;Zp=z+cos(heading)*4.4;bearing=PI-heading;look=.43;hud();remember();tone(450);toast(q[j][4]+' · Bab '+roman[j])}
function route(j){if(state.seek===j&&!s[j]){let [x,z,a]=places[j];heading=-a*PI/2;Xp=x+sin(heading)*2.6;Zp=z-cos(heading)*2.6;bearing=PI-heading;look=.43;dirty=true;remember()}else if(nearest===j)talk();else go(j)}
let desk=-1
function seek(){state.seek=i;closePanel();toast("Masuk dan dekati meja arsip")}
window.seek=seek
function talk(){if(field===1){gauge();return}if(desk>=0){i=desk;delete state.seek;hud();if(s[i]===0)inspect();else mission();return}if(state.seek===i&&!s[i]&&nearest===i){route(i);return}if(nearest<0){toast('Dekati tokoh di pintu masuk');return}i=nearest;hud();tone(610);mission()}
act.onclick=talk
function help(){panel(window.heading('Jelajahi kota 3D')+'<p>Anda analis risiko KKMP Sadar Sejahtera. Temui tokoh di pintu masuk, masuk ke gedung untuk memeriksa arsip, dan ambil dua keputusan untuk tiap bab.</p><div class=box>WASD atau tombol panah untuk berjalan. Seret layar untuk melihat sekitar. Q dan R memutar kamera. Shift untuk berlari. V mengganti sudut pandang. C mengubah cuaca dan membuka simulasi sensor air.</div><p>Dekati tokoh lalu tekan E. Gunakan M untuk peta dan J untuk jurnal. Esc untuk kembali. Di layar sentuh, gunakan kontrol kiri dan seret sisi kanan.</p><p>Pilih penanda emas untuk berpindah cepat. Anda bebas mengunjungi semua lokasi. Progres tersimpan di browser jika penyimpanan lokal tersedia.</p><p class=minor>Adaptasi simulasi dari Manajemen Risiko Sektor Publik karya Dr. Resi Ariyasa Qadri. Rujukan halaman mengikuti buku cetak. Dialog dan lokasi direka untuk pembelajaran.</p><button class=gold onclick="closePanel()">Lanjut bermain '+icon(16)+'</button>')}
function switchCam(){first=!first;dirty=true;toast(first?'Kamera orang pertama':'Kamera orang ketiga')}
function sprint(){running=!running;$('run').style.color=running?'#ffcf64':'white';toast(running?'Mode lari':'Mode jalan')}
Object.assign(window,{go,hud,halt,help,city,switchCam,sprint,resetPosition,route})
$('cam').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 7h4l2-3h6l2 3h4v13H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0"/></svg>'
window.onkeydown=e=>{let k=e.key.toLowerCase();if(k==='escape'){closePanel();return}if(l.innerHTML||e.ctrlKey||e.metaKey||e.altKey)return
if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault()
if(!e.repeat)({c:weatherMenu,e:talk,j:journal,m:city,v:switchCam,h:help,' ':talk})[k]?.()
keys[k]=1}
window.onkeyup=e=>{delete keys[e.key.toLowerCase()];remember()}
window.onblur=halt;window.onpagehide=remember;window.onresize=resizeScene
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);mouse=[e.clientX,e.clientY,e.pointerId]}
view.onpointermove=e=>{if(mouse&&mouse[2]===e.pointerId){heading-=(e.clientX-mouse[0])*.005;look=clamp(look+(e.clientY-mouse[1])/innerHeight,.19,.78);mouse=[e.clientX,e.clientY,e.pointerId];dirty=true}}
view.onpointerup=view.onpointercancel=()=>{mouse=null;remember()}
walk.onpointerdown=e=>{walk.setPointerCapture(e.pointerId);walk.onpointermove(e)}
walk.onpointermove=e=>{if(!walk.hasPointerCapture(e.pointerId))return;let r=walk.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,m=max(36,hypot(x,y));stick=[x/m,-y/m];walk.firstChild.style.transform='translate('+36*stick[0]+'px,'+-36*stick[1]+'px)'}
walk.onpointercancel=walk.onpointerup=()=>{stick=[0,0];walk.firstChild.style.transform='';remember()}
function markers(){
distances=sites.map(([x,,z])=>hypot(x-Xp,z-Zp));nearest=distances.findIndex(d=>d<4.85)
let desks=places.map(([x,z,a])=>[x-4.4*sin(a*PI/2),1.65,z-4.4*cos(a*PI/2)])
desk=desks.findIndex(([x,,z])=>hypot(x-Xp,z-Zp)<3.55)
let seeking=state.seek===i&&!s[i],destination=seeking?desks[i]:[sites[i][0],2.22,sites[i][2]]
let [u,v,d]=camSpace(destination),[x,y]=proj([u,v,d])
pin.style.display=count()===10||(seeking?desk===i:nearest===i)?'none':'grid'
pin.style.left=clamp(d<.25?(u>0?innerWidth:0):x/ratio,92,innerWidth-92)+'px';pin.style.top=clamp(d<.25?innerHeight*.59:y/ratio,innerHeight<550?138:185,innerHeight*.74)+'px'
pin.querySelector('b').textContent=(d<=0?'↶ ':'')+Math.ceil(hypot(destination[0]-Xp,destination[2]-Zp))+' m'
act.style.display=nearest<0&&desk<0?'none':'flex';$('guide').style.display=nearest<0&&desk<0?'block':'none'
if(nearest>=0)act.textContent='E  ·  '+(s[nearest]===3?'Tinjau Bab '+roman[nearest]:'Temui '+actors[q[nearest][3]].split(' ·')[0])
if(seeking&&nearest===i){act.textContent="E  ·  Ke meja arsip"}
if(desk>=0)act.textContent='E  ·  '+(s[desk]===3?'Tinjau arsip':'Periksa bukti')+' Bab '+roman[desk]
field=hypot(Xp,Zp-20.95)<3.8?1:-1
if(field===1){act.style.display='flex';$('guide').style.display='none';act.textContent='E  ·  Baca sensor air'}
radar(mini)}
function frame(t){
requestAnimationFrame(frame)
let dt=min(.09,(t-last)/1000);last=t
if(l.innerHTML)return
let turn=(keys.r||0)-(keys.q||0),fwd=(keys.w||keys.arrowup||0)-(keys.s||keys.arrowdown||0)+stick[1],str=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0)+stick[0]
let len=hypot(fwd,str)
let idle=!dirty&&!len&&!turn&&speed===0
if(idle&&t-prevDraw<(gl?60:180))return
if(idle&&!gl){atmosphere(t/1000);prevDraw=t;return}
prevDraw=t
dirty=false;heading+=turn*dt*1.9;cs=cos(heading);sn=sin(heading)
speed=(running||keys.shift?7:3.7)*min(1,len)
if(len){let dx=(sn*fwd+cs*str)/len,dz=(-cs*fwd+sn*str)/len
bearing=Math.atan2(dx,dz);let n=Math.ceil(speed*dt/.13);for(let k=0;k<n;k++){let x=Xp+dx*speed*dt/n,z=Zp+dz*speed*dt/n;if(valid(x,Zp))Xp=x;if(valid(Xp,z))Zp=z}
phase+=dt*(speed>4?13:8.2)}
let boom=first?0:4.15
for(let a=.15;a<=boom;a+=.1)if(!valid(Xp-sn*a,Zp+cs*a,.12)){boom=max(0,a-.24);break}
let visible=boom>1.1
camx=Xp-sn*boom;camz=Zp+cs*boom;eye=visible?1.46+boom*.185:1.63+(speed?.028*sin(phase*2):0);mid=look*height
let sw=focal*3.25;let sh=sw/3;$('sky').style.backgroundSize=sw/ratio+'px '+sh/ratio+'px';$('sky').style.backgroundPosition=(width*.5-sw*(.20+heading/(2*PI)))/ratio+'px '+(mid-sh*.84)/ratio+'px'
moving.length=0;group=moving
if(visible){person(Xp,Zp,bearing,speed?sin(phase)*(speed>4?.91:.64):0,'#235453',true)
set(Xp,Zp);for(let a=0;a<12;a++){let v=a*PI/6,b=v+PI/6;quad('#453f35',[0,.018,0],[.48*sin(v),.018,.27*cos(v)],[.48*sin(b),.018,.27*cos(b)],[0,.018,0])}}
flags(t/1000);atmosphere(t/1000);if(gl)webgl();else soft()
markers()}
refreshLight();resizeScene();hud();frame(performance.now());$('loading').remove()
