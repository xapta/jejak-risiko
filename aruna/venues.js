// Dimensions in metres. One scene description for WebGL and the lightweight renderer.
export function venue(i){
const groves=[],seats=[],parts=[],tiles=[],walls=[],signs=[-1,1],wood='#884927',cream='#fff0c9',brass='#dbab57',iron='#273447',sea='#369da5',red='#b7422f',teal='#246571',neon='#45e4fa'
const ground=['#abb6b6','#ba8b73','#8fa858','#d6bd96','#bcae99','#bbac96','#c88e5f','#99bc5a','#75a34b','#bac6c8'][i]
const lane=['#ddd8c5','#d5b58f','#d9b477','#cc9568','#e7d9c2','#8a9398','#edc486','#e2bd80','#e2c496','#ebdfc9'][i]
const sky=[['#549ccf','#ffdfaa'],['#418ed6','#fceec9'],['#5ca9be','#fbeba6'],['#51a7df','#ffedc3'],['#419cdb','#ffeabb'],['#2989bc','#cbf7f7'],['#5dadd7','#fff1cd'],['#459cd9','#fff4ce'],['#72bfe4','#ffebb5'],['#489ed1','#ffebc2']][i]
const box=(x,y,z,w,h,d,c,shape='box')=>parts.push({x,y,z,w,h,d,c,shape})
const oval=(...a)=>box(...a,'oval'),post=(x,z,h,w,c)=>box(x,h/2,z,w,h,w,c,'round')
const tile=(x,z,w,d,c)=>tiles.push({x,z,w,d,c})
const solid=(x,z,w,d)=>walls.push({x,z,w,d})
const tree=(x,z,h,pink=false)=>{
groves.push({x,z,h,pink});post(x,z,h*.75,.39,wood)
for(let j=0;j<6;j++){oval(x+Math.sin(j*2.4)*h*.22,h*(.68+j*.055),z+Math.cos(j*2.4)*h*.22,h*.65,h*.53,h*.6,(pink?['#d56586','#f595ad','#ffbdc7']:['#38654c','#548446','#87a74c'])[j%3]);parts[parts.length-1].foliage=true}}
function roof(x,y,z,w,d,c,layers=5){
for(let n=0;n<layers;n++)box(x,y+n*.33,z,w*(1-.65*n/layers),.38,d*(1-.81*n/layers),n===0?wood:c)}
function terrace(x,z,w,d,h,c){
solid(x,z,w,d);box(x,h/2,z,w,h,d,c)
for(let s of signs)for(let n=-1;n<=1;n++)for(let y=1.9;y<h;y+=3.1){
box(x+n*w*.31,y,z+s*(d/2+.05),w*.24,1.85,.12,teal)
box(x+n*w*.31,y,z+s*(d/2+.15),.1,1.85,.12,cream)}
roof(x,h,z,w+1,d+1,red)}
function stall(x,z,n){
solid(x,z,6,3.6)
let color=[red,teal,'#e6a53b','#51874a'][n%4]
for(let a of signs)for(let b of signs)post(x+a*2.8,z+b*1.6,3.1,.13,wood)
for(let j=-4;j<=4;j++){
box(x+j*.76,3.18,z,.77,.24,4.7,j%2?cream:color)
for(let b of signs)box(x+j*.76,2.94,z+b*2.3,.77,.45,.12,j%2?cream:color)}
box(x,.56,z,6,1.12,3.2,wood)
for(let a=-2;a<=2;a++){
box(x+a*1.13,1.2,z,1.05,.23,3,brass)
for(let k=-2;k<=2;k++)oval(x+a*1.13,1.44,z+k*.55,.8,.54,.58,['#fdc335','#9fb848','#e55130','#72953c','#fb9232'][(a+2+n)%5])}}
function pavilion(x,z,size){
for(let a of signs)for(let b of signs){
let X=x+a*size*.39,Z=z+b*size*.39
solid(X,Z,.62,.62);post(X,Z,5.5,.57,wood);box(X,4.9,Z,.85,.34,.85,brass)
oval(X-a,4.1,Z,1,1.35,1,'#ffb144')}
roof(x,5.5,z,size,size,red,6);roof(x,7.45,z,size*.5,size*.48,'#903d2b',7)
tile(x,z,size*.8,size*.8,'#dfba89')
box(x,.65,z,size*.56,1.3,1.65,wood);solid(x,z,size*.56,1.65)
for(let s of signs)for(let j=-2;j<=2;j++){
let X=x+j*size*.11;box(X,.39,z+s*1.6,.78,.78,.78,teal);box(X,1,z+s*1.96,.78,.79,.11,teal)}}
function concourse(x,z){
solid(x,z,18,12)
box(x,4,z,17.8,8,10,'#206681')
for(let side of signs){
for(let j=-4;j<=4;j++){
let X=x+j*2
box(X,4,z+side*5.05,.1,8,.16,cream)
box(X,6.4,z+side*5.14,1.89,1.73,.07,'#58a6bd')}
box(x,3.7,z+side*5.21,18,.34,.34,'#ec992e')
box(x,3.2,z+side*5.97,18,.16,2.3,teal)
for(let k of signs){
box(x+k*1.12,1.5,z+side*5.2,2.18,3,.12,iron)
post(x+k*7,z+side*6,3.2,.23,cream)}}
for(let j=-5;j<=5;j++){
box(x+j*1.8,8.6+.63*Math.cos(j*.76),z,1.85,.65,13.4,cream)
box(x+j*1.8,8.23+.63*Math.cos(j*.76),z,1.85,.22,13.4,teal)}
}
function garden(x,z,n){
tile(x,z,15,13,sea)
for(let a of signs){
for(let j=-5;j<=5;j++){
let h=1.25-j*j*.032
box(x+j,h,z+a*1.3,1.05,.19,.19,red)
box(x+j,h/2,z+a*1.3,.14,h,.14,red)
if(a===1)box(x+j,h-.84,z,1.05,.19,2.65,wood)}}
solid(x,z,15,13)
tree(x-6,z+6,6,true);tree(x+6,z-6,7,n%2)
for(let j=-4;j<=4;j++)oval(x+j*1.2,.32,z+6,.98,.62,1,j%2?'#e7a1c7':'#fdf2a8')}
function dock(x,z,n){
solid(x,z,11,8)
for(let j=0;j<=n%3;j++){
let c=[teal,red,'#e89c27','#4667a7'][(n+j)%4]
box(x,1.5+j*3,z,10.9,2.98,7.4,c)
for(let k=-6;k<=6;k++)for(let s of signs)box(x+k*.8,1.5+j*3,z+s*3.75,.12,2.9,.19,c)}
if(n%4===1){
for(let s of signs)post(x+s*5,z,14,.85,'#f3b536')
box(x,14,z,14,1.3,2,'#ef9d21');box(x,12,z,3,3,2,teal)}}
// Paving, lighting and skyline are specific to the venue.
if(i!==3)for(let a=-48;a<=48;a+=24){
tile(a,0,i===7?2.4:i===2?5:7,130,lane);tile(0,a,130,i===7?3:i===6?9:6,lane)}
for(let s of signs){
if(i===5)tile(s*117,0,116,208,'#248caa')
for(let j=-7;j<=7;j++){
let a=j*9
if([1,2,8,9,6].includes(i)){tree(a,s*65,7+Math.cos(j)*2,i===8);tree(s*65,a,8+Math.sin(j)*2,i===8)}
if(i===2||i===8)oval(a,-3,s*82,31,22+Math.sin(a)*11,29,'#4b8064')
if(i===4||i===9){tree(a,s*65,6+j%3);box(a,6,s*73,8,19+11*Math.cos(j*42),7,j%2?'#769aaa':'#b5cbd1')}
}}
// The front faces +Z. Keep the service yard clear for the chapter encounter.
const kkmp={x:12,z:-14,w:17.6,d:10,h:4.2,front:-9,meetX:14.1,meetZ:-6.35}
if(i===3)Object.assign(kkmp,{z:-54,front:-49,meetZ:-46.35})
function cooperative(){
const {x,z,w,d,h,front}=kkmp
solid(x,z,w,d)
tile(x,front+3.1,18.6,6.2,'#c2b7a3')
box(x,h/2,z,w,h,d,'#dce3dd','cooperative')
for(let n=0;n<3;n++)box(x-1.23,.055+n*.105,front+.59-n*.16,15.14,.108,1.25-n*.28,n===2?'#75848c':'#35414b')
for(let j=0;j<=6;j++)box(x-8.72+j*2.08,1.55,front+.073,.14,2.56,.16,'#eff1e7')
for(let a of [-8.73,3.75,6.28,8.73])box(x+a,2.08,front+.08,.14,4.16,.19,'#ebeee8')
box(x-2.5,2.9,front+.57,12.8,.145,1.23,'#473741')
box(x-2.5,2.83,front+1.18,12.86,.11,.09,'#ecede6')
for(let j=0;j<5;j++)box(x-7.6+j*2.5,2.77,front+.89,1.26,.055,.108,'#fff3b0')
for(let s of signs){
box(x,4.17,z+s*5.54,18.82,.25,.16,'#342c3a')
box(x+s*8.81,3.52,z,.08,.53,9.9,'#293641')
for(let n=-2;n<=2;n++)box(x+s*8.86,2,z+n*2,.13,4,.14,'#f2f3ed')
box(x+s*8.36,.45,front+1.58,.72,.9,.72,'#646e76')
oval(x+s*8.36,1.3,front+1.58,1.06,1.24,1.06,'#41824d')}
box(x,5.6,z,18.85,.14,.18,'#59424b')
}
const zoo=[]
let n=0
for(let a=-3;a<=2;a++)for(let b=-3;b<=2;b++){
let x=a*24+12,z=b*24+12,inner=Math.abs(x)===12&&Math.abs(z)===12
n++
if(a===0&&b===-1){cooperative();continue}
switch(i){
case 0:
if(z===-12&&x!==60&&x!==-60)concourse(x,z)
if(z===12&&Math.abs(x)===36){
if(x<0){x=-12;z=-30}
solid(x,z,6,6);post(x,z,15,3.6,cream)
for(let j=0;j<4;j++)box(x,13+j*.5,z,4+j,.55,4+j,cream)
box(x,16,z,7.2,2.7,7.2,teal)
for(let s of signs)for(let j=-3;j<=3;j+=2){
box(x+j,16,z+s*3.62,.13,2.7,.16,iron)
box(x+s*3.62,16,z+j,.16,2.7,.13,iron)}
box(x,17.6,z,8,.55,8,cream);post(x,z,21,.17,iron);oval(x,21,z,.4,.4,.4,red)}
if(z===12&&Math.abs(x)===12){tree(x+3,z+2,7);tree(x-3,z,6)}
break
case 1:
if(!inner&&n%3)terrace(x,z,16,9,6.4,cream)
else{tree(x+5,z,6);tree(x-5,z,7);tile(x,z,16,12,'#498486')
for(let s of signs){post(x+s*6,z,3.8,.16,iron);box(x+s*6,3.42,z,.18,1.36,2.4,cream)}}
break
case 2:{
const k=[0,8,4,2,5,7, 3,0,11,2,4,6, 10,7,1,5,12,8, 6,8,0,3,14,1, 9,10,6,13,15,11, 2,5,12,7,4,3][n-1]
zoo.push({x,z,k,name:species[k],model:animal(k),fly:[9,10,14].includes(k)})
tile(x,z,15,14,k===5?'#cbe8ec':k>=11?'#cda867':k===4?'#84b575':'#b5ad62')
for(let s of signs){box(x,.83,z+s*7,15,.18,.18,wood);box(x+s*7.5,.83,z,.18,.18,14,wood)
for(let j=-2;j<=2;j++)post(x+j*3.7,z+s*7,1.16,.17,wood)}
solid(x,z,15,14)
if(k===5||k===7){tile(x,z-3,13,6,sea);oval(x-4,.28,z-3,4,.9,3,k===5?'#fffafa':'#93846c')}
else tree(x+5,z-4,6)
for(let j=0;j<3;j++)oval(x-5+j*.81,.3,z-4+j,.98,1+j*.45,1.3,k>=11?'#776355':'#457747')
break}
case 3:
if(Math.abs(x)===60||Math.abs(z)===60){
if(z===-60&&x===12)break
if(n%3===0){tree(x,z,8);tree(x-4,z+3,6)}
else terrace(x,z,13,9,5+n%4,'#f8dca9')}
break
case 4:
if(z===-12||Math.abs(z)===60){
if(n%3){terrace(x,z,15,9,5.6,cream);box(x,3.4,z+5,15,.42,2.5,teal)}
else{tree(x-3,z,7);tree(x+3,z,6)}}
break
case 5:if(x===60)break;if(n%5)dock(x===36&&z===36?32:x,z,n);else terrace(x,z,15,11,5,red);break
case 6:for(let s of signs)stall(x,z+s*4,n+(s+1)/2);break
case 7:
if(a!==-1){
const h=2+3*Math.abs(Math.sin(n*3.7))
oval(x,-.8,z,16,h*2,15,n%2?'#76aa42':'#85b642')
solid(x,z,15,14)
tree(x+5,z+4,6+n%4);tree(x-5,z-3,7+n%3)
for(let j=0;j<10;j++)oval(x+Math.sin(j*7)*6,.23,z+7.4+Math.sin(j)*.5,.46,.48,.47,j%3?'#ffc746':'#fff4cc')
}
break
case 8:if(inner||n%3===0)garden(x,z,n)
else{tree(x-3,z,8,true);tree(x+3,z+3,6);tile(x,z,9,8,'#9bc860')}
break
case 9:
if(z===-12&&Math.abs(x)>20){
terrace(x,z,14,9,6,cream)
box(x,3.6,z+5,15,.45,2.8,teal)
}else if(z===60){tree(x,z,7);tree(x-4,z+1,5)}
break
}}
if(i===1){for(let s of signs){post(s*5,-7,8,.16,iron);box(s*5+1.33,7.6,-7,2.7,.76,.07,red);box(s*5+1.33,6.84,-7,2.7,.76,.07,'#ffffff')}
terrace(0,-62,36,5,9,cream)}
const flights=i===0?airTraffic():[]
if(i===0){
for(let s of signs){
tile(0,s*68,208,17,'#404959')
tile(0,s*38,190,9,'#64717b')
tile(0,s*38,190,.16,'#ffc746')
for(let e of signs){
tile(0,s*68+e*7.6,204,.22,cream)
for(let j=-12;j<=12;j++)box(j*7,.13,s*68+e*7.91,.46,.26,.46,'#fff3b0')}
for(let j=-12;j<=12;j++)tile(j*8,s*68,4,.24,cream)
for(let k of signs)for(let j=-4;j<=4;j++)tile(k*51,s*68+j*1.45,7,.75,cream)
for(let j=-3;j<=3;j++){let x=j*17
tile(x,s*51,12,11,'#536877')
for(let k of signs)tile(x+2*k,s*51,.75,6,cream)
tile(x,s*51,4,.75,cream)}
for(let j=-5;j<=5;j++)oval(j*21,-3,s*112,42,28+Math.sin(j*2.31)*17,32,'#65938d')}
for(let j of [-36,-12,12,36])for(let s of signs){
box(j,1,s*29,.26,2,.26,iron)
box(j,2,s*29,3,.35,.36,'#fff3b0')}
}
if(i===5){for(let s of signs)post(s*6,-10,11,.8,'#efad25');box(0,11,-10,17,1.2,1,'#efad25')}
if(i===7){
// A stone causeway leads from the upstream bridge to a split cascade.
const cx=-13.5
for(let j=0;j<11;j++){
let z=-26.35-j*1.12
box(cx,.055,z,3.24,.12,1.11,j%2?'#989582':'#b8ad91')
if(j%3===0)for(let a of signs){
post(cx+a*1.55,z,.72,.14,wood)
oval(cx+a*1.55,.8,z,.29,.33,.29,'#fff3b0')}}
for(let a of signs){
solid(cx+a*7.8,-49,9,22)
for(let j=0;j<4;j++){
let x=cx+a*(4.6+j*2.55),h=[22,24,18,11][j]
oval(x,h*.36,-49,6.8,h*1.5,22,j%2?'#66766b':'#54625e')
oval(x,h*.91,-47,7,h*.54,19,j%2?'#537d41':'#759b47')
if(j>0)tree(x+a*3,-38,5+j)
if(j<3){oval(x,5,-38.25,4.9,13+j,4,'#52665e');oval(x,10.7,-38.25,5.3,3.8,4.1,'#739943')}
}
for(let j=0;j<11;j++){
let z=-39-j*2
box(cx+a*5,2.7,z,3.6,5.6,2.1,'#283440')
oval(cx+a*3.75,2.2,z,1.6+.48*Math.sin(j),6,3.1,j%2?'#414958':'#35404a')
oval(cx+a*2.9,4.8,z,2.4,2.8,3.3,'#303d4c')
oval(cx+a*2.85,.14,z,1.27,.82,1.6,'#526070')
if(j%2===0){
post(cx+a*2.34,z,1.27,.1,iron)
box(cx+a*2.34,1.37,z,.24,.4,.24,'#ffb144')
box(cx+a*2.34,1.62,z,.36,.1,.36,iron)
}else for(let k=0;k<3;k++)oval(cx+a*(2.44+.16*k),.4,z+.28*k,.26,1.3-.32*k,.28,k===1?'#45e4fa':'#368ea2')
}
}
solid(cx,-60,7,3)
for(let j=0;j<5;j++)oval(cx+j*1.55-3.1,2,-60,2.8,7.5,3.5,'#35404a')
for(let j=0;j<11;j++){
box(cx,5.7,-39-j*2,7.8,1.7,2.12,'#21303c')
box(cx,.015,-39-j*2,7,.06,2.02,j%2?'#4c5260':'#505965')
for(let a of signs)oval(cx+a*1.76,4.8,-39-j*2,.53,1.1+.78*Math.cos(j*3+a),.68,'#465061')}
box(cx,13.5,-48,9,17.4,19.6,'#52676b')
oval(cx,22,-47,13,4,21,'#658947')
box(cx,23.85,-42,7.5,.38,12,'#6bd7e3')
for(let j=0;j<46;j++){
let a=j*2.4,r=81+j%3*13
if(Math.sin(a)*r< -55&&Math.abs(Math.cos(a)*r+13.5)<29)continue
oval(Math.cos(a)*r,-6,Math.sin(a)*r,50,36+18*Math.sin(j*4)+j%3*19,48,['#51884e','#397a68','#437391'][j%3])
}
for(let z=-33;z<=63;z+=3){
let sign=z%2?1:-1,x=bend(z)+sign*(4.5+.5*Math.sin(z))
if(Math.abs(z-Math.round(z/24)*24)<4)continue
oval(x,.13,z,1.4,.9+.41*Math.sin(z),1.3,'#74847d')
if(z%4===0)tree(x+sign*1.6,z,5.5)
for(let j=0;j<4;j++)oval(x+sign*.8,.25,z+j*.34,.3,.7,.28,j===1?'#ffd757':'#44834a')
}
for(let z=-24;z<=48;z+=24){
let x=bend(z)
for(let j=-12;j<=12;j++)box(x+.48*j,.055,z,.465,.09,3.8,j%3?'#bd7942':'#d39152')
for(let sign of signs){
if(z===-24&&sign<0)continue
let Z=z+sign*1.8
for(let j=-3;j<=3;j++)post(x+j*1.9,Z,1.05,.17,wood)
for(let y of [.47,.92])box(x,y,Z,11.6,.1,.12,wood)
}
}
}
const carts=[]
if(i===3){
const green='#81ac47',stripe='#fff1c5',bark='#66432c'
tile(0,0,68,68,'#d2a584');tile(0,0,64,64,green)
for(let s of signs){
tile(s*28,0,2.6,57,lane);tile(0,s*28,57,2.6,lane)}
tile(0,0,4,68,lane);tile(0,0,68,4,lane)
tile(0,0,12,12,'#a9bc5a')
for(let side=0;side<4;side++){
let swap=side%2===1,sign=side<2?-1:1
const xy=(a,b)=>swap?[b*sign,a]:[a,b*sign]
function base(a,b,w,d,c){let [x,z]=xy(a,b);tile(x,z,swap?d:w,swap?w:d,c)}
function bar(a,b,y,w,h,d,c){let [x,z]=xy(a,b);box(x,y,z,swap?d:w,h,swap?w:d,c)}
function wall(a,b,w,d){let [x,z]=xy(a,b);solid(x,z,swap?d:w,swap?w:d)}
base(0,38,84,8,'#434e59')
for(let b of [34.36,41.64])base(0,b,68,.12,stripe)
for(let a=-30;a<=30;a+=5)if(Math.abs(a)>3)base(a,38,2.45,.12,stripe)
for(let a=-3;a<=3;a++)base(a*.77,38,.42,7,stripe)
for(let a of [-28,28]){let [x,z]=xy(a,32);post(x,z,1.68,.5,cream)}
for(let [lo,hi] of [[-32,-26],[-22,-3],[3,22],[26,32]]){
let mid=(lo+hi)/2
wall(mid,32,hi-lo,.24)
for(let y of [.22,1.08])bar(mid,32,y,hi-lo,.085,.1,iron)
for(let j=lo;j<hi;j+=.63)bar(j,32,.63,.055,1.26,.06,iron)
for(let a of [lo,hi]){
bar(a,32,.84,.49,1.68,.49,cream);bar(a,32,1.65,.65,.15,.65,stripe)
let [x,z]=xy(a,32);oval(x,1.92,z,.33,.4,.33,brass)}}
for(let a of [-17,17]){
let [x,z]=xy(a,29.95)
post(x,z,3.85,.16,iron);oval(x,3.96,z,.62,.75,.62,'#fff3b0')
bar(a,30,4.39,.77,.12,.77,iron)
for(let offset of [-1.27,1.27]){
 const [sx,sz]=xy(a+offset,30),[nx,nz]=xy(0,-1)
 seats.push({x:sx,z:sz,r:Math.atan2(nx,nz),h:.56})}
bar(a,30,.47,4,.18,.73,wood);bar(a,30.29,.85,4,.64,.14,wood)
for(let k of [-1,1])bar(a+k*1.62,30,.24,.14,.48,.57,iron)
wall(a,30,4,.8)}
for(let j=0;j<5;j++){
let a=(side===0?[-33,-19,-7,28,36]:[-32,-17,-6,11,28])[j]
let n=side*5+j,[x,z]=xy(a,45.5),[nx,nz]=xy(0,-1)
let color=['#bc3135','#007e83','#dd7629','#674590','#307653'][(j+side)%5]
let name=snacks[n]
carts.push({name,color,x,z,nx,nz,side,n})
wall(a,45.5,3.66,1.65)
bar(a,45.5,.72,3.5,.85,1.52,color);bar(a,45.5,1.19,3.8,.12,1.78,cream)
bar(a,45.5,2.72,4.2,.18,2.4,color)
for(let k=-4;k<=4;k++)bar(a+k*.45,45.5,2.83,.44,.09,2.36,k%2?color:cream)
for(let s of signs){
bar(a+s*1.68,45.5,1.89,.11,1.68,.13,wood)
let [X,Z]=xy(a+s*1.29,44.74)
oval(X,.44,Z,swap?.22:.86,.86,swap?.86:.22,iron)
let [u,v]=xy(a+s*1.29,44.6);oval(u,.44,v,.28,.28,.28,brass)}
bar(a,44.34,2.31,4,.69,.1,color)
let drink=[11,12,17,18].includes(n),sweet=n===19
for(let f=-3;f<=3;f++){
let [X,Z]=xy(a+f*.4,45.04),C=['#ffad43','#f8d87a','#d9843d','#a84b25','#ffd152','#974323','#d39c61','#ffc634','#cf712d','#d94f2b','#ebbf6b','#ef87ab','#8bc768','#d7a253','#f6e5b1','#954629','#dd5234','#c37924','#ffa31b','#ef97c7'][n]
if(drink){box(X,1.5,Z,.27,.51,.27,C);box(X,1.78,Z,.31,.045,.31,cream);box(X,1.88,Z,.035,.2,.035,red)}
else if(sweet){box(X,1.44,Z,.04,.4,.04,cream);oval(X,1.73,Z,.42,.53,.42,f%2?C:'#9adcf3')}
else if([2,3,4,5,10,16].includes(n)){box(X,1.31,Z,.04,.04,.83,wood);for(let k=-1;k<=1;k++)oval(X+nx*k*.19,1.4,Z+nz*k*.19,.24,.21,.24,C)}
else{oval(X,1.3,Z,.4,.22,.39,cream);oval(X,1.42,Z,.35,.22,.32,C)}
}}}
// Banyan trunk, spreading roots, umbrella crown and aerial roots.
solid(0,0,6.2,6.2);post(0,0,10,3.7,bark)
for(let j=0;j<20;j++){
let a=j*2.4,X=Math.cos(a),Z=Math.sin(a),r=1.48+.38*Math.sin(7*j)
oval(r*X,4.43,r*Z,1.31,10,1.27,j%2?bark:'#835433')
for(let m=1;m<5;m++){
let d=1.6+m*.65
oval(X*d,.85-.17*m,Z*d,1.47,2.1-.4*m,1.43,bark)
oval(X*d*1.35,5.66+m*.83,Z*d*1.35,2.23,2.6,2.17,bark)}
for(let m=0;m<3;m++){
let d=4.6+m*2.85,h=3.5+2.85*Math.cos(j*6.72+m)
box(X*d,9.55-h*.5,Z*d,.078,h,.08,bark,'round')
oval(X*d,13.96-m*1.93+Math.sin(9*j),Z*d,10-m,6.86-m*.53,9.9-m,['#245d42','#367b3e','#518e36','#71a640'][(j+3-m)%4])}}
oval(0,15,0,14,7.4,15,'#5c993f')
}
const fleet=[]
if(i===4){
for(let z of [12,36,-36]){
tile(0,z,180,11,'#535d68')
for(let side of signs)tile(0,z+side*5,164,.17,'#ffca50')
for(let x=-66;x<=66;x+=6)tile(x,z,3,.14,cream)
for(let x=-48;x<=48;x+=24)for(let j=-5;j<=5;j++)tile(x,z+j*.86,3.25,.48,'#f2eee0')
for(let x=-60;x<=60;x+=24){
let Z=z+7.9
box(x,4.63,Z,18,.25,5.4,'#10777b')
box(x,4.42,Z-2.56,18,.25,.2,'#ffb425')
box(x,4.42,Z+2.56,18,.25,.2,'#ffb425')
for(let side of signs){
let X=x+side*6
post(X,Z,4.6,.33,teal);solid(X,Z,.34,.34)
box(X,4.36,Z,.36,.25,5,teal)
box(X,4.18,Z,2.8,.09,.39,'#fff3b0')}
for(let offset of [-1.32,0,1.32])if(Math.abs(x+offset)<58)seats.push({x:x+offset,z:Z,r:Math.PI,h:.555})
box(x,.47,Z,4,.17,.69,teal);box(x,.85,Z+.32,4,.73,.16,teal);solid(x,Z,4,.74)
for(let a of signs)box(x+a*1.56,.2,Z,.2,.4,.52,iron)
}}
for(let [k,[label,color,w,h,d,z,dir,speed]] of routes.entries()){
for(let n=0;n<3;n++){
const x=-11+dir*(n===2?-57:n*57)+[0,-19,12,-3,22][k]
fleet.push({k,label,color,w,h,d,z,dir,speed,x,v:speed,wait:0,stop:-11,served:(x+11)*dir>0})}}
}
const rail=i===9?createRail():[]
if(i===9)timetable(rail,0)
for(let line of rail){
const {z,y,k}=line
for(let x=-84;x<=84;x+=8){
if(k===4){box(x,y+4,z,8.03,.095,.11,iron);continue}
box(x,y-.53,z,8.01,.77,4.36,'#81949c')
for(let s of signs){
box(x,y-.075,z+s*.88,8.02,.15,.16,iron)
box(x,y-.39,z+s*2.19,8.01,.16,.09,'#ffc441')}}
for(let x=-60;x<=60;x+=24){
let Z=k===4?z+1.9:z
post(x,Z,k===4?y+4:y-.62,k===4?.4:1.25,k===4?iron:'#718c96')
solid(x,Z,1.36,1.36)
if(k===4){box(x,y+4.1,z+1,.38,.32,2.8,iron);continue}
box(x,y-1.1,z,3,.6,3.74,'#a4b4b6')
if(Math.abs(x)>40)continue
let side=z<0?-1:1,P=z+side*4.4
box(x,y+.24,P,24,.64,4.4,'#cfd6d5')
box(x,y+.58,P-side*1.87,24,.052,.26,'#ffc633')
box(x,y+5,P,24,.26,5.1,teal)
box(x,y+4.83,P-side*2.47,24,.16,.16,'#38c4bc')
for(let a of signs){
let X=x+a*6
box(X,y+2.6,P+side, .24,4.7,.24,iron)
box(X,y+4.78,P,3.2,.12,.3,'#fff3b0')}
}}
if(i===9){
for(let x of [-36,-12,12,36]){
for(let z of [6,-28,30]){
for(let offset of [-1.32,0,1.32])seats.push({x:x+offset,z,r:Math.PI,h:.58})
box(x,.49,z,4,.18,.74,teal);box(x,.86,z+.33,4,.72,.13,teal)
for(let a of signs)box(x+a*1.7,.25,z,.18,.5,.53,iron)
solid(x,z,4,.75)}
for(let a of signs)post(x+a*5,8,3.1,.19,iron)}
for(let z of [7,-29,31])tile(0,z,126,.28,'#ffbf39')
}
const skyFleet=i===0?flights:airTraffic()
return {i,groves,seats,skyFleet,parts,tiles,walls,ground,sky,kkmp,bend,fleet,zoo,rail,carts,flights}
}
function bend(z){return -14-2.35*Math.sin(.094*z)-.65*Math.sin(.18*z)}
// River and bridge footprints are also used by navigation.
export function riverBlocked(x,z){
if(z<=-38)return false
if(z< -24&&Math.abs(x+13.5)<1.39)return false
const dz=Math.abs(z-24*Math.round(z/24))
return dz<1.46?false:dz<2.1?Math.abs(x-bend(24*Math.round(z/24)))<6:Math.abs(x-bend(z))<4.7

}

