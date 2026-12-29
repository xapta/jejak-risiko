import * as T from './three.module.min.js'
const {PI,sin,cos,abs}=Math
const moods=[
 ['#5266b4','#ffb283','#f7d1ad'],['#267ace','#b3e7ff','#cce2eb'],['#1883ae','#d2f4dd','#c9e5cd'],['#6373bc','#ffb06d','#f8c898'],
 ['#3f85d1','#d3ecfb','#c6daed'],['#167fc7','#97e3f3','#b1dfe7'],['#319ad6','#ffdda6','#fbe2bf'],['#2588c8','#bfeee4','#bce4de'],
 ['#768cd4','#ffd7d8','#f7dae0'],['#484a9b','#ffb5a2','#e8c3ca'],['#488aba','#e5d6b7','#d3dded'],['#6b83d4','#ffddd2','#c7dcff']]
export function panorama(scene,i){
 const [upper,lower,mist]=moods[i],dusk=[0,3,9].includes(i)
 const uniforms={time:{value:0},night:{value:0},topSky:{value:new T.Color(upper)},lowSky:{value:new T.Color(lower)},alt:{value:dusk?.17:.38}}
 const dome=new T.Mesh(new T.SphereGeometry(1,32,18),new T.ShaderMaterial({
  depthWrite:false,side:T.BackSide,uniforms,
  vertexShader:`varying vec3 v;
  void main(){v=position; vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;}`,
  fragmentShader:`varying vec3 v;uniform vec3 topSky,lowSky;uniform float time,night,alt;
  float H(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float N(vec2 x){vec2 p=floor(x),q=fract(x);q=q*q*(3.-2.*q);
   return mix(mix(H(p),H(p+vec2(1,0)),q.x),mix(H(p+vec2(0,1)),H(p+1.),q.x),q.y);}
  void main(){
   vec3 d=normalize(v);float h=max(0.,d.y);
   float f=smoothstep(-.018,.52,h);
   vec3 col=mix(lowSky,topSky,f);
   vec3 sun=normalize(vec3(-.49,alt,-.95));
   float a=max(dot(sun,d),0.);
   vec2 p=d.xz/(h+.062)*1.45+vec2(time*.013,.0);
   float n=.55*N(p)+.26*N(p*2.15)+.13*N(p*4.3)+.06*N(p*9.);
   float w=smoothstep(.47,.56,n)*smoothstep(.01,.22,h);
   vec3 cloud=mix(lowSky*.67+vec3(.18,.13,.16),vec3(1.,.99,.94),smoothstep(.48,.65,n));
   col=mix(col,cloud,w*.94);
   col+=vec3(1.,.64,.28)*(.54*pow(a,12.)+.48*pow(a,135.)+1.8*smoothstep(.9985,.9988,a));
   vec3 dark=mix(vec3(.055,.115,.205),vec3(.008,.016,.069),f)+vec3(.04,.03,.07)*w;
   dark+=vec3(.85,.93,1.)*(step(.9988,H(floor(d.xz/(h+.12)*380.)))*f+pow(a,120.)*.28+smoothstep(.9988,.999,a));
   gl_FragColor=vec4(mix(col,dark,night),1.);
   #include <colorspace_fragment>
  }`}))
 dome.frustumCulled=false;dome.renderOrder=-5;scene.add(dome)
 scene.fog=new T.FogExp2(mist,i===7?.0103:.0082)
 return (time,cam,night)=>{
  dome.position.copy(cam.position);uniforms.time.value=time;uniforms.night.value=night?1:0
  scene.fog.color.set(night?0x263c64:mist)
 }
}
// Satu geometri per kelompok untuk pepohonan, bunga dan rumput.
export function landscape(scene,site,city,block,orb,tube){
 const i=site?.i??10,clock={value:0},summer=i===8
 let seed=1979+i*313
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const meadow=[2,3,7,8].includes(i),urban=[0,1,3,4,5,6,9].includes(i)
 const obj=new T.Object3D(),col=new T.Color()
 function batch(geo,rows,wind=0,casts=false){
  if(!rows.length)return
  // Cull dense vegetation by neighborhood on the story map.
  if(!site && rows.length>500 && !rows.local){
   const regions=new Map()
   for(const row of rows){
    const key=Math.floor(row[0]/48)+','+Math.floor(row[2]/48)
    if(!regions.has(key))regions.set(key,[])
    regions.get(key).push(row)
   }
   for(const subset of regions.values()){
    subset.local=true
    batch(geo,subset,wind,casts)
   }
   return
  }
  let m=new T.MeshLambertMaterial({side:T.DoubleSide})
  if(wind){
   m.customProgramCacheKey=()=>String(wind)
   m.onBeforeCompile=s=>{
    s.uniforms.arunaClock=clock
    s.vertexShader='uniform float arunaClock;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec3 anch=instanceMatrix[3].xyz;
    float sway=sin(arunaClock*1.56+anch.x*.91+anch.z*.51)+.35*cos(3.*arunaClock+anch.z);
    transformed.x+=${wind.toFixed(3)}*sway*(position.y+.56);`)
   }
  }
  let a=new T.InstancedMesh(geo,m,rows.length)
  for(let j=0;j<rows.length;j++){
   let [x,y,z,w,h,d,c,ry=0,rz=0]=rows[j];obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,ry,rz)
   obj.updateMatrix();a.setMatrixAt(j,obj.matrix);a.setColorAt(j,col.set(c))
  }
  a.castShadow=casts;a.receiveShadow=true;scene.add(a);return a
 }
 let mountains=[],canopy=[],blossom=[],grass=[],shrubs=[],towers=[]
 // Relief en anneaux hors des chemins de jeu.
 for(let k=0;k<76;k++){
  const a=k*2.39996,r=(i===8?305:111)+random()*62,x=cos(a)*r,z=sin(a)*r
  let h=(urban?11:25)+random()*(i===7?56:35)
  if(i===5&&x>12)continue
  mountains.push([x,-4,z,18+random()*23,h,22+random()*16,['#457b86','#538c83','#4f7593','#546d82'][k%4],a,random()*.39-.19])
  if(urban&&k<50&&!(i===5&&x>32)){
   let l=80+random()*18,u=cos(a)*l,v=sin(a)*l,b=5+random()*(i===9?34:19),w=4+random()*8
   towers.push([u,b/2,v,w,b,w*.84,['#80989c','#93a4b2','#738994','#dbbc93'][k%4]])
   for(let q=2;q<b;q+=3.2)towers.push([u,q,v,w+.18,.69,w*.84+.18,'#4a6979'])
   towers.push([u,b+.44,v,w*.56,1,w*.52,'#eee0bb'])
  }
 }
 batch(new T.IcosahedronGeometry(1,1),mountains)
 batch(new T.BoxGeometry(),towers)
 const trees=site?site.groves:city.filter(a=>!a.palm)
 function field(x,z,spread,count,flowers){
  for(let k=0;k<count;k++){
   let theta=random()*6.28,l=random()*spread,X=x+l*cos(theta),Z=z+l*sin(theta),h=.09+.27*random()
   grass.push([X,h*.47+.014,Z,.13+random()*.14,h,.15,['#4f963a','#68b142','#92ca42','#9fce54'][k%4],theta,(random()-.5)*.46])
   if(flowers&&k%6===0)blossom.push([X,h+.014,Z,.073,.051,.072,summer?'#ffc1cd':['#fff1b8','#ffb038','#f69472'][k%3+Math.floor(k/6)%3]])
  }
 }
 for(const {x,z,h,pink} of trees){
  const colors=pink?['#b65c82','#e4839c','#ffadb4','#ffcac7']:['#215c4b','#368350','#71ae42','#a0c940']
  if(site)for(let s=0;s<3;s++){
   const a=2.094*s+x
   tube('#6f4434',x+.8*cos(a),h*.54,z-.8*sin(a),.18,h*.49,.18,null,0,a,-.65)
  }
  for(let j=0;j<19;j++){
   let a=j*2.4+x,k=j/19,r=h*(.36-.28*k),w=h*(.18+.11*random())
   const X=x+r*cos(a),Z=z+r*sin(a),Y=h*(.63+.37*k)+random()*.3
   canopy.push([X,Y,Z,w,w*.57,w*.93,colors[Math.floor(4*k)],a,.28*sin(j)])
   for(let b=0;b<(site?7:3);b++){
    let angle=2.4*b
    shrubs.push([X+w*cos(angle)*.9,Y+w*(random()-.5)*.72,Z+w*sin(angle)*.9,.38,.24,.31,colors[Math.min(3,Math.floor(4*k+random()*.7))],angle,.42])
   }
  }
  field(x,z,2,site?64:32,true)
 }
 if(meadow)for(let j=0;j<130;j++){
  let x=(random()-.5)*114,z=(random()-.5)*114
  if(i===3&&(abs(x)>26||abs(z)>26||abs(x)<4||abs(z)<4))continue
  if(i===7&&abs(x-site.bend(z))<6)continue
  if(i!==3&&(abs(x%24)<4||abs(z%24)<4))continue
  field(x,z,1.42,48,true)
 }
 if(i===3){
  for(let j=0;j<460;j++){
   let a=j*2.4,d=4+random()*10
   shrubs.push([d*cos(a),17.1-.41*d+random()*2,d*sin(a),1.6,.94,1.48,['#498746','#719e37','#387340'][j%3],a,.38])
  }
 }
 batch(new T.IcosahedronGeometry(1,1),canopy,.031,true)
 batch(new T.IcosahedronGeometry(1,0),shrubs,.12)
 batch(new T.IcosahedronGeometry(1,0),blossom,.22)
 const blades=new T.BufferGeometry()
 blades.setAttribute('position',new T.Float32BufferAttribute([-.4,-.5,0,.05,-.5,0,.49,.62,0,.3,-.5,.25,.3,-.5,-.25,-.3,.46,.05,-.12,-.5,.21,-.12,-.5,-.21,-.41,.34,.1],3))
 blades.computeVertexNormals();batch(blades,grass,.42)
 // Lampion dan lengkung kayu penanda koridor pejalan kaki.
 if(site){
  const metal='#254662',warm='#e2ad56',lights=new T.MeshBasicMaterial({color:summer?'#fff0e1':'#ffe39a'})
  let cols=['#157499','#993a32','#366450','#7d3827','#215476','#1e5768','#ae4723','#804c29','#ad4968','#235073']
  const trim=cols[i]
  for(let s of [-1,1]){
   const x=s*54
   for(let a of [-1,1]){
    block(x,2.71,a*3.12,.78,5.45,.28,trim)
    for(let h of [.5,1.36,4.46,5.04])block(x,h,a*3.1,.96,.1,.77,warm)
    tube(metal,x,4.58,a*2.32,.048,1.19,.048)
    orb(lights,x,3.98,a*2.32,.23,.345,.23)
    for(let h of [3.68,4.29])tube(trim,x,h,a*2.32,.25,.09,.25)
   }
   for(let k=-7;k<=7;k++){
    let y=5.38+k*k*.012
    block(x,y,k*.52,1.42,.22,.55,metal)
    block(x,y-.14,k*.52,1.46,.061,.55,warm)
   }
   block(x,5.16,0,1.1,.79,.79,warm,null,PI/4)
  }
  if(i===6||i===3||i===8)for(let s of [-1,1])for(let k=0;k<44;k++){
   let u=-44+2*k,h=5+.48*cos(u*.53),z=s*(i===3?29:3.4)
   block(u,h,z,2.11,.04,.04,'#45302b',null,0,0,-.24*sin(u*.53))
   if(k%2===0){orb(lights,u,h-.3,z,.18,.27,.18);tube(trim,u,h-.56,z,.15,.12,.15)}
  }
 }
 // Serbuk sari atau bunga berputar di sekitar kamera.
 const total=summer?172:meadow?94:48,petals=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:summer?0xffa7bd:0xffeb9d,transparent:true,opacity:summer?.85:.59,depthWrite:false}),total)
 petals.frustumCulled=false;scene.add(petals)
 return (t,cam,off)=>{
  clock.value=t
  petals.visible=!off&&cam.position.y<18
  if(!petals.visible)return
  for(let j=0;j<total;j++){
   const a=j*2.399963,size=summer?.042:.019,b=j*.287
   obj.position.set(cam.position.x+sin(a+t*.09)*(2+j%13),cam.position.y+((b*15-t*.63)%10+10)%10-2.2,cam.position.z+cos(a+t*.08)*(2+j%12))
   obj.rotation.set(a+t,b+t*.59,cos(t+b));obj.scale.set(size,size*.19,size*.62);obj.updateMatrix();petals.setMatrixAt(j,obj.matrix)
  }
  petals.instanceMatrix.needsUpdate=true
 }
}
