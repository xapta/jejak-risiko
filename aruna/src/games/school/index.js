import * as T from '../../../three.module.min.js'
import {traveller,motion,outfitFor} from '../../../cakrawala.js'
const V=(...v)=>new T.Vector3(...v),ink=0x153e4a,wood=0xae683c,cream=0xffeacc,gold=0xffb953
const lecture=[
 ['Prinsip','Nilai bagi mahasiswa','Manajemen risiko membantu kita menciptakan dan melindungi nilai. Misalnya, kampus ingin 95 persen beasiswa cair tepat waktu. Libatkan mahasiswa dan bagian keuangan agar kita memahami hambatan dari kedua sisi.'],
 ['Kerangka','Siapa bertanggung jawab?','Pimpinan menetapkan sasaran dan menyediakan sumber daya. Kepala layanan beasiswa bertanggung jawab atas risiko keterlambatan. Tim verifikasi memeriksa berkas. Tanggung jawab ini perlu masuk ke pekerjaan sehari-hari.'],
 ['Proses','Sebab, peristiwa, dampak','Tentukan lingkup, konteks, dan kriteria lebih dulu. Jika portal sering terputus, verifikasi bisa terlambat sehingga mahasiswa kesulitan membayar biaya kuliah. Perkirakan kemungkinan dan dampaknya, lalu bandingkan dengan kriteria untuk menentukan prioritas.'],
 ['Perlakuan','Pantau dan perbaiki','Siapkan jalur cadangan yang aman, tetapkan penanggung jawab dan tenggat, lalu pantau persentase pencairan tepat waktu. Catat dan laporkan hasilnya. Komunikasi dan konsultasi berlangsung sepanjang proses.']
]
const task=[
 ['Sasaran','Apa ukuran keberhasilan layanan?',1,['Kami menargetkan lebih banyak rapat koordinasi.','Kami menargetkan minimal 95% beasiswa cair tepat waktu.','Kami ingin semua mahasiswa merasa terbantu.'],'Bedakan kegiatan dan hasil. Sasaran perlu ukuran dan batas waktu yang jelas.'],
 ['Identifikasi','Apa risiko dari gangguan portal?',0,['Portal terputus bisa menunda verifikasi sehingga mahasiswa terlambat menerima dana.','Risikonya adalah kampus membutuhkan komputer baru.','Portal harus selalu aktif.'],'Jelaskan hubungan sebab, peristiwa yang mungkin terjadi, dan dampaknya terhadap sasaran.'],
 ['Evaluasi','Simulasi kelas memakai skor kemungkinan × dampak. Kemungkinan 3, dampak 4. Skor 10 ke atas diprioritaskan. Apa kesimpulanmu?',2,['Skornya 7 dan cukup dicatat.','Skornya 12 tetapi belum prioritas.','Skornya 12 sehingga penanganan perlu diprioritaskan.'],'Kalikan kedua nilai, lalu bandingkan dengan ambang prioritas simulasi.'],
 ['Tindakan','Apa usulanmu untuk kepala layanan?',1,['Kami akan menunggu laporan akhir tahun sebelum bertindak.','Kepala layanan menguji jalur cadangan sebelum pencairan dan memantau ketepatan waktu setiap pekan.','Kami menghapus verifikasi agar semua pembayaran lebih cepat.'],'Usulkan tindakan yang menjaga kontrol, dengan penanggung jawab, tenggat, dan cara memantau hasil.']
]
function box(parent,c,x,y,z,w,h,d){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}))
 m.position.set(x,y,z);parent.add(m);return m
}
function board(parent,x,y,z,w,h,bg){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*h/w)
 const ctx=cv.getContext('2d'),map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));mesh.position.set(x,y,z);parent.add(mesh)
 return (...lines)=>{
  ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,cv.height)
  const step=cv.height/lines.length
  ctx.textAlign='center';ctx.textBaseline='middle'
  lines.forEach((s,i)=>{ctx.font='bold '+Math.floor(step*.62)+'px sans-serif';ctx.fillStyle=i?'#fff6df':'#ffda83';ctx.fillText(s,512,(i+.52)*step,940)})
  map.needsUpdate=true
 }
}
export function entrance(parent,x,z,title){
 const root=new T.Group();parent.add(root);root.position.set(x,0,z)
 box(root,ink,0,1.47,0,4.3,2.94,.12)
 board(root,0,3.37,.12,5.2,.78,'#123c49')(title)
 const leaves=[]
 for(const s of [-1,1]){
  box(root,cream,s*1.55,1.45,.13,.22,2.9,.3)
  const hinge=new T.Group();root.add(hinge);hinge.position.set(s*1.43,0,.16)
  box(hinge,wood,-s*.71,1.425,0,1.42,2.85,.13)
  box(hinge,0x85c9ce,-s*.71,1.99,.08,1.12,1.26,.04)
  box(hinge,gold,-s*1.24,1.17,.13,.075,.48,.085)
  leaves.push([hinge,s])
 }
 return {root,open(u){root.children[0].visible=u===0;for(const [h,s] of leaves)h.rotation.y=-s*u*1.55}}
}
export function classroom(exit){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(53,1,.04,70)
 scene.background=new T.Color(0xb9e5fb)
 scene.add(new T.HemisphereLight(0xfff9ed,0xffdec8,2.2))
 const sun=new T.DirectionalLight(0xfff6df,1.95);sun.position.set(-5,8,5);scene.add(sun)
 const school=entrance(scene,0,9,'SEKOLAH MERDEKA'),room=entrance(scene,0,5,'RUANG  02    /    MANAJEMEN RISIKO')
 for(const [door,z] of [[school,9],[room,5]]){
  for(const s of [-1,1])box(door.root,cream,s*4.73,2.3,-.11,6.5,4.6,.18)
  box(door.root,cream,0,3.77,-.11,3,1.66,.18)
  box(door.root,ink,0,4,.12,11,.13,.65)
 }
 box(scene,0xd3b187,0,-.1,4,16,.2,21)
 box(scene,cream,0,2.3,-6,14,4.6,.2)
 box(scene,0xf9eedd,0,4.7,1.5,14,.2,15)
 for(let i=-5;i<=8;i++)box(scene,0xb29674,0,.003,i,14,.005,.017)
 for(const s of [-1,1]){
  box(scene,0xe8ddc6,s*6.9,2.3,1.5,.2,4.6,15)
  for(let z=-4;z<=8;z+=3){
   box(scene,ink,s*6.76,2.3,z,.1,2.56,2.62)
   for(let a of [-1,1])box(scene,0x8bd2e4,s*6.68,2.3,z+a*.63,.1,2.4,1.16)
   box(scene,0xfffcdd,s*2.5,4.55,z,2.8,.1,.38)
  }
 }
 box(scene,wood,0,2.35,-5.83,7.8,2.79,.18)
 const slide=board(scene,0,2.35,-5.72,7.6,2.6,'#123c40')
 slide('BAB II    /    SEKOLAH MERDEKA','Manajemen Risiko')
 box(scene,ink,3.42,.56,-4,1,.99,.7);box(scene,wood,3.42,1.09,-4,1.16,.1,.84)
 const student=traveller(scene,window.aruna?.appearance||outfitFor(-1,{}))
 const prof=traveller(scene,{...outfitFor(2,{grey:true,spec:true}),shirt:'#1b4861'})
 const peers=[]
 for(let z of [-1.2,1.1,3.35])for(let x of [-4.2,-2,2,4.2]){
  box(scene,wood,x,.76,z-.55,1.83,.09,.73)
  for(let s of [-1,1])box(scene,ink,x+s*.76,.38,z-.55,.08,.76,.55)
  box(scene,0x19716d,x,.46,z,.65,.08,.59);box(scene,0x19716d,x,.76,z+.29,.65,.64,.08)
  box(scene,ink,x,.22,z,.42,.43,.42);box(scene,0xfff8e6,x,.82,z-.57,.42,.03,.31)
  if(x===2&&z===1.1)continue
  const rig=traveller(scene,{...outfitFor(peers.length+1,{}),back:0})
  motion(rig,{x,z,r:Math.PI,e:'sit'},0);peers.push(rig)
 }
 const ui=document.createElement('div');ui.id='classroom'
 ui.innerHTML=`<style>
 body.inClass> :not(#classroom):not(#world){visibility:hidden!important}
 #classroom{position:fixed;inset:0;z-index:2147483646;pointer-events:auto;background:linear-gradient(#06202e55,transparent 24%,transparent 60%,#061c2c77);font:15px/1.4 system-ui;color:#fff}
 #classroom nav{display:flex;justify-content:space-between;padding:12px}
 #classroom button{font:700 14px/1.35 system-ui;padding:10px 14px;min-height:44px;border:1px solid #9ed0d355;border-radius:13px;color:white;background:#163848f5;cursor:pointer}
 #classroom article{position:absolute;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(640px,94vw);max-height:53dvh;overflow:auto;touch-action:pan-y;background:#082336f5;border:1px solid #92d6c966;border-radius:21px;padding:16px;box-shadow:0 12px 30px #04182740}
 #classroom article:empty{display:none}
 #classroom small{color:#ffda8e;letter-spacing:1.1px;font-weight:bold}
 #classroom p{margin:7px 0}
 #classroom article button{margin:5px 6px 0 0}
 #classroom button.primary{background:#8ff1d6;color:#0c3242}
 #classroom button.answer{width:100%;text-align:left;touch-action:pan-y}
 @media(max-height:520px) and (orientation:landscape){#classroom article{left:auto;right:10px;transform:none;width:43%;max-height:76dvh;font-size:14px}}
 </style><nav><button id="soundClass">Suara aktif</button><button id="leaveClass">Keluar sekolah</button></nav><article></article>`
 document.body.append(ui);document.body.classList.add('inClass')
 const panel=ui.querySelector('article'),sound=ui.querySelector('#soundClass')
 let state='gate',age=0,time=0,speaker='',line='',voice=null,audio=!!window.speechSynthesis&&!!window.SpeechSynthesisUtterance
 let answers=[],errors=new Set(),closed=false
 const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)}
 function stop(){if(voice){voice=null;window.speechSynthesis.cancel()}}
 function read(){
  stop();if(!audio||!line)return
  const u=new SpeechSynthesisUtterance(line);u.lang='id-ID';u.rate=.97
  const voices=speechSynthesis.getVoices().filter(v=>/^id/i.test(v.lang))
  if(voices.length)u.voice=voices[speaker==='student'?1:0]||voices[0]
  voice=u;u.onend=()=>{if(voice===u)voice=null}
  u.onerror=()=>{if(voice===u){voice=null;sound.textContent='Coba suara lagi';audio=false}}
  speechSynthesis.speak(u)
 }
 if(!audio){sound.textContent='Mode teks';sound.disabled=true}
 sound.onclick=()=>{audio=!audio;sound.textContent=audio?'Suara aktif':'Suara mati';read()}
 function show(title,text,who=''){
  panel.replaceChildren()
  for(const [tag,value] of [['small',title],['p',text]]){
   const el=document.createElement(tag);el.textContent=value;panel.append(el)
  }
  speaker=who;line=who?text:'';read()
 }
 function button(label,fn,cls='primary'){
  const b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=fn;panel.append(b)
 }
 function change(next){stop();line='';state=next;age=0;panel.replaceChildren()}
 function close(){
  if(closed)return
  closed=true;stop();window.removeEventListener('keydown',keyboard,true);ui.remove();document.body.classList.remove('inClass')
  const used=new Set()
  scene.traverse(m=>{if(m.geometry)used.add(m.geometry);if(m.material){used.add(m.material);if(m.material.map)used.add(m.material.map)}})
  used.forEach(m=>m.dispose());exit()
 }
 function keyboard(e){
  e.stopImmediatePropagation()
  if(e.key==='Escape')close()
  if(e.key.toLowerCase()==='e'&&!e.repeat)panel.querySelector('.primary')?.click()
 }
 window.addEventListener('keydown',keyboard,true);ui.querySelector('#leaveClass').onclick=close
 function lesson(i){
  change('lecture');const [topic,heading,body]=lecture[i]
  slide('0'+(i+1)+'   /   '+topic.toUpperCase(),heading)
  show('DOSEN  ·  PAK ARIF     /     '+(i+1)+' DARI 4',body,'prof')
  button(i===3?'Susun presentasi':'Lanjut',()=>i===3?prepare(0):lesson(i+1))
  button('Dengarkan ulang',read,'')
  if(i)button('Sebelumnya',()=>lesson(i-1),'')
 }
 function prepare(i,hint=false){
  change('prepare')
  const [title,q,ok,options,feedback]=task[i]
  slide('TUGAS   /   LAYANAN BEASISWA',title)
  show('SUSUN SLIDE '+(i+1)+' / 4    ·    '+title.toUpperCase(),hint?feedback+' Coba lagi. '+q:q,hint?'prof':'')
  options.forEach((a,j)=>button(a,()=>{
   if(j!==ok){errors.add(i);prepare(i,true);return}
   answers[i]=a
   if(i<3)return prepare(i+1)
   show('EMPAT SLIDE SIAP','Silakan maju dan paparkan hasil analisismu di depan kelas.','prof')
   button('Maju ke depan kelas',()=>change('walk'))
  },'answer'))
 }
 function present(i){
  change('present')
  slide('0'+(i+1)+'    /    '+task[i][0].toUpperCase(),['95% tepat waktu','Gangguan portal','3 × 4 = 12','Uji jalur cadangan'][i])
  show('PRESENTASI ANDA    /    '+(i+1)+' DARI 4',answers[i],'student')
  button(i<3?'Slide berikutnya':'Selesaikan presentasi',()=>i<3?present(i+1):finish())
  button('Ulangi',read,'')
 }
 function finish(){
  change('done');slide('PRESENTASI SELESAI','Layanan beasiswa')
  let note=''
  try{localStorage.setItem('aruna.school.v1','done')}catch{note=' Status tidak tersimpan di perangkat.'}
  show('UMPAN BALIK DOSEN   ·   '+(4-errors.size)+'/4 TEPAT PADA PERCOBAAN PERTAMA',
   'Kamu sudah menghubungkan sasaran, risiko, dan tindakan. '+(errors.size?'Tinjau lagi bagian '+[...errors].map(i=>task[i][0]).join(', ')+'. ':'Semua pilihan awalmu tepat. ')+'Setelah jalur cadangan diuji, bandingkan ketepatan pencairan dengan target 95%.'+note,'prof')
  button('Kembali ke halaman sekolah',close)
  button('Ulangi tugas',()=>{errors.clear();answers=[];prepare(0)},'')
 }
 show('BAB II   /   SEKOLAH MERDEKA','Kuliah manajemen risiko dan presentasi kasus layanan beasiswa.')
 button('Buka pintu sekolah',()=>change('enter'))
 return (renderer,dt)=>{
  time+=dt;age+=dt
  let x=0,z=11.3,r=Math.PI,sit=false,walk=false
  let target=V(0,1.35,9),eye=V(0,2.25,14.4)
  const portrait=innerWidth<innerHeight
  if(state==='enter'){
   school.open(ease(age/.85));z-=4.42*ease((age-.55)/2)
   walk=age>.55;eye.z=z+3.1;target.z=z-1.9
   if(age>2.55){
    change('hall');show('LORONG   /   RUANG 02','Pak Arif sudah menunggu di ruang kuliah.')
    button('Buka pintu kelas dan duduk',()=>change('seat'))
   }
  }else if(state==='hall'||state==='seat'){
   z=6.88;eye.z=9.98;target.z=5
   if(state==='seat'){
    room.open(ease(age/.85));z-=5.78*ease((age-.55)/2.75)
    x=2*ease((age-3.3)/1.1);walk=age>.55
    if(age>3.3)r=Math.PI/2
    eye.z=z+3.1;target.z=z-2;target.x=x
    if(age>4.4)lesson(0)
   }
  }else if(state!=='gate'){
   sit=true;x=2;z=1.1
   eye.set(-.45,1.94,portrait?.9:-.2);target.set(-1.18,1.35,-4.5)
   if(state==='walk'){
    sit=false;walk=true;x=2*(1-ease(age/1.1));z=1.1-4.77*ease((age-1.1)/2.35)
    r=age<1.1?-Math.PI/2:Math.PI*(1-ease((age-3.1)/.45))
    eye.set(0,2.38,z+3.15);target.set(x,1.25,z)
    if(age>=3.55)present(0)
   }
   if(state==='present'||state==='done'){
    sit=false;walk=false;x=0;z=-3.67;r=0
    eye.set(-.48,1.75,(portrait?.9:-.2)+(state==='present'?3.45*(1-ease(age/1.5)):0));target.set(state==='done'?-1.4:0,1.32,-4.3)
   }
  }
  school.root.visible=state==='gate'||state==='enter'&&z>8.1
  room.root.visible=state==='gate'||state==='enter'||state==='hall'||state==='seat'&&z>4.15
  motion(student,{x,z,r,e:sit?'sit':'',m:walk?1:0},time)
  motion(prof,{x:-1.92,z:-4.15,r:state==='present'?1.04:.28},time)
  const talking=speaker==='student'?student:prof
  if(voice||(!audio&&line&&age<line.length*.056)){
   talking.mouth.scale.y=.011+.007*Math.sin(time*20)
   talking.arms[0].arm.rotation.x=-.66+.19*Math.sin(time*4)
   talking.arms[0].elbow.rotation.x=-.6
  }
  cam.aspect=innerWidth/innerHeight;cam.fov=portrait?68:52;cam.clearViewOffset()
  cam.position.copy(eye);cam.lookAt(target)
  if(panel.childElementCount){
   const side=innerHeight<=520&&!portrait
   cam.setViewOffset(innerWidth,innerHeight,side?innerWidth*.21:0,side?0:Math.min(innerHeight*.21,panel.offsetHeight*.44),innerWidth,innerHeight)
  }
  cam.updateProjectionMatrix();renderer.render(scene,cam)
 }
}