// Original painted details shared by both renderers, in facade coordinates.
export function kkmpFront(){
let a=document.createElement('canvas'),c=a.getContext('2d')
a.width=2048;a.height=512
const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
const grad=(x,y,w,h,...colors)=>{let g=c.createLinearGradient(x,y,x+w,y+h);colors.forEach((col,j)=>g.addColorStop(j/(colors.length-1),col));return g}
rect(0,0,2048,512,grad(0,0,0,512,'#6c7883','#e1e8e7','#fbfbf2'))
rect(0,15,2048,61,'#162331')
for(let x=0;x<2048;x+=235)rect(x,0,10,94,'#d9e0e1')
for(let y=22;y<76;y+=11)rect(0,y,2048,2,'#394754')
for(let j=0;j<6;j++){
let x=18+j*242
rect(x-5,154,239,324,'#27303d')
if(j===1||j===4){
rect(x,164,228,306,grad(x,164,228,305,'#152d39','#486573','#132737'))
for(let k of [0,111,222])rect(x+k,164,5,306,'#9faeaf')
rect(x,206,227,5,'#bacbc9')
for(let k of [95,126])rect(x+k,302,5,54,'#dfe8e7')
rect(x,420,226,48,'#e1eff018')
}else{
rect(x,161,228,309,grad(x,161,0,309,'#5a1121','#b5283b','#851326'))
for(let n=0;n<4;n++){
rect(x+n*57,161,3,306,'#631426')
for(let y of [213,370])for(let r=0;r<5;r++){
rect(x+n*57+10,y+7*r,39,4,'#541323')
rect(x+n*57+10,y+7*r+4,39,2,'#da5960')}}
}}
rect(0,146,1460,86,grad(0,146,0,86,'#14223398','#14223300'))
rect(1474,95,275,376,grad(1474,95,260,360,'#a4b9c0','#d7e2e4','#8ca4ac'))
rect(1770,99,255,406,grad(1770,99,230,0,'#141e26','#263744','#576571'))
rect(1784,142,111,280,'#101921')
rect(1770,425,255,80,grad(0,425,0,80,'#314250','#a4adb1'))
c.textAlign='center';c.lineJoin='round';c.lineWidth=10;c.strokeStyle='#9d1628'
c.beginPath();c.moveTo(1547,210);c.lineTo(1611,161);c.lineTo(1675,210);c.moveTo(1566,199);c.lineTo(1566,252);c.lineTo(1656,252);c.lineTo(1656,199);c.stroke()
for(let dx of [-17,3])for(let dy of [207,227])rect(1611+dx,dy,14,14,'#9d1628')
for(let [s,y,font,col] of [['KKMP',318,65,'#94162a'],['KOPERASI',357,30,'#1e3244'],['MERAH PUTIH',395,32,'#90152c']]){
c.font='900 '+font+'px Arial';c.fillStyle='#ffffffab';c.fillText(s,1612,y+2,248);c.fillStyle=col;c.fillText(s,1611,y,248)}
return a}

