import * as T from '../../three.module.min.js'
import {styleOf,styles} from './Nusantara.js'
const {sin,cos,PI,abs}=Math
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const regions=['Jawa Tengah','Sumatera Barat','Toraja','Sumatera Utara','Sumatera Selatan','Sumba']
export function approach(q){
 const a=(abs(q.x)>abs(q.z)?-Math.sign(q.x)*.5:q.z>0?1:0)*PI
 const x=clamp(q.x+8.64*sin(a),-58.2,58.2),z=clamp(q.z+8.64*cos(a),-58.2,58.2)
 return {x,z,yaw:Math.atan2(q.x-x,z-q.z)}
}
export function entranceAt(houses,p){
 return houses.find(q=>{
  const a=approach(q)
  return Math.hypot(a.x-p.x,a.z-p.z)<3.25
 })
}
const files=new Map()
function load(file){
 if(!files.has(file))files.set(file,new Promise((resolve,reject)=>{
  const img=new Image();img.onload=()=>resolve(img);img.onerror=e=>{files.delete(file);reject(e)}
  img.src=new URL(file,import.meta.url).href
 }))
 return files.get(file)
}
export function preload(){return Promise.all(['./ruang.webp','./jendela.webp','./bahan.webp'].map(load))}
function swatch(img,col,row,n,m,night=false){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d'),w=img.width/n,h=img.height/m
 ctx.drawImage(img,col*w+5,row*h+5,w-10,h-10,0,0,512,512)
 if(night){ctx.fillStyle='rgba(14,22,45,.65)';ctx.fillRect(0,0,512,512)}
 return canvas
}
const woodColors=[0xffdeaf,0xe0a782,0xd7a68c,0xd8b695,0xe09b78,0xffebbc]
const textiles=[0x996633,0x7d201a,0xac4830,0x303741,0x992520,0x344b66]
export function interior(q,night,images,hardware){
 const k=styleOf(q),[atlas,view,old]=images
 const art=[0,1,2,3].map(i=>swatch(atlas,i%2,i>>1,2,2))
 art.push(swatch(view,k%3,Math.floor(k/3),3,2,night),swatch(old,1,1,2,2))
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.055,36)
 const materials=new Map(),resources=new Set(),obstacles=[],faces=[]
 const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry()
 const amber=woodColors[k],cloth=textiles[k],post=k===5?0x855534:0x503020
 const style=k===5?1:k===0?3:5,wall=k===5?1:0
 const w=[5.25,5.65,4.12,4.44,5.38,4.94][k],d=4.15,H=[3.55,3.3,3.7,3.65,3.3,3.1][k]
 const pos={x:0,z:d+1.25,yaw:0,pitch:-.12},door=[],cache=[]
 function material(index,color){
  const key=index+'/'+color
  if(materials.has(key))return materials.get(key)
  let map=null
  if(index>=0){
   if(!cache[index]){
    map=new T.CanvasTexture(art[index]);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    cache[index]=map
   }
   map=cache[index]
  }
  const m=new T.MeshStandardMaterial({map,color,roughness:index===0?.53:.87,bumpMap:index===4?null:map,bumpScale:index===3?.038:.012})
  if(index===4||index===-2){m.emissive.setHex(color);m.emissiveMap=map;m.emissiveIntensity=index===-2?1.6:night?.1:.38}
  materials.set(key,m);return m
 }
 function object(geo,x,y,z,a,b,c,index,color,rot=0,parent=scene){
  const o=new T.Mesh(geo,material(index,color))
  o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.y=rot
  o.castShadow=index!==-2&&geo!==plane;o.receiveShadow=true
  parent.add(o);resources.add(geo)
  if(!hardware)faces.push({o,index,color})
  return o
 }
 function box(x,y,z,a,b,c,index=-1,color=post,solid=false,rot=0,parent){
  if(solid)obstacles.push([x,z,a*.5+.24,c*.5+.24])
  return object(cube,x,y,z,a,b,c,index,color,rot,parent)
 }
 function panel(x,y,z,a,b,rot,index,color=0xffffff){
  return object(plane,x,y,z,a,b,1,index,color,rot)
 }
 function carpet(x,z,a,b,index,color=0xffffff,y=.018){
  const o=panel(x,y,z,a,b,0,index,color);o.rotation.x=-PI/2;return o
 }
 // Short carved sections preserve the scale of the relief along a beam.
 function rail(x,y,z,len,height,along){
  const n=Math.ceil(len/1.6)
  for(let j=0;j<n;j++){
   const off=len*((j+.5)/n-.5)
   box(x+(along?0:off),y,z+(along?off:0),along?.15:len/n,height,along?len/n:.15,style,amber)
  }
 }
 // Individual floor bays keep the grain at a consistent scale.
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  const x=(i-1.5)*w/2,z=(j-1)*2*d/3

  const ceiling=panel(x,H+.38,z,w/2+.002,2*d/3+.002,0,1,0xa3835a)
  ceiling.rotation.x=PI/2
 }
 for(const s of [-1,1]){
  for(let j=-1;j<=1;j++){
   const x=j*2*w/3
   if(s===1&&j===0)continue
   const feature=s<0&&j===0
   panel(x,H/2,s*d,2*w/3+.005,H+.04,s<0?0:PI,feature?4:wall,feature?0xffffff:amber)
  }
  for(let j=-1;j<=1;j++){
   const window=j===0||(s<0&&j===1)
   panel(s*w,H/2,j*2*d/3,2*d/3+.002,H,-s*PI/2,window?4:wall,window?0xffffff:amber)
  }
  for(let j=0;j<=3;j++){
   box(s*(w-.06),H*.5,(j-1.5)*d/1.5,.17,H+.15,.17)
   box((j-1.5)*w/1.5,H*.5,s*(d-.06),.19,H+.13,.17)
  }
  for(const y of [.13,H-.17]){
   rail(0,y,s*(d-.04),w*2,.22,false)
   rail(s*(w-.04),y,0,d*2,.22,true)
  }
  box(s*(w/3+1)/2,1.32,d,w/3-1,2.64,.12,wall,amber)
  box(s*1.02,1.36,d,.16,2.72,.27,3,amber)
  // Two hinged leaves on the street side. The center stays clear.
  const hinge=new T.Group();scene.add(hinge);hinge.position.set(s,0,d);door.push(hinge)
  box(-s*.5,1.26,0,.995,2.52,.09,0,amber,false,0,hinge)
  for(const y of [.65,1.87])box(-s*.5,y,0,.8,1.02,.123,3,amber,false,0,hinge)
  box(-s*.89,1.18,0,.05,.28,.24,-1,0xb28c40,false,0,hinge)
  box(0,H+.13,s*d,2*w,.52,.22)
  box(s*w,H+.13,0,.22,.52,d*2)
 }
 box(0,(H+2.54)/2,d,2*w/3,H-2.54,.18,style,amber)
 box(0,2.57,d,2.4,.18,.3,3,amber)
 box(0,-.1,d+.95,4,.19,2,0,amber)
 for(let i=-2;i<=2;i++)box(0,H+.14,i*1.87,w*2,.29,.16)
 for(let i=-3;i<=3;i++)box(i*w/3.2,H+.31,0,.1,.14,d*2)
 // Pillars and pierced screens separate the reception room from the rear bays.
 const posts=[2.15,2.85,2,2.42,2.6,2.13][k]
 for(let s of [-1,1]){
  for(const z of [-1.42,1.88]){
   box(s*posts,H/2,z,.22,H+.16,.22,0,0x9c7359,true)
   for(const y of [.2,H-.29])box(s*posts,y,z,.31,.34,.31,style,amber)
  }
  const gap=[1.52,1.28,1.2,1.15,1.42,1.27][k]
  if(k!==0)box(s*(w+gap)/2,1.18,-1.45,w-gap,2.36,.115,wall,amber,true)
  if(k!==0)box(s*(w+gap)/2,2.59,-1.45,w-gap,.46,.16,style,amber)
  if(k!==0)panel(s*(w+gap)/2,1.4,-1.38,1.03,1.7,0,2)
  box(s*posts,H-.02,0,.3,.29,d*2,style,amber)
 }
 rail(0,H-.31,-1.45,2*w,.26,false)
 const hand=k%2?1:-1
 const tx=hand*1.36,tz=.51
 carpet(tx,tz,2.21,2.38,2)
 box(tx,.5,tz,1.26,.105,.79,0,amber,true)
 for(let s of [-1,1]){
  for(let r of [-1,1])box(tx+s*.5,.23,tz+r*.29,.09,.48,.09)
  box(tx,.13,tz+s*.78,.83,.19,.46,1,cloth,true)
 }
 function vessel(x,y,z,r,h,color){

  const shape=[[0,0],[.65,0],[.94,.22],[1,.55],[.84,.73],[.43,.88],[.47,1],[.37,1],[.32,.84],[0,.82]]
  object(new T.LatheGeometry(shape.map(([a,b])=>new T.Vector2(a,b)),hardware?24:10),x,y,z,r,h,r,-1,color)
 }
 vessel(tx,.56,tz,.14,.26,0x46665e)
 for(let s of [-1,1])vessel(tx+.35*s,.56,tz,.074,.1,0xc7bfa3)
 // A low carved bench or a raised bamboo platform along the wall.
 if(k===1||k===4||k===5){
  const sx=hand*(w-.64)
  box(sx,.29,.68,1.02,.54,2.86,style,amber,true)
  carpet(sx,.68,.95,2.79,2,0xffffff,.57)
  for(const r of [-1,1])box(sx,.69,.68+r, .86,.23,.45,1,cloth)
 }else{
  for(let z of [-.6,1.27])vessel(hand*(w-.51),.01,z,.3,.78,0xac6e43)
  for(let z of [-.6,1.27])obstacles.push([hand*(w-.51),z,.54,.54])
 }
 // Sleeping alcove, chest and woven cover.
 const bx=-hand*(w-1.52)
 box(bx,.22,-2.82,2.38,.42,1.44,0,amber,true)
 box(bx,.52,-2.82,2.31,.2,1.42,1,0xffdfb0)
 carpet(bx,-2.82,2.32,1.43,2,0xffffff,.63)
 box(bx-hand*.82,.74,-2.82,.43,.2,1.12,1,0xfdebcf)
 const cx=hand*(w-1.01)
 box(cx,.47,-3,1.52,.91,.84,3,amber,true)
 box(cx,.97,-3,1.62,.11,.92,0,amber)
 vessel(cx,1.03,-3,.19,.54,0xb17c51)
 const sx=-hand*(w-.56)
 box(sx,.47,.52,.78,.92,2.09,0,amber,true)
 box(sx,.97,.52,.9,.12,2.2,3,amber)
 for(let j=-1;j<=1;j++)vessel(sx,1.04,.52+j*.6,.19,.44+.13*j, [0xbe8053,0x607062,0x995235][j+1])
 // Bake daylight from the shutters and contact shadows once per visit.
 const floor=document.createElement('canvas');floor.width=floor.height=1024
 const cg=floor.getContext('2d')
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)cg.drawImage(art[0],256*i,j*1024/3,257,343)
 const wash=cg.createRadialGradient(510,522,36,510,522,675)
 wash.addColorStop(0,night?'#ffb06238':'#35150016');wash.addColorStop(1,'#120600da')
 cg.fillStyle=wash;cg.fillRect(0,0,1024,1024)
 if(!night){
  cg.save();cg.globalCompositeOperation='screen';cg.filter='blur(7px)'
  for(const [x,z,dx,dz] of [[-w,0,4,1.6],[-w,2.77,3.3,.98],[0,-d,1.65,2.85],[w,0,-2.8,1.58]]){
   const X=512+x*512/w,Z=512+z*512/d
   const right=x===0?1:0
   for(let j=-2;j<=1;j++){
    const lo=j*40,hi=lo+35
    cg.fillStyle=x<0?'#ffda8c97':'#e6d49c65'
    cg.beginPath()
    for(const [u,v] of [[lo,.15],[hi,.15],[hi,1],[lo,1]])cg.lineTo(X+u*right+dx*512/w*v,Z+u*(1-right)+dz*512/d*v)
    cg.closePath();cg.fill()
   }
  }
  cg.restore()
 }
 cg.save();cg.filter='blur(17px)';cg.fillStyle='#190d04b0'
 for(const [x,z,a,b] of obstacles)cg.fillRect(512+(x-a+.12)*512/w,512+(z-b+.12)*512/d,(2*a-.24)*512/w,(2*b-.24)*512/d)
 cg.restore()
 art.push(floor)
 carpet(0,0,w*2,d*2,6,0xffffff,0)
 // Pendant and warm light near the carved ceiling.
 box(0,H-.26,0,.024,.87,.024)
 box(0,H-.81,0,.46,.38,.46,-2,0xffd081)
 for(let y of [H-1.02,H-.6])box(0,y,0,.51,.055,.51)
 for(let s of [-1,1])for(let r of [-1,1])box(.225*s,H-.81,.225*r,.038,.43,.038)
 const lamp=new T.PointLight(0xffbc76,night?22:8,11,1.7)
 lamp.position.set(0,H-1.17,0)
 const sun=new T.DirectionalLight(night?0xb6d2ff:0xffebc3,night?.43:2.1)
 sun.position.set(-4,5,-3);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-8,right:8,bottom:-7,top:7,near:.1,far:22})
 sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.02;sun.shadow.bias=-.0003
 scene.add(new T.HemisphereLight(night?0xaaaacf:0xfff4e6,0xd5ab8b,night?.88:1.65),lamp,sun,sun.target)
 scene.background=new T.Color(night?0x242732:0xc3b18b)
 const fallback=hardware?null:software(faces,art,night)
 let elapsed=0,distance=0,lastView=null
 function free(x,z){return abs(x)<w-.36&&abs(z)<d-.38&&!obstacles.some(([a,b,c,h])=>abs(x-a)<c&&abs(z-b)<h)}
 function tick(dt,{d:side,f,run},keys){
  elapsed+=dt
  const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)}
  door.forEach((o,i)=>o.rotation.y=(i?1:-1)*1.5*(smooth(elapsed/.68)-smooth((elapsed-1.54)/.58)))
  if(elapsed<1.55)pos.z=d+1.25-2.56*smooth((elapsed-.29)/1.26)
  else{
   pos.yaw+=((keys.z||0)-(keys.q||0))*dt*1.95
   const ds=dt*(run?3.7:2.33),x=pos.x+ds*(sin(pos.yaw)*f+cos(pos.yaw)*side),z=pos.z+ds*(-cos(pos.yaw)*f+sin(pos.yaw)*side)
   if(free(x,pos.z))pos.x=x
   if(free(pos.x,z))pos.z=z
   distance+=ds*Math.hypot(f,side)
  }
  cam.position.set(pos.x,1.54+.018*sin(distance*4),pos.z)
  cam.rotation.set(pos.pitch,-pos.yaw,0,'YXZ')
  return elapsed<1.55?'Masuk':pos.z< -1.49?'Ruang belakang':pos.z>2.65&&abs(pos.x)<1.25?'Pintu utama':'Ruang keluarga'
 }
 function render(renderer){
  cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?82:68;cam.updateProjectionMatrix()
  if(renderer)renderer.render(scene,cam)
  else{
   const signature=[innerWidth,innerHeight,pos.x,pos.z,pos.pitch,pos.yaw,door[0].rotation.y].join(',')
   if(signature!==lastView)fallback(cam)
   lastView=signature
  }
 }
 return {tick,render,free,pos,obstacles,name:styles[k],region:regions[k],
  look(x,y){pos.yaw-=x*.005;pos.pitch=clamp(pos.pitch+y*.004,-1.14,1.2)},
  dispose(){resources.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());cache.forEach(t=>t.dispose());sun.shadow.dispose()}}
}

