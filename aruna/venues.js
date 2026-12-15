// Dimensions in metres. One scene description for WebGL and the lightweight renderer.
export function venue(i){
const parts=[],tiles=[],walls=[],signs=[-1,1],wood='#884927',cream='#fff0c9',brass='#dbab57',iron='#273447',sea='#369da5',red='#b7422f',teal='#246571',neon='#45e4fa'
const ground=['#d7bfa4','#ba8b73','#8fa858','#a49080','#bcae99','#bbac96','#c88e5f','#99bc5a','#75a34b','#ba8960'][i]
const lane=['#f3dfbf','#d5b58f','#d9b477','#d2c7b6','#e7d9c2','#8a9398','#edc486','#e2bd80','#e2c496','#d9ae7c'][i]
const sky=[['#549ccf','#ffdfaa'],['#418ed6','#fceec9'],['#5ca9be','#fbeba6'],['#936fa0','#ffc58c'],['#419cdb','#ffeabb'],['#2989bc','#cbf7f7'],['#5dadd7','#fff1cd'],['#459cd9','#fff4ce'],['#72bfe4','#ffebb5'],['#393768','#f68b64']][i]
const box=(x,y,z,w,h,d,c,shape='box')=>parts.push({x,y,z,w,h,d,c,shape})
const oval=(...a)=>box(...a,'oval'),post=(x,z,h,w,c)=>box(x,h/2,z,w,h,w,c,'round')
const tile=(x,z,w,d,c)=>tiles.push({x,z,w,d,c})
const solid=(x,z,w,d)=>walls.push({x,z,w,d})
const tree=(x,z,h,pink=false)=>{
post(x,z,h*.75,.39,wood)
for(let j=0;j<6;j++)oval(x+Math.sin(j*2.4)*h*.22,h*(.68+j*.055),z+Math.cos(j*2.4)*h*.22,h*.65,h*.53,h*.6,(pink?['#d56586','#f595ad','#ffbdc7']:['#38654c','#548446','#87a74c'])[j%3])}
function roof(x,y,z,w,d,c,layers=5){
for(let n=0;n<layers;n++)box(x,y+n*.33,z,w*(1-.65*n/layers),.38,d*(1-.81*n/layers),n===0?wood:c)}
function terrace(x,z,w,d,h,c){
solid(x,z,w,d);box(x,h/2,z,w,h,d,c)
for(let s of signs)for(let n=-1;n<=1;n++)for(let y=1.9;y<h;y+=3.1){
box(x+n*w*.31,y,z+s*(d/2+.05),w*.24,1.85,.12,teal)
box(x+n*w*.31,y,z+s*(d/2+.15),.1,1.85,.12,cream)}
roof(x,h,z,w+1,d+1,red)}
function giraffe(x,z,s){
let o=(a,b,l,w,h,d,col)=>oval(x+a*s,b*s,z+l*s,w*s,h*s,d*s,col)
let fur='#e9aa4e',brown='#784123'
o(0,2.45,0,2.6,1.47,1.12,fur)
for(let a of signs)for(let b of signs){
o(a*.81,1.36,b*.31,.32,2.65,.32,fur);o(a*.81,.15,b*.31,.3,.32,.32,brown)
o(1.05,5.75,b*.19,.14,.54,.15,brown);o(1.09,5.46,b*.39,.44,.19,.48,fur)
o(1.41,5.36,b*.33,.13,.14,.1,iron)}
o(.91,3.9,0,.79,3.35,.79,fur);o(1.21,5.28,0,1.16,.8,.79,fur);o(1.8,5.09,0,.71,.52,.65,'#c18458')
for(let b of signs){
for(let k=0;k<5;k++)o(.83+.12*(k%2),3.12+k*.39,b*.33,.33,.32,.16,brown)
for(let k=0;k<7;k++)o((k-3)*.29,2.57-.4*(k%2),b*(.51-.04*Math.abs(k-3)),.36,.38,.18,brown)}
}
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
function museum(x,z){
solid(x,z,15,12);box(x,4,z,14,8,10,'#e7c79d')
for(let s of signs){
box(x,4,z+s*5.1,4.5,7,.2,teal)
for(let j=-3;j<=3;j++){
let X=x+j*2.12,Z=z+s*6
post(X,Z,7.5,.73,cream)
for(let y of [.4,7.25])box(X,y,Z,1.14,.55,1.14,brass)}}
box(x,7.8,z,15.5,.66,13.6,cream)
for(let k=0;k<5;k++)box(x,8.2+k*.31,z,15-k*2.7,.34,13,cream)
oval(x,9,z,9,8,9,'#358582');box(x,13.2,z,.38,2,.38,brass,'round')}
function desks(x,z){
for(let a of signs){
let X=x+3*a
solid(X,z,3.6,5);box(X,.6,z,3.5,1.2,1.4,wood);box(X,1.23,z,4,.1,1.66,cream)
for(let s of signs){box(X+s,1.69,z,1.34,.85,.13,iron);box(X+s,1.7,z+.08,1.2,.69,.05,teal)
box(X+s,.46,z+1.45,.89,.92,.86,iron);box(X+s,1.14,z+1.8,.86,.91,.15,iron)}
}
box(x,3.9,z,10,.12,.5,'#fff3b0')}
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
for(let a=-48;a<=48;a+=24){
tile(a,0,i===7?2.4:i===2?5:7,130,lane);tile(0,a,130,i===7?3:i===6?9:6,lane)
if(i===3)for(let s of signs){
box(a+s*3,6.1,0,.22,.12,124,cream)
box(a+s*3,.03,0,.12,.04,124,brass)}
}
for(let s of signs){
if(i===3){
box(0,6.8,0,130,.35,130,i===3?'#d4c2a8':'#132439')
for(let a=-60;a<=60;a+=6){
box(a,3.2,s*62,5.9,6.5,.5,i===3?'#b4c4cd':'#112439')
box(s*62,3.2,a,.5,6.5,5.9,i===3?'#92a6b0':'#112439')}}
if(i===5)tile(s*76,0,30,170,sea)
for(let j=-7;j<=7;j++){
let a=j*9
if([1,2,8,9,0,6].includes(i)){tree(a,s*65,7+Math.cos(j)*2,i===8);tree(s*65,a,8+Math.sin(j)*2,i===8)}
if(i===2||i===8)oval(a,-3,s*82,31,22+Math.sin(a)*11,29,'#4b8064')
if(i===4){tree(a,s*65,6+j%3);box(a,6,s*73,8,19+11*Math.cos(j*42),7,j%2?'#769aaa':'#b5cbd1')}
}}
// The front faces +Z. Keep the service yard clear for the chapter encounter.
const kkmp={x:12,z:-14,w:17.6,d:10,h:4.2,front:-9,meetX:14.1,meetZ:-6.35}
function cooperative(){
const {x,z,w,d,h,front}=kkmp
solid(x,z,w,d)
tile(x,-5.9,18.6,6.2,'#c2b7a3')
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
let n=0
for(let a=-3;a<=2;a++)for(let b=-3;b<=2;b++){
let x=a*24+12,z=b*24+12,inner=Math.abs(x)===12&&Math.abs(z)===12
n++
if(a===0&&b===-1){cooperative();continue}
switch(i){
case 0:
if(inner||n%3===0)museum(x,z)
else{tree(x-4,z,7);tree(x+4,z,6);post(x,z,2,2,cream);oval(x,3.3,z,2.5,2.5,2.5,brass);solid(x,z,2,2)}break
case 1:
if(!inner&&n%3)terrace(x,z,16,9,6.4,cream)
else{tree(x+5,z,6);tree(x-5,z,7);tile(x,z,16,12,'#498486')
for(let s of signs){post(x+s*6,z,3.8,.16,iron);box(x+s*6,3.42,z,.18,1.36,2.4,cream)}}
break
case 2:
tile(x,z,15,14,'#b5ad62')
for(let s of signs){box(x,.83,z+s*7,15,.18,.18,wood);box(x+s*7.5,.83,z,.18,.18,14,wood)
for(let j=-2;j<=2;j++)post(x+j*3.7,z+s*7,1.16,.17,wood)}
solid(x,z,15,14);tree(x+4,z-3,7)
if(inner||n%3){giraffe(x-2,z+2,1.3);giraffe(x+2,z+3,.84)}
else{tile(x,z,10,8,sea);tree(x-3,z,8)}
break
case 3:desks(x,z);if(n%2)desks(x,z-6)
if(n%3===0){box(x,2.6,z+6,11,5.2,.3,teal);solid(x,z+6,11,.3)}
break
case 4:
if(z===-12||Math.abs(z)===60){
if(n%3){terrace(x,z,15,9,5.6,cream);box(x,3.4,z+5,15,.42,2.5,teal)}
else{tree(x-3,z,7);tree(x+3,z,6)}}
break
case 5:if(n%5)dock(x,z,n);else terrace(x,z,15,11,5,red);break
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
case 9:if(inner||n%2)pavilion(x,z,15)
else{tree(x,z,9);tree(x+5,z+4,7)}break
}}
if(i===1){for(let s of signs){post(s*5,-7,8,.16,iron);box(s*5+1.33,7.6,-7,2.7,.76,.07,red);box(s*5+1.33,6.84,-7,2.7,.76,.07,'#ffffff')}
terrace(0,-62,36,5,9,cream)}
if(i===0||i===9){for(let s of signs)post(s*5,-6,7,.7,i===0?cream:wood);roof(0,7,-6,13,5,i===0?teal:red)}
if(i===5){for(let s of signs)post(s*6,-10,11,.8,'#efad25');box(0,11,-10,17,1.2,1,'#efad25')}
if(i===7){
for(let j=0;j<46;j++){
let a=j*2.4,r=81+j%3*13
oval(Math.cos(a)*r,-6,Math.sin(a)*r,50,36+18*Math.sin(j*4)+j%3*19,48,['#51884e','#397a68','#437391'][j%3])
}
for(let z=-63;z<=63;z+=3){
let sign=z%2?1:-1,x=bend(z)+sign*(4.5+.5*Math.sin(z))
if(Math.abs(z-Math.round(z/24)*24)<4)continue
oval(x,.13,z,1.4,.9+.41*Math.sin(z),1.3,'#74847d')
if(z%4===0)tree(x+sign*1.6,z,5.5)
for(let j=0;j<4;j++)oval(x+sign*.8,.25,z+j*.34,.3,.7,.28,j===1?'#ffd757':'#44834a')
}
for(let z=-48;z<=48;z+=24){
let x=bend(z)
for(let j=-12;j<=12;j++)box(x+.48*j,.055,z,.465,.09,3.8,j%3?'#bd7942':'#d39152')
for(let sign of signs){
let Z=z+sign*1.8
for(let j=-3;j<=3;j++)post(x+j*1.9,Z,1.05,.17,wood)
for(let y of [.47,.92])box(x,y,Z,11.6,.1,.12,wood)
}
}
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
box(x,.47,Z,4,.17,.69,teal);box(x,.85,Z+.32,4,.73,.16,teal);solid(x,Z,4,.74)
for(let a of signs)box(x+a*1.56,.2,Z,.2,.4,.52,iron)
}}
for(let [k,[label,color,w,h,d,z,dir,speed]] of routes.entries()){
for(let n=0;n<3;n++){
const x=-11+dir*(n===2?-57:n*57)+[0,-19,12,-3,22][k]
fleet.push({k,label,color,w,h,d,z,dir,speed,x,v:speed,wait:0,stop:-11,served:(x+11)*dir>0})}}
}
return {i,parts,tiles,walls,ground,sky,kkmp,bend,fleet}
}
function bend(z){return -14-2.35*Math.sin(.094*z)-.65*Math.sin(.18*z)}
// River and bridge footprints are also used by navigation.
export function riverBlocked(x,z){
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
export function terminalSign(){
const a=document.createElement('canvas');a.width=1024;a.height=112
let c=a.getContext('2d')
c.fillStyle='#12384a';c.fillRect(0,0,1024,112)
c.fillStyle='#ffbf37';c.fillRect(0,0,148,112)
c.textAlign='center';c.font='bold 68px sans-serif';c.fillStyle='#12384a';c.fillText('01',74,81)
c.fillStyle='white';c.fillText('TERMINAL ARUNA',584,81,808)
return a}