const routes=[
['ANTAR KOTA','#f37320',12,3.68,2.55,9.5,1,8],
['PARIWISATA','#a53476',11.4,3.86,2.55,14.5,-1,7.3],
['ANGKOT 06','#69bc32',4.45,2.08,1.76,33.5,1,6.8],
['BUSWAY','#1482ce',12.8,3.23,2.55,38.5,-1,9],
['TRAVEL ELF','#f2efe4',6.1,2.64,2.02,-36,1,7.6]]
export function advanceFleet(fleet,p,dt){
for(let b of fleet){
let delta=(b.stop-b.x)*b.dir,space=Infinity
for(let a of fleet)if(a!==b&&a.k===b.k){
let gap=((a.x-b.x)*b.dir+180)%180-b.w-2
space=Math.min(space,gap)}
if(Math.abs(p.z-b.z)<b.d/2+1.25&&(p.x-b.x)*b.dir>0)
space=Math.min(space,(p.x-b.x)*b.dir-b.w/2-1.45)
if(!b.served&&delta<=.03){b.served=true;b.wait=3.6+b.k*.25}
if(!b.served)space=Math.min(space,delta)
if(b.wait>0){b.wait-=dt;space=0}
space=Math.max(0,space)
b.v=Math.min(b.speed,b.v+3*dt,Math.sqrt(8*space))
b.x+=b.dir*Math.min(space,b.v*dt)
if(b.x*b.dir>90){b.x-=180*b.dir;b.served=false}
}}
export function livery(b,face){
if(b.rail)return trainSkin(b,face)
const a=document.createElement('canvas'),side=face<2,front=face===2
let w=a.width=side?768:256,h=a.height=256,c=a.getContext('2d')
const rect=(x,y,W,H,col)=>{c.fillStyle=col;c.fillRect(x,y,W,H)}
const ink='#112538',ivory='#fff6dc',accent=b.k===4?'#c02d25':'#ffcb47'
let glass=c.createLinearGradient(0,20,0,148)
glass.addColorStop(0,'#122034');glass.addColorStop(.58,'#37607c');glass.addColorStop(1,'#152b3a')
rect(0,0,w,h,b.color);rect(0,4,w,6,ivory);rect(0,231,w,25,'#273747')
rect(0,19,w,123,ink)
if(side){
let n=[8,7,4,10,5][b.k],step=w/n
for(let j=0;j<n;j++){
rect(j*step+3,27,step-6,105,glass)
rect(j*step+5,32,step-10,4,'#bbebff80')
rect(j*step+7,108,step*.49,21,'#152638')}
c.beginPath();c.moveTo(0,147);c.lineTo(w,200);c.lineTo(w,219);c.lineTo(0,165);c.fillStyle=ivory;c.fill()
rect(0,218,w,6,accent)
let x=face===0?w-step*1.4:step*.45
rect(x,22,step*.94,216,ink);rect(x+5,29,step*.94-10,170,glass)
rect(w*.27,150,w*.46,55,ink)
c.textAlign='center';c.font='bold 38px sans-serif';c.fillStyle='#fff3c7';c.fillText(b.label,w/2,191,w*.43)
}else{
rect(9,51,w-18,front?85:59,glass)
c.textAlign='center';c.font='bold 24px sans-serif';c.fillStyle='#ffcc59';c.fillText(b.label,w/2,43,232)
rect(0,149,w,10,ivory)
for(let j=0;j<4;j++)rect(63,171+j*8,130,5,ink)
for(let x of [9,203]){rect(x,170,44,34,ink);rect(x+4,175,36,18,front?'#fffbd0':'#ff3524')}
rect(102,213,52,15,'#ffca33')}
return a}
export function terminalSign(station=false,airport=false){
const a=document.createElement('canvas');a.width=1024;a.height=112
let c=a.getContext('2d')
c.fillStyle='#12384a';c.fillRect(0,0,1024,112)
c.fillStyle='#ffbf37';c.fillRect(0,0,148,112)
c.textAlign='center';c.font='bold 68px sans-serif';c.fillStyle='#12384a';c.fillText('01',74,81)
c.fillStyle='white';c.fillText(airport?'BANDARA ARUNA':station?'STASIUN ARUNA':'TERMINAL ARUNA',584,81,808)
return a}