// Perspective-correct textured rasterizer for browsers running the Canvas map.
function software(faces,images,night){
 const canvas=document.getElementById('world'),ctx=canvas.getContext('2d')
 const pixels=images.map(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data)
 let W,H,frame,zbuf
 const mv=new T.Matrix4(),pt=new T.Vector3()
 return cam=>{
  const scale=Math.min(1,700/Math.max(innerWidth,innerHeight))
  const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale)
  if(W!==w||H!==h){
   W=canvas.width=w;H=canvas.height=h;frame=ctx.createImageData(W,H);zbuf=new Float32Array(W*H)
  }
  zbuf.fill(0)
  const rgba=frame.data,f=H*.5/Math.tan(cam.fov*PI/360)
  new Uint32Array(rgba.buffer).fill(night?0xff312622:0xff7d9daa)
  cam.updateMatrixWorld()
  for(const {o,index,color} of faces){
   o.updateWorldMatrix(true,false);mv.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld)
   const {position:P,uv:U}=o.geometry.attributes,I=o.geometry.index.array
   const tex=pixels[index],size=images[index]?.width||0,light=index===-2?1:night?.65:.96
   const red=(color>>16)*light,green=((color>>8)&255)*light,blue=(color&255)*light
   const verts=[]
   for(let i=0;i<P.count;i++){
    pt.fromBufferAttribute(P,i).applyMatrix4(mv)
    verts.push([pt.x,pt.y,-pt.z,U.getX(i),1-U.getY(i)])
   }
   for(let i=0;i<I.length;i+=3){
    const tri=[verts[I[i]],verts[I[i+1]],verts[I[i+2]]],clip=[]
    for(let j=0;j<3;j++){
     const a=tri[j],b=tri[(j+1)%3]
     if(a[2]>=.055)clip.push(a)
     if((a[2]>=.055)!==(b[2]>=.055)){
      const g=(.055-a[2])/(b[2]-a[2])
      clip.push(a.map((x,n)=>x+(b[n]-x)*g))
     }
    }
    if(clip.length<3)continue
    let shade=1
    if(o.geometry.type!=='PlaneGeometry'){
     const n=P.count===24?Math.floor(I[i]/4):0
     if(P.count===24)shade=[.78,.93,1.09,.5,.94,.65][n]
     else shade=.82+.26*Math.sin(o.geometry.attributes.normal.getX(I[i])*1.8)
    }
    const screen=clip.map(([x,y,z,u,v])=>[W/2+f*x/z,H/2-f*y/z,1/z,u/z,v/z])
    for(let j=2;j<screen.length;j++){
     const A=screen[0],B=screen[j-1],C=screen[j]
     const ax=A[0],ay=A[1],bx=B[0],by=B[1],cx=C[0],cy=C[1]
     const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
     if(det>=-.001)continue
     const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)))
     const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)))
     for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const a=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/det
      if(a<-.00001)continue
      const b=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/det,c=1-a-b
      if(b<-.00001||c<-.00001)continue
      const depth=a*A[2]+b*B[2]+c*C[2],p=y*W+x
      if(depth<=zbuf[p])continue
      zbuf[p]=depth
      const g=p*4
      if(tex){
       const u=clamp((a*A[3]+b*B[3]+c*C[3])*(size-1)/depth,0,size-1)|0
       const v=clamp((a*A[4]+b*B[4]+c*C[4])*(size-1)/depth,0,size-1)|0
       const t=(size*v+u)*4
       rgba[g]=tex[t]*red*shade/255;rgba[g+1]=tex[t+1]*green*shade/255;rgba[g+2]=tex[t+2]*blue*shade/255
      }else{rgba[g]=red*shade;rgba[g+1]=green*shade;rgba[g+2]=blue*shade}
     }
    }
   }
  }
  ctx.putImageData(frame,0,0)
 }
}
