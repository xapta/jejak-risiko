import * as T from '../../three.module.min.js'
export const styles=['Joglo','Rumah Gadang','Tongkonan','Rumah Bolon','Rumah Limas','Uma Mbatangu']
export function styleOf(q){
 const col=(q.x+60)/24,row=(q.z+60)/24
 return (col+row*5+1)%6
}
export function atlas(){
 const image=new Image(),faces=[]
 image.onload=()=>{
  for(let i=0;i<6;i++){
   const c=document.createElement('canvas');c.width=c.height=512
   const g=c.getContext('2d')
   g.drawImage(image,i%3*512,i<3?0:512,512,512,0,0,512,512)
   const pixels=g.getImageData(0,0,512,512),p=pixels.data
   for(let k=0;k<p.length;k+=4){
    const key=Math.min(p[k+1],p[k+2])-p[k]
    if(key>29)p[k+3]=Math.max(0,255-3*(key-29))
   }
   g.putImageData(pixels,0,0);faces.push(c)
  }
 }
 image.src=new URL('./rumah.webp',import.meta.url).href
 return faces
}

// Build one set of geometry per roof type. All copies share textures and vertex buffers.
export function kampung(scene,plots){
 let dead=false
 const maps=['#956044','#a45e3b','#503d32','#913d23'].map(color=>{
  let c=document.createElement('canvas');c.width=c.height=512
  const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,512,512)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
  return t
 })
 const image=new Image()
 image.onload=()=>{
  if(dead)return
  maps.forEach((t,i)=>{
   const g=t.image.getContext('2d'),r=image.width/2
   g.drawImage(image,(i%2)*r+5,(i>>1)*r+5,r-10,r-10,0,0,512,512)
   t.needsUpdate=true
  })
 }
 image.src=new URL('./bahan.webp',import.meta.url).href
 const mats=maps.map((map,i)=>new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:[.036,.12,.08,.035][i],roughness:[.72,.83,.98,.55][i],vertexColors:true,side:T.DoubleSide}))
 mats.push(new T.MeshStandardMaterial({vertexColors:true,roughness:.78,side:T.DoubleSide}))
 const panes=new T.MeshStandardMaterial({color:0x192329,emissive:0xffa54e,roughness:.24,side:T.DoubleSide})
 mats.push(panes)
 const detail=new Image()
 const panels=[2,3].map(i=>{
  const c=document.createElement('canvas');c.width=c.height=512
  const g=c.getContext('2d');g.fillStyle='#683624';g.fillRect(0,0,512,512)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats.push(new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.045,roughness:.7,side:T.DoubleSide}))
  return {map,g}
 })
 detail.onload=()=>{
  if(dead)return
  const rectangles=[[1147,63,277,212],[81,567,345,249]]
  panels.forEach(({map,g},i)=>{g.drawImage(detail,...rectangles[i],0,0,512,512);map.needsUpdate=true})
 }
 detail.src=new URL('./rumah.webp',import.meta.url).href
 for(let k=0;k<6;k++){
  const homes=plots.filter(q=>q.home&&styleOf(q)===k)
  if(!homes.length)continue
  const chunks=mats.map(()=>({p:[],c:[],uv:[]}))
  function face(m,points,tint=0xffffff,u=1,v=1){
   const a=chunks[m],c=new T.Color(tint)
   const tex=[[0,0],[u,0],[points.length===3?u*.5:u,v],[0,v]]
   for(const j of (points.length===3?[0,1,2]:[0,1,2,0,2,3])){
    a.p.push(...points[j]);a.c.push(c.r,c.g,c.b);a.uv.push(...tex[j])
   }
  }
  function box(x,y,z,w,h,d,m=4,tint=0x47271a){
   const p=(a,b,c)=>[x+a*w*.5,y+b*h*.5,z+c*d*.5]
   for(const s of [-1,1]){
    face(m,[p(-s,-1,s),p(s,-1,s),p(s,1,s),p(-s,1,s)],tint,Math.max(1,w/(m===3?2.6:5)),m===3?.36:1)
    face(m,[p(s,-1,s),p(s,-1,-s),p(s,1,-s),p(s,1,s)],tint,Math.max(1,d/(m===3?2.6:5)),m===3?.36:1)
    face(m,[p(-1,s,s),p(1,s,s),p(1,s,-s),p(-1,s,-s)],tint)
   }
  }
  function beam(a,b,w,col){
   const from=new T.Vector3(...a),to=new T.Vector3(...b),axis=to.clone().sub(from).normalize()
   const u=axis.clone().cross(Math.abs(axis.y)>.95?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize().multiplyScalar(w*.5)
   const v=axis.clone().cross(u)
   const ring=[u,v,u.clone().negate(),v.clone().negate(),u]
   for(let j=0;j<4;j++)face(4,[from.clone().add(ring[j]),to.clone().add(ring[j]),to.clone().add(ring[j+1]),from.clone().add(ring[j+1])].map(x=>x.toArray()),col)
  }
  const wood=[0x63351c,0x60271b,0x442116,0x391f1b,0x492a20,0x543722][k]
  const trim=[0xba8746,0xe2a744,0xb44624,0xf2dfad,0xe7af4f,0xbe9962][k]
  const deck=[.53,1.42,1.88,1.57,1.02,1.27][k],e=deck+3.22
  const half=[5.45,5.95,4.25,4.68,5.7,5.12][k],carved=[1,2,3].includes(k)
  const step=Math.ceil(deck/.19),depth=2/step
  // Stone plinths, stilt frame and a shaded veranda.
  for(let x=-2;x<=2;x++)for(let z of [-5.3,-1,2.9,4.45]){
   const a=x*half*.48
   box(a,.17,z,.53,.34,.54,4,0x766757)
   box(a,deck/2,z,.3,deck,.3,4,wood)
  }
  // Braces and stair nosings.
  for(let x of [-1,1])for(const z of [-5.3,4.45]){
   beam([x*half*.96,.28,z],[x*half*.6,deck-.08,z],.14,wood)
   beam([x*half*.48,.28,z],[x*half*.86,deck-.08,z],.14,wood)
  }
  box(0,deck-.15,-.53,half*2+.42,.28,10.72,0,0x93634e)
  box(0,deck+1.53,-1.22,half*2,3.08,8.45,0,carved?0xb98975:0xdfcbb2)
  for(let j=0;j<step;j++){
   const y=deck*(j+1)/step
   box(0,y-.024,6.78-j*depth,2.25,.045,.055,4,0x9b7354)
   box(0,y-.09,6.77-(j+.5)*depth,2.2,.18,depth+.018,0,0xc6a482)
  }
  for(let s of [-1,1]){
   beam([s*.99,.18,6.72],[s*.99,deck,4.73],.22,wood)
   if(step>=5){
    beam([s*1.13,.92,6.7],[s*1.13,deck+.83,4.65],.13,trim)
    box(s*1.13,.54,6.64,.15,1,.15,4,wood)
   }
  }
  const top=e-.32
  for(const sign of [-1,1]){
   const x=sign*(half-.09)
   for(let j=0;j<=6;j++){
    const z=-5.32+j*1.37
    box(x,deck+1.53,z,.26,3.1,.18,4,wood)
    if(j%2)box(sign*(half+.015),deck+1.64,z,.08,1.28,1.09,5)
   }
   for(const y of [deck+.32,top-.18])box(sign*(half+.05),y,-1.23,.105,.36,8.55,3,0xffffff)
  }
  for(const sign of [-1,1]){
   const z=sign===1?3.03:-5.47
   for(let i=-2;i<=2;i++){
    const x=i*half*.39,door=!i,w=door?1.63:1.23,b=deck+(door?0:.83),h=door?2.44:1.54
    box(x,b+h/2,z,w+.18,h+.16,.15,4,wood)
    box(x,b+h/2,z+sign*.092,w,h,.06,door?0:5,0xa57245)
    for(const a of [-1,1]){
     box(x+a*(w/2+.04),b+h/2,z+sign*.15,.075,h+.08,.09,4,trim)
     if(door)box(x+a*.12,b+1,z+sign*.18,.055,.3,.07,4,trim)
    }
    box(x,b+h/2,z+sign*.15,.064,h,.08,4,wood)
    if(!door)for(let j of [.25,.75])box(x,b+h*j,z+sign*.14,w,.046,.08,4,wood)
    else for(const a of [-.39,.39])box(x+a,b+1.7,z+sign*.14,.59,1,.04,3,0xffffff)
   }
   for(const y of [top-.12,deck+.41])for(const s of [-1,1])
    box(s*(half+1)*.5,y,z+sign*.075,half-1,.43,.09,3,0xffffff)
  }
  for(let s of [-1,1]){
   for(let x of [1.17,(half+1.17)*.5,half]){
    box(x*s,deck+1.53,4.56,.21,3.15,.21,4,wood)
    for(let y of [.16,2.75])box(x*s,deck+y,4.56,.27,.19,.27,4,trim)
    for(let j of [-1,1])beam([x*s,deck+2.24,4.56],[x*s+j*.67,e-.18,4.56],.13,wood)
   }
   for(let x=1.35;x<half;x+=.235)box(s*x,deck+.42,4.57,.076,.84,.078,4,wood)
   box(s*(half+1.16)*.5,deck+.85,4.57,half-1.16,.12,.17,4,trim)
  }
  if(k===1||k===4){
   // Carved apron beneath the veranda handrail.
   for(let sign of [-1,1])box(sign*(half+1.18)/2,deck+.42,4.6,half-1.18,.64,.115,3,0xffffff)
  }
  box(0,e-.29,-.3,half*2+.64,.42,10.64,3,0xffffff)
  box(0,e-.06,-.3,half*2+.89,.17,10.88,4,wood)
  // Pitched and hipped roof courses, with separate ridge caps.
  function hip(y,w,d,Y,W,D,m){
   for(let s of [-1,1]){
    face(m,[[-w,y,s*d],[w,y,s*d],[W,Y,s*D],[-W,Y,s*D]],0xffffff,3,1.45)
    face(m,[[s*w,y,-d],[s*w,y,d],[s*W,Y,D],[s*W,Y,-D]],0xf4e5d5,3,1.45)
    for(let t of [-1,1])beam([s*w,y,t*d],[s*W,Y,t*D],.19,m===2?wood:0x703624)
   }
   box(0,y-.09,0,w*2,.19,d*2,4,wood)
   box(0,Y,0,W*2+.22,.18,D*2+.16,4,wood)
  }
  if(k===0||k===4||k===5){
   const m=k===5?2:1,a=k===4?3.88:3.27,b=k===4?3.35:2.84
   hip(e,6.94,6.65,e+1.46,a,b,m)
   box(0,e+1.65,0,2*a,.48,2*b,3,0xffffff)
   hip(e+1.82,a+.39,b+.36,e+(k===5?7.7:k===4?3.55:4.52),k===5?.93:1.66,.09,m)
   for(let s of [-1,1]){
    const y=e+(k===5?7.7:k===4?3.55:4.52)
    beam([s*1.1,y,0],[s*1.92,y+.46,0],.14,trim)
    if(k!==5)for(let j of [-1,1])beam([s*6.58,e+.1,j*6.31],[s*7.05,e+.44,j*6.79],.13,trim)
   }
  }else{
   // A saddle runs along the length of a Tongkonan or a Bolon.
   // A Gadang has several upward peaks along the long front.
   const minang=k===1,span=minang?7.18:7.32,side=minang?6.35:half+1.06
   const N=minang?72:32
   function shape(t,s,r){
    const peak=minang?3.15*Math.pow(1-Math.abs(Math.sin((t+1)*Math.PI*1.5)),2):Math.pow(Math.abs(t),3)*(k===2?4.25:1.92)
    const y=e+(.015+peak*(minang?.04:.12))*(1-r)+r*((k===2?3.8:k===3?4.32:2.55)+peak)
    const along=t*span*(.91+.09*r),across=side*(1-r)*s
    return minang?[along,y,across]:[across,y,along]
   }
   for(let s of [-1,1]){
    for(let i=0;i<N;i++){
     const t=2*i/N-1,u=2*(i+1)/N-1
     const A=shape(t,s,0),B=shape(u,s,0),C=shape(u,s,1),D=shape(t,s,1)
     face(2,[A,B,C,D],k===1?0x99999a:0xded0bd,1/10,1.6)
     const q=chunks[2].uv
     for(let j=q.length-12;j<q.length;j+=2)q[j]+=i/10
     beam(A,B,.17,wood)
     const lower=p=>[p[0],e-.14,p[2]]
     face(0,[lower(A),lower(B),B,A],0x744730,.13,.35)
     if(!(i%2))beam(lower(A),A,.095,trim)
     if(s===1)beam(C,D,.19,0x452618)
     if(i%3===0)beam(A,D,.075,0x5a3923)
     if(minang&&i%24===0&&s===1)beam(D,[D[0]+t*.25,D[1]+.66,D[2]],.135,wood)
    }
    const a=shape(s,-1,0),b=shape(s,1,0),c=shape(s,1,1)
    face(minang?3:k===2?6:7,[a,b,c],0xffffff,1,1)
    face(0,[[a[0],e-.1,a[2]],[b[0],e-.1,b[2]],b,a],0x935134,2,.2)
    for(let p of [a,b]){
     beam(p,c,.32,wood)
     beam(p.map((v,j)=>v+(j===1?.11:0)),c.map((v,j)=>v+(j===1?.11:0)),.09,trim)
    }
    if(minang&&s===1)beam(c,[c[0]+.25,c[1]+.66,c[2]],.135,wood)
    const base=minang?[s*6.66,e,0]:[0,e,s*6.66]
    beam(base,c,.22,trim)
    if(!minang)for(let j=1;j<=3;j++){
     const mix=p=>p.map((v,i)=>v+(c[i]-v)*j/5)
     beam(mix(a),mix(b),.085,wood)
    }
    if(k===2){
     for(const x of [-1.22,1.22])box(x,(e+1.14)/2,s*6.37,.24,e+1.14,.28,4,wood)
     box(0,e+.76,s*6.37,2.78,.23,.29,4,wood)
     for(let j=0;j<8;j++)for(let h of [-1,1])
      beam([0,e-.43+j*.35,s*6.65],[h*(.31+j*.036),e-.22+j*.35,s*6.74],.105,0xf4d397)
    }
   }
  }
  for(let i=0;i<chunks.length;i++){
   const {p,c,uv}=chunks[i];if(!p.length)continue
   const geo=new T.BufferGeometry()
   for(let [key,arr,n] of [['position',p,3],['color',c,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(arr,n))
   geo.computeVertexNormals()
   const group=new T.InstancedMesh(geo,mats[i],homes.length)
   homes.forEach(({x,z},id)=>{
    const matrix=new T.Matrix4().makeRotationY((Math.abs(x)>Math.abs(z)?-Math.sign(x)*.5:z>0?1:0)*Math.PI)
    matrix.setPosition(x,0,z);group.setMatrixAt(id,matrix)
    group.setColorAt(id,new T.Color().setScalar(.8+((x+60)/24%3)*.1))
   })
   group.receiveShadow=group.castShadow=true
   scene.add(group)
  }
 }
 return {light(night){panes.emissiveIntensity=night?1.32:.025},dispose(){dead=true;image.onload=detail.onload=null}}
}