// Models face local +X. Each ellipsoid belongs to a moving body segment.
const species=['Jerapah','Singa','Harimau','Rusa','Panda','Pinguin','Gajah','Kapibara','Gorila','Ular naga terbang','Kuda terbang','Kuda poni','T-Rex','Brontosaurus','Pteranodon','Guntur Karang']
function animal(k){
const pieces=[],both=[-1,1],black='#211e29',white='#fff6dd',gold='#ffbd35',dark='#633424'
const fur=['#e4a441','#dfa038','#ef7b16','#b36635',white,'#26334a','#8696a7','#a56939','#433e48','#16a38e','#f4efdf','#ae5732','#699646','#54898c','#ae4e35','#4b467b'][k]
const part=(x,y,z,w,h,d,c=fur,joint='')=>pieces.push({x,y,z,w,h,d,c,joint})
const head=(x,y,z,w,h,d,c)=>part(x,y,z,w,h,d,c,'head')
function face(x,y,r,ears=true){
head(x,y,0,r,r*.94,r)
for(let s of both){
if(ears)head(x-.15*r,y+.73*r,s*.59*r,.26*r,.33*r,.25*r,k===4?black:fur)
if(k===4)head(x+.67*r,y+.1*r,s*.58*r,.31*r,.36*r,.28*r,black)
head(x+.81*r,y+.15*r,s*.56*r,.15*r,.17*r,.15*r,k===4?white:black)
head(x+.88*r,y+.2*r,s*.6*r,.06*r,.06*r,.06*r,white)}
head(x+.83*r,y-.25*r,0,.54*r,.36*r,.54*r,k===8?'#706978':white)
head(x+1.28*r,y-.14*r,0,.16*r,.14*r,.22*r,black)}
function legs(dx,dz,h,r,color=fur){
for(let a of both)for(let b of both){
part(a*dx,h/2,b*dz,r,h*.55,r,color,'leg'+(a*b))
part(a*dx+.07,.15,b*dz,r*1.16,.18,r*1.1,[0,3,10,11].includes(k)?dark:color,'leg'+(a*b))}}
function wings(color){
for(let s of both)for(let j=0;j<10;j++){
let u=j/9
part(-u*.94,1.9+u*.68,s*(.36+u*3.55),1.17-u*.92,.17,.47,color,'wing')}}
if(k===5){
for(let a of [-1,0,1]){
let x=a*1.42,y=a===0?1.25:.92
part(x,y,0,.62,y,.67);part(x+.36,y-.08,0,.38,y*.84,.54,white)
head(x,y*1.92,0,.56,.58,.58);head(x+.58,y*1.88,0,.39,.12,.2,gold)
for(let s of both){
head(x+.38,y*2.02,s*.35,.11,.12,.11,white);head(x+.46,y*2.02,s*.35,.06,.08,.08,black)
part(x,y,s*.64,.24,.67,.15,black,'tail');part(x+.24,.1,s*.28,.42,.13,.19,gold)}}}
else if(k===9){
for(let j=0;j<26;j++){
let x=3-j*.26,y=1.92+.69*Math.cos(j*.44),r=.49-j*.013
part(x,y,0,r+.09,r,r,j%5?fur:gold,'wave')
part(x,y+r,0,.12,r*.5,.09,'#d94332','wave')}
face(3.28,2.61,.62,false)
for(let s of both)head(3,3.21,s*.33,.11,.52,.1,gold)}
else if(k===14){
part(0,1.86,0,1.23,.52,.49);wings('#dc723c')
head(1,2.31,0,.53,.49,.44);head(1.94,2.21,0,1.09,.18,.28,gold)
head(.41,2.64,0,.76,.16,.18)
for(let s of both)head(1.22,2.42,s*.36,.105,.11,.11,black)}
else if(k===12||k===15){
let big=k===15
part(0,2.58,0,1.41,1.75,1.15)
part(.89,2.61,0,.71,1.42,.88,big?'#94d6dc':'#bfd078')
for(let s of both){
part(-.3,1.45,s*.81,.72,1.52,.56);part(.18,.23,s*.81,1,.28,.53)
part(1.21,2.75,s*.8,big?.69:.48,big?.73:.23,.23)
for(let i=0;i<3;i++)part(1.05,.19,s*.8+(i-1)*.27,.3,.16,.11,white)}
for(let j=0;j<12;j++)part(-1.12-j*.3,2.38-.12*j,0,.74-j*.04,.76-j*.055,.74-j*.055,fur,'tail')
if(big){
face(.45,4.45,1.16,false)
for(let j=-3;j<=3;j++)head(.34,5.15+.19*Math.cos(j),j*.34,.3,.67,.24,j%2?'#fa8c40':'#ffcf57')
for(let s of both)part(-.2,3.25,s*1.12,.91,.91,.66,'#326570')
}else{
head(1.14,4.14,0,1.31,.84,.84);head(2.06,4.02,0,.93,.54,.72)
head(2.05,3.51,0,.93,.19,.69,'#652d29')
for(let s of both){
head(1.47,4.45,s*.77,.19,.19,.12,gold);head(1.5,4.45,s*.86,.09,.13,.06,black)
for(let j=0;j<6;j++)head(1.47+j*.24,3.59,s*.57,.09,.17,.09,white)}}}
else if(k===8){
part(0,1.84,0,1.13,1.56,1.27);face(.32,3.23,.89,false)
part(.77,2.14,0,.49,1.04,1.03,'#746e79')
for(let s of both){
part(-.52,.73,s*.69,.56,.76,.5);part(.35,2.46,s*1.16,.79,.78,.75)
part(.88,1.43,s*1.28,.61,1.27,.56);part(1,.32,s*1.28,.67,.38,.55,black)}}
else{
let horse=k===10||k===11,high=k===0||k===13,ele=k===6
let y=high?2.72:ele?2.11:horse||k===3?1.72:1.29
let w=k===13?2.38:ele?1.96:1.49,r=ele||k===13?1.25:high?.83:.76
part(0,y,0,w,r,r)
legs(w*.61,r*.62,y,ele||k===13?.39:high||horse||k===3?.16:.28,k===4?black:fur)
if(high||horse||k===3){
let height=high?3.21:1.21
for(let j=0;j<=9;j++){
let x=w*.64+j*.091,h=y+j*height/10
part(x,h,0,.46-j*.017,high?.56:.4,.39-j*.011)
if(horse)part(x-.34,h,0,.19,.29,.29,k===10?'#dba645':dark)
if(k===0&&j%2===0)for(let s of both)part(x,h,s*.31,.16,.17,.09,dark)}
let x=w*.64+.91,h=y+height
face(x,h,.55,k!==13)
if(k===0)for(let s of both)head(x,h+.57,s*.21,.084,.31,.086,dark)
if(k===3)for(let s of both)for(let j=0;j<6;j++){
head(x-j*.1,h+.38+j*.17,s*(.21+j*.08),.12,.18,.12,dark)
if(j%2)head(x-j*.1+.13,h+.58+j*.17,s*(.21+j*.08),.07,.27,.07,dark)}
if(k===10)wings(white)
if(k===13)for(let j=0;j<12;j++)part(-1.91-j*.27,y-j*.12,0,.71-j*.04,.72-j*.055,.74-j*.055,fur,'tail')
}else if(ele){
head(1.56,2.59,0,1.12,1.18,1.13)
for(let s of both){
head(1.29,2.7,s*1.11,.43,1.14,.87,'#718193')
head(2.46,2.78,s*.59,.13,.13,.13,black)
head(2.66,2.11,s*.52,.57,.12,.112,white)}
for(let j=0;j<11;j++)part(2.59+.5*Math.max(0,(j-7)/3),2.6-.21*j+.39*Math.max(0,j-8),0,.31-j*.013,.34-j*.013,.3-j*.013,fur,'trunk')
}else{
if(k===1)part(1.12,1.96,0,1.05,1.16,1.12,'#883818','head')
face(k===1?1.73:1.36,k===7?1.61:1.92,k===7?.61:.82)
if(k===4)part(.64,1.31,0,.46,.83,.79,black)
if(k===7)head(1.9,1.48,0,.49,.39,.48,'#80472b')}
for(let s of both)for(let j=-3;j<=3;j++){
let x=j*.34,z=s*r*Math.sqrt(1-(x/w)**2)
if(k===0||k===3)part(x,y+.18*Math.sin(j*5),z,.13,.13,.07,k===0?dark:white)
if(k===2)part(x,y+.24,z*.92,.093,.45,.11,black)}
if(![4,7,13].includes(k))for(let j=0;j<7;j++)part(-w+.14-j*.16,y-.1*j,0,.22,horse?.26:.12,horse?.17:.12,horse||j===6?dark:fur,'tail')
}
return pieces}

