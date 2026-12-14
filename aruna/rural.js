// Proyeksi perspektif untuk perangkat yang tidak menyediakan WebGL 2.
const {sin,cos,PI,abs}=Math
export function ruralCanvas(canvas,plots,trees,style){
let c=canvas.getContext('2d'),W,H,F,Y,U,V,X,Z,seed=11,t
let rand=()=> (seed=seed*16807%2147483647)/2147483647
function grad(x,y,a,b,...stops){let g=c.createLinearGradient(x,y,a,b);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function poly(points,col){c.beginPath();for(let [x,y] of points)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
function oval(x,y,a,b,col,ang=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,ang,0,PI*2);c.fill()}
function line(x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function pt(x,z){return [(x-X)*U+(z-Z)*V,(x-X)*V-(z-Z)*U]}
function proj([x,d],h){return [W/2+x*F/d,Y+(2.15-h)*F/d]}
function floor(x,z,w,d,col){let arr=[pt(x-w,z-d),pt(x+w,z-d),pt(x+w,z+d),pt(x-w,z+d)],b=[]
for(let i=0;i<4;i++){let u=arr[i],v=arr[(i+1)%4];if(u[1]>.5)b.push(u);if((u[1]>.5)!=(v[1]>.5))b.push([u[0]+(v[0]-u[0])*(.5-u[1])/(v[1]-u[1]),.5])}if(b.length>2)poly(b.map(a=>proj(a,0)),col)}
function stamp(w,h,paint){let a=document.createElement('canvas');a.width=w;a.height=h;let keep=c;c=a.getContext('2d');paint();c=keep;return a}
let palms=[0,1,2,3].map(n=>stamp(500,620,()=>{
line(250,620,244,176,15,'#66482c')
for(let y=176;y<620;y+=8)line(239+(y-176)/73,y,250+(y-176)/73,y+1,3,'#997951')
for(let j=0;j<16;j++){
let a=j*2.4+n,w=cos(a)*231,h=90+rand()*190,b=rand()*174
let point=k=>[244+w*k,177-h*k+(b+h*.45)*k*k]
for(let i=0;i<70;i++){let k=i/70,[x,y]=point(k),[x2,y2]=point(k+.02),l=sin(k*3.13)*(21+rand()*28)
line(x,y,x2,y2,4*(1-k)+1,'#576128');line(x,y,x+cos(a)*l*.71,y+l,3,['#355021','#426225','#5f822e','#859c38'][j%4]);line(x,y,x+cos(a)*l*.8,y-l*.5,2.6,'#547b31')}}}))
let broad=[0,1,2].map(n=>stamp(460,540,()=>{
line(230,540,210,130,36,'#583c27')
for(let i=0;i<14;i++){let x=230+sin(i*8)*122,y=182+cos(i*3)*82
line(220,380,x,y,13,'#624628');oval(x,y,84,81,'#305327')}
for(let i=0;i<2300;i++){let a=rand()*6.28,d=Math.sqrt(rand()),x=230+cos(a)*207*d,y=195+sin(a)*158*d
oval(x,y,4+rand()*13,4+rand()*11,['#274b2e','#3a632e','#63812c','#8ca138'][Math.max(0,Math.min(3,Math.floor((390-y-x*.24)/130+rand()*1.75)))])}}))
const grain=stamp(256,256,()=>{for(let i=0;i<24000;i++){c.fillStyle=i%2?'#1b240d19':'#ffe4a726';c.fillRect(rand()*256,rand()*256,rand()*3,1)}})
let tile=c.createPattern(grain,'repeat')
function house({x,z,color}){
function face(pts,col){let a=pts.map(([u,y,v])=>[pt(x+u,z+v),y]);if(a.every(q=>q[0][1]>.32))poly(a.map(([p,y])=>proj(p,y)),col)}
let s=Z>=z?1:-1,l=X>=x?1:-1
if(abs(X-x)>4.4){
face([[4.4*l,0,-3.5],[4.4*l,3.5,-3.5],[4.4*l,5.38,0],[4.4*l,3.5,3.5],[4.4*l,0,3.5]],'#a78056')
for(let j=-3.4;j<3.5;j+=.3)face([[4.4*l,.12,j],[4.4*l,3.5,j],[4.4*l,3.5,j+.04],[4.4*l,.12,j+.04]],'#796041')}
function wall(a,b,u,v,col,d=3.51){face([[a,u,s*d],[b,u,s*d],[b,v,s*d],[a,v,s*d]],col)}
if(abs(Z-z)>3.2){
wall(-4.4,4.4,0,3.5,color);wall(-4.5,4.5,0,.44,'#696149')
wall(-4.4,4.4,2.45,3.5,'#4d321a70');wall(-.7,.7,.4,2.59,'#60391f')
for(let x of [-2.6,2.6]){wall(x-.86,x+.86,1.04,2.45,'#674122');wall(x-.7,x+.7,1.18,2.32,'#2c4042');wall(x-.045,x+.045,1.1,2.35,'#a3794b');wall(x-.8,x+.8,1.7,1.77,'#a3794b')}
for(let k of [-4,-1.4,1.4,4])wall(k-.07,k+.07,.1,3.17,'#5a361d',4.23)
wall(-4.97,4.97,2.94,3.12,'#532a1c',4.6)}
face([[-5,3.12,s*4.6],[5,3.12,s*4.6],[5,5.6,0],[-5,5.6,0]],s>0?'#a54d2b':'#78341e')
for(let j=-5;j<5;j+=.24)face([[j,3.12,s*4.6],[j+.052,3.12,s*4.6],[j+.052,5.6,0],[j,5.6,0]],'#f3b67968')
for(let j=0;j<12;j++){let u=j/12;face([[-5,3.12+2.48*u,s*4.6*(1-u)],[5,3.12+2.48*u,s*4.6*(1-u)],[5,3.16+2.48*u,s*4.6*(1-u)],[-5,3.16+2.48*u,s*4.6*(1-u)]],'#49201670')}
wall(-5,5,5.55,5.74,'#79351e',0)}
function avatar(x,y,k,a,front,say){
let {cloth,skin,scarf,spec,grey,hat,i}=style(a.i),hair=grey?'#a59886':'#29201c',s=a.stride
c.save();c.translate(x,y);c.scale(k/200,k/200);c.lineCap='round'
oval(0,0,51,7,'#16231550')
c.translate(0,-2*sin(2*t+i)-4*abs(s))
for(let j of [-1,1]){let xx=j*13,h=j*s*16;line(xx,-86,xx-h*.4,-47+h*.42,21,'#28363b');line(xx-h*.4,-47+h*.42,xx,-11+Math.min(0,h),17,'#334044');oval(xx,-7+Math.min(0,h),10,6,'#291f19')}
if(scarf)poly([[-22,-112],[22,-112],[34,-42],[-34,-42]],'#513d44')
for(let j of [-1,1]){let h=s*j*11-(say&&j>0?26+5*sin(t*6):0)
line(j*25,-137,j*33,-107,16,cloth);line(j*33,-109,j*(35-h*.45),-79+h*1.6,11,skin);oval(j*(35-h*.45),-77+h*1.6,7,10,skin)}
let g=grad(-28,0,29,0,'#0006','#fff1','#0005')
for(let m of [cloth,g]){c.fillStyle=m;c.beginPath();c.moveTo(-23,-84);c.quadraticCurveTo(-27,-117,-28,-139);c.quadraticCurveTo(0,-155,28,-139);c.lineTo(23,-84);c.fill()}
if(!front&&i<0){line(-22,-134,-16,-110,7,'#67482b');line(22,-134,16,-110,7,'#67482b');c.fillStyle='#27443c';c.beginPath();c.roundRect(-22,-139,44,49,8);c.fill();c.fillStyle='#52644e';c.fillRect(-18,-119,36,22);c.fillStyle='#cb9045';c.fillRect(-5,-117,10,6)}
else{for(let j=0;j<4;j++)oval(0,-133+11*j,1,1,'#f2ce86')}
line(0,-153,0,-145,16,skin)
c.translate(0,-167);c.rotate(.033*sin(t*1.6+i))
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
oval(0,10,4.8,say?1+2.2*abs(sin(t*12)):.67,'#6a2d26')
if(!hat&&!scarf)oval(-5,-15,12,5.7,hair,-.3)
if(scarf){oval(6,-16,16,7,cloth,.5);oval(-12,-12,11,5,cloth,-.9)}}
if(hat)poly([[-18,-10],[-17,-26],[17,-26],[18,-10]],'#211f22')
c.restore()}
return f=>{
W=f.W;H=f.H;t=f.t;F=H*1.02;Y=.382*H
if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
let a=f.focus?0:f.yaw
U=cos(a);V=sin(a);X=f.focus?f.focus.x:f.p.x-4.65*V;Z=f.focus?f.focus.z+5:f.p.z+4.65*U
c.fillStyle=grad(0,0,0,Y,'#599dc7','#a5d5e2','#ffedc3');c.fillRect(0,0,W,H)
let sx=W*.72-sin(a)*F
c.shadowColor='#ffdd92';c.shadowBlur=44;oval(sx,Y*.41,26,26,'#fffae5');c.shadowBlur=0
for(let j=0;j<3;j++){let arr=[[0,Y+3]]
for(let x=0;x<W+12;x+=10){let b=a+Math.atan((x-W/2)/F)
arr.push([x,Y-H*(.06+.048*(2-j)+.055*sin(b*7+j*5)+.02*sin(b*15)+.009*sin(b*53)+.004*sin(b*141))])}arr.push([W,Y+3]);poly(arr,['#8facac','#749997','#557961'][j])}
c.fillStyle=grad(0,Y,0,H,'#849444','#7b9b38','#55782e');c.fillRect(0,Y,W,H)
for(let j=-48;j<=48;j+=24){floor(j,0,2.1,72,'#c4a474');floor(0,j,72,2.1,'#c4a474');floor(j,0,.7,72,'#b4976944')}
let list=[]
for(let q of plots){let {x,z,home}=q,d=pt(x,z)[1];if(d< -12)continue
if(home){floor(x+1,z+1,6,4.7,'#29280b52');list.push([d,()=>house(q)])}
else {for(let i=-9;i<=9;i+=.46)floor(x,z+i,8.86,.15,(i*5|0)%2?'#aec644':'#ced15c');floor(x-9.3,z,.37,9.2,'#90b6af')}}
c.fillStyle=tile;c.fillRect(0,Y,W,H)
for(let q of trees){let {x,z,h,palm}=q,b=pt(x,z),d=b[1];if(d<.7||abs(b[0])>d*W/F*.5+5)continue
let [u,v]=proj(b,0),k=F*h/d
list.push([d,()=>{oval(u+k*.12,v,k*.4,k*.064,'#2725194d');c.drawImage((palm?palms:broad)[Math.floor(h)%3],u-.45*k,v-k,k*.9,k)}])}
if(!f.focus)for(let q of f.actors){let b=pt(q.x,q.z),d=b[1];if(d<.7||d>60)continue
let [x,y]=proj(b,0)
list.push([d,()=>avatar(x,y,F/d*2,q,q.i>=0,false)])}
list.sort((a,b)=>b[0]-a[0]).forEach(([d,paint])=>{c.globalAlpha=Math.max(.35,1-Math.max(d-14,0)/95);paint()});c.globalAlpha=1
if(f.focus){let wide=W>800,k=wide?Math.min(H*1.52,W*.87):H*.61;avatar(W*(wide?.25:.5),k+H*(wide?.11:.02),k,f.focus,true,f.say)}
}}