// One pose calculation shared by the WebGL and canvas renderers.
export function poseZoo(zoo,t,px,pz,emit){
for(let a of zoo){
let {x,z,k,fly}=a
if(Math.hypot(x-px,z-pz)>43)continue
let phase=t*.67+x*.37+z,turn=.57+.17*Math.sin(phase),lift=0
if(fly){
turn=phase+Math.PI/2
x+=2.36*Math.cos(phase);z+=2.36*Math.sin(phase)
lift=2.62+.47*Math.sin(phase*2)
}else if(k!==5){
x+=.48*Math.sin(phase);z+=.25*Math.sin(phase)}
let u=Math.cos(turn),v=Math.sin(turn),wing=Math.sin(phase*5)*.52,step=Math.cos(phase)*.16
for(let q of a.model){
let {x:i,y:j,z:l,w,h,d,c,joint}=q
if(joint==='wing'){j+=Math.abs(l)*Math.sin(wing);l*=Math.cos(wing)}
if(joint==='tail')l+=.14*Math.abs(i)*Math.sin(phase*3+i)
if(joint==='trunk')l+=.23*(3-j)*Math.sin(phase*2)
if(joint==='wave')l+=.43*Math.sin(i*1.6+phase*4)
if(joint==='head')j+=.074*Math.sin(phase*2)
if(joint==='leg1')i+=step
if(joint==='leg-1')i-=step
emit(x+i*u-l*v,j+lift,z+i*v+l*u,w,h,d,c,turn)
}}}

// Track, deck height, direction, braking time and starting phase.
function createRail(){
return [
['Whoosh','#da2033',12,3.8,1,8,7],
['KRL','#e34736',-36,4.1,-1,11,6],
['LRT','#ef8523',36,5.4,-1,10,14],
['MRT','#1863b0',-55,6,1,10,1],
['Kereta gantung','#ffba22',20,10,-1,16,16]
].map(([label,color,z,y,dir,duration,phase],k)=>{
const cars=[],details=[],cab=k===4,w=cab?3.25:k===0?15:12,h=cab?2.69:3.36,d=cab?2.4:3.02
for(let j=0;j<(cab?3:4);j++){
let shift=cab?(j-1)*15*dir:(1.5-j)*(w+.34)*dir
cars.push({rail:true,k:k+6,label,color,z,y,dir,w,h,d,shift,x:0})
function add(u,v,l,W,H,D,c,shape='box'){
details.push({shift:shift+dir*u,x:0,y:y+v,z:z+l,w:W,h:H,d:D,c,shape})}
if(cab){
add(0,3.34,0,.16,1.34,.16,'#20314a')
add(0,3.92,0,.9,.22,.3,'#243743')
add(0,.26,0,w,.25,d,color)
}else{
add(0,.3,0,w+.34,.49,d*.78,'#263643')
add(0,h+.1,0,w*.56,.2,d*.72,'#aab9c2')
if(k===0&&(j===0||j===3)){
let side=j===0?1:-1
for(let n=0;n<18;n++){
let f=n/18,ht=2.98-2.19*f**1.35,depth=d*(1-.73*f*f)
add(side*(w/2+.15+n*.3),.35+ht/2,0,.319,ht,depth,'#f7f5ea')
add(side*(w/2+.15+n*.3),.34+ht,0,.32,.12,depth*.95,n>2&&n<11?'#142f49':color)
add(side*(w/2+.15+n*.3),.81,0,.325,.17,depth+.04,color)}
}}}
return {label,color,z,y,dir,k,duration,phase,cars,details,clock:0}
})}
export function timetable(lines,dt){
for(let a of lines){
let length=a.duration,period=2*length+5
a.clock=(a.clock+dt)%period
let t=(a.clock+a.phase)%period
let q=t<length?t-length:Math.max(0,t-length-5)
let u=Math.abs(q)/length
a.x=(a.k===0?-35:-10)+a.dir*Math.sign(q)*(a.k===4?102:142)*u*u*(2-u)
a.status=q===0?'Berhenti':q<0?'Mendekat':'Berangkat'
for(let c of a.cars)c.x=a.x+c.shift
for(let c of a.details)c.x=a.x+c.shift
}}
function trainSkin(b,j){
let a=document.createElement('canvas'),side=j<2,cab=b.k===10
let w=a.width=side&&!cab?1024:256,h=a.height=256,c=a.getContext('2d')
let rect=(x,y,l,d,col)=>{c.fillStyle=col;c.fillRect(x,y,l,d)}
const dark='#10283a',pale=b.k===7?'#c7ced1':'#f5f5ec',stripe=b.color
let glass=c.createLinearGradient(0,30,0,160)
glass.addColorStop(0,'#142837');glass.addColorStop(.45,'#497796');glass.addColorStop(1,'#142338')
rect(0,0,w,h,cab?stripe:pale);rect(0,0,w,19,stripe);rect(0,216,w,40,stripe)
rect(0,50,w,105,dark)
if(side&&!cab){
for(let k=0;k<12;k++){
let x=k*85.33
if([1,10].includes(k)){
rect(x,26,84,216,stripe);rect(x+8,52,68,94,glass);rect(x+41,27,3,210,dark)}
else{rect(x+4,56,77,92,glass);rect(x+5,60,74,4,'#b3cad9')}}
rect(0,161,w,7,stripe)
rect(365,171,294,44,b.k===6?stripe:dark)
}else{
rect(10,47,w-20,111,glass);rect(125,47,6,110,dark)
if(!cab)for(let x of [18,190])rect(x,184,48,18,j===2?'#fffbb7':'#e93633')
rect(0,2,w,43,dark)}
c.fillStyle='#ffffff';c.textAlign='center';c.font='bold 34px sans-serif'
c.fillText(b.label.toUpperCase(),w/2,side&&!cab?205:36,side&&!cab?268:231)
return a}

export const snacks=['Cilok','Tahu Bulat','Sate Taichan','Sate Ayam','Telur Gulung','Bakso Bakar','Pentol Kuah','Jasuke','Martabak Mini','Seblak','Cilor','Es Doger','Es Cendol','Batagor','Siomay','Kue Cubit','Sosis dan Nugget Bakar','Es Teh Jumbo','Es Jeruk Peras','Harum Manis']
export function cartSign(q){
const a=document.createElement('canvas');a.width=512;a.height=88
const c=a.getContext('2d')
c.fillStyle=q.color;c.fillRect(0,0,512,88)
c.strokeStyle='#ffdc96';c.lineWidth=3;c.strokeRect(5,5,502,78)
c.fillStyle='#fff9dd';c.font='bold 55px sans-serif';c.textAlign='center'
c.fillText(q.name.toUpperCase(),256,63,470)
return a}

// Local axes: nose +X, height +Y, wingspan Z. Dimensions are radii.
function aircraft(k){
const parts=[],white='#f8f5e7',blue='#0d536f',sky='#4ed6e4',ink='#162238',red='#cf3438',gold='#ffb230',wood='#8c4221',silver='#a4b5c2'
const put=(x,y,z,w,h,d,c,m='')=>parts.push({x,y,z,w,h,d,c,m})
const pair=[-1,1]
function rotor(x,y,z,r){
put(x,y,z,.15,.31,.15,ink)
for(let n=0;n<4;n++)for(let j=1;j<=6;j++)put(x,y+.13,z,r*.112,.036,r*.112,ink,[n,j*r/6])}
function wheels(len,r){
for(let a of pair)for(let b of pair)put(a*len,-.74,b*.81,r,r,.18,ink)}
function wings(len,c,sweep){
for(let s of pair)for(let n=0;n<14;n++){
let f=n/14
put(-sweep*f,.14*f,s*(.68+len*f),len*(.28-.19*f),.15,len*.087,n===13?gold:c)}}
if([0,1,7].includes(k)){
let jet=k===1,shuttle=k===7,C=jet?'#71869a':white,A=shuttle?ink:jet?'#3d536e':'#06889b',L=jet?6:shuttle?7:9
put(0,0,0,L,jet?.87:1.28,1.28,C)
put(L*.6,.61,0,L*.19,.64,.91,ink)
put(L*.84,-.1,0,L*.19,.51,.71,C)
wings(jet?5:shuttle?6:8,C,jet?4:3)
for(let n=0;n<8;n++)put(-L*.68-.32*n,.18+n*.41,0,1.67-.13*n,.54,.19,n===6?gold:A)
put(-L*.76,.51,0,1.36,.13,3.3,A)
for(let s of pair){
if(k===0){
put(0,-.29,s*.78,7.35,.2,.56,A)
for(let j=-9;j<=9;j++){let x=j*.62;put(x,.35,s*1.22*Math.sqrt(1-(x/L)**2),.17,.22,.12,ink)}
put(.12,-.81,3.62*s,1.94,.77,.76,A)
put(1.57,-.82,3.62*s,.32,.57,.58,ink)}
if(shuttle){put(-2.6,-.26,s*1.06,4.6,.67,.64,white);put(-6.78,-.26,s*1.06,.71,.63,.63,ink)}}
if(shuttle)put(0,-.8,0,6.25,.57,1,ink)
for(let a of [-3,3])for(let s of pair){
put(a,-1.17,s*.58,.09,.58,.09,silver)
put(a,-1.73,s*.58,.38,.38,.21,ink)}
}else if(k===3){
put(0,0,0,10,3.03,3.03,'#ffe4ac');put(0,-.53,0,10,.48,3.05,red)
put(-8.17,.1,0,1.64,3.54,.25,blue);put(-8,0,0,1.91,.18,4.6,blue)
put(.6,-3,0,2.72,.8,1.15,blue)
for(let s of pair)for(let j=-2;j<=2;j++)put(.62+j*.68,-3.12,s*1.06,.23,.23,.13,sky)
}else if([4,6].includes(k)){
let C=k===4?gold:'#853ce8'
put(0,0,0,2.81,.72,1.31,C);put(.12,.62,0,1.65,.83,1.13,ink)
put(.22,.77,0,1.34,.7,1.14,blue)
if(k===4)for(let a of pair){
put(a*1.34,.61,0,.23,.15,2.98,white)
for(let b of pair)rotor(a*1.34,.82,b*2.72,1.22)}
if(k===6)for(let a of pair)for(let b of pair){put(a*1.5,-.3,b*1.12,.82,.27,.51,ink);put(a*1.5,-.54,b*1.12,.7,.13,.42,sky)}
}else if(k===8){
put(0,0,0,4.8,.84,4.8,silver);put(0,.74,0,2.41,1.66,2.41,blue)
put(0,-.48,0,4.16,.49,4.16,'#603a9d')
for(let j=0;j<18;j++)put(0,-.24,0,.29,.2,.29,j%2?sky:gold,['light',j])
}else if(k===9){
put(0,0,0,6.59,1.69,1.86,wood);put(0,.64,0,6.67,.62,1.99,gold)
for(let s of pair)for(let j=-4;j<=4;j++)put(j,0,s*1.78*Math.sqrt(1-j*j/44),.23,.23,.23,ink)
for(let x of [-3,1.71]){
let h=x<0?8:6.4
put(x,h/2,0,.14,h/2,.14,wood)
for(let j=0;j<2;j++){put(x+.27,2.84+j*h*.36,0,1.97,h*.17,.55,white);put(x,3+j*h*.36+h*.16,0,2.18,.1,.1,wood)}
put(x-.91,h,0,1.14,.62,.1,ink);put(x-.93,h,.1,.29,.31,.14,white)}
}else if(k===10){
for(let j=-11;j<=11;j++){
put(j*.22,0,0,.24,.093,1.43,Math.abs(j)>9?gold:red,'silk')
put(j*.22,.08,0,.22,.068,1.04,Math.abs(j)%4?blue:gold,'silk')
for(let a of pair)put(j*.22,0,a*1.37,.25,.11,.1,gold,'silk')}
for(let j=-5;j<=5;j++)for(let a of pair)put(2.64*a,-.09,j*.24,.29,.09,.06,gold,'silk')
}else{
for(let q of animal(10))put(q.x+2.4,q.y-1.5,q.z,q.w,q.h,q.d,q.c,q.joint)
put(-2.42,0,0,2,.91,1.2,red);put(-2.42,2.52,0,1.86,.42,1.27,gold)
for(let a of pair)for(let b of pair){
put(-2.42+a*1.16,-.6,b*1.09,.79,.79,.18,wood);put(-2.42+a*1.16,-.6,b*1.23,.45,.45,.11,gold)
put(-2.42+a*1.28,1.4,b*.89,.1,1.08,.1,gold)}
put(.27,-.21,0,1.72,.094,.1,wood)}
return parts}

function airTraffic(){
// Stable model IDs also select camera spans and flight heights.
const routes=[[0,1,7],[4],[6,8,10],[3,9,11]]
const names={0:'Pesawat komersial',1:'Jet tempur',3:'Zeppelin',4:'Taksi terbang (eVTOL)',6:'Hovercar',7:'Pesawat ulang-alik',8:'Piring terbang (UFO)',9:'Kapal bajak laut terbang',10:'Permadani terbang',11:'Kereta kuda bersayap'}
return Object.entries(names).map(([id,label])=>{
const k=Number(id),path=routes.findIndex(g=>g.includes(k)),group=routes[path]
return {k,label,model:aircraft(k),path,phase:group.indexOf(k)*Math.PI*2/3+path*.67,
span:[22,15,15,24,10,13,8,18,12,18,8,14][k],color:['#f56438','#1d99be','#b551c3','#ebbd33'][path]}
})}
export function flyover(flights,t){
for(let a of flights){
const {k,path,phase}=a,side=path<2?-1:1,dir=path%2?-1:1
let theta=t*[.25,.19,.22,.16][path]+phase,cos=Math.cos(theta),sin=Math.sin(theta)
let lift=Math.max(0,.91-cos)
a.x=dir*(90*sin*(1-.58*cos))
a.z=side*([68,38,38,68][path]+(1-cos)*6)
a.y=[2.14,2.14,4,9,3.5,3.8,3,2.14,4,6,4,5][k]+lift*[12,7,9,6][path]
if(path!==0)a.y+=.3*Math.sin(t*2+phase)
a.turn=Math.atan2(side*6*sin,dir*90*(cos-.58*Math.cos(theta*2)))
a.state=cos<0?'Terbang':lift>0?(sin<0?'Mendekat':'Berangkat'):path===0?'Di landasan':'Melayang'
}}
export function overTown(site,t){
 if(site.i===0)return flyover(site.flights,t)
 site.skyFleet.forEach((b,j)=>{
 const angle=t*.145+j*Math.PI/5,R=32+4*(j%2)
 b.x=R*Math.sin(angle);b.z=R*Math.cos(angle);b.turn=-angle
 b.y=(site.i===7?35:21)+(j%3)*3+1.2*Math.sin(2*angle)
 b.hidden=!b.occupied&&j!==site.i
 })
}
export function poseAir(flights,t,px,pz,emit){
for(let a of flights){
if(a.cabin||a.hidden)continue
let co=Math.cos(a.turn),si=Math.sin(a.turn)
for(let q of a.model){
let {x,y,z,w,h,d,c,m}=q
if(Array.isArray(m)){
if(m[0]==='light'){x=4.52*Math.cos(m[1]*Math.PI/9+t);z=4.52*Math.sin(m[1]*Math.PI/9+t)}
else{x+=m[1]*Math.cos(t*17+m[0]*Math.PI/2);z+=m[1]*Math.sin(t*17+m[0]*Math.PI/2)}}
if(m==='silk')y+=.24*Math.sin(x*2.2-t*4)+x*x*.052
if(m==='wing'){let angle=.65*Math.sin(t*4);y+=Math.abs(z)*Math.sin(angle);z*=Math.cos(angle)}
if(m==='tail')z+=.22*Math.sin(t*4+x)
if(m==='leg1'||m==='leg-1')x+=(m==='leg1'?1:-1)*.24*Math.sin(t*4)
emit(a.x+x*co-z*si,a.y+y,a.z+x*si+z*co,w,h,d,c,a.turn)
}}}

// Narrow ribbons and bouncing spray share the same timing in both renderers.
export function cascade(t,emit){
for(let j=-17;j<=17;j++){
let u=j/17,base=4.5*Math.max(0,1-Math.abs(u)*2.28),h=24-base
let x=-13.5+u*4,z=-36.2+.17*Math.cos(j*12)
emit(x,base+h/2,z,.32,h,.42,['#32b4d1','#67dbea','#91ecf2','#58c9e3'][Math.abs(j)%4])
for(let k=0;k<3;k++){
let v=(t*(.43+.04*Math.sin(j))+k/3+.71*(j+17))%1
emit(x,24-(h-1.7)*v*v-.84,z+.26,.09,1.65,.08,k?'#c0f9ff':'#fffafa')}
if(base<.5)for(let k=0;k<3;k++){
let f=(t*1.26+j+18+k*.33+.32*Math.sin(j))%1
emit(x+.25*Math.cos(j+k),.16+f*(1-f)*(1+k),z+.4+f*(1.6+.37*Math.sin(j)),.44-f*.29,.43-f*.3,.51-f*.38,k?'#e2ffff':'#8de5ec',true)}
}}
