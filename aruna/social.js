import {airborne,drawCanopies} from './src/core/Drop.js'
import {shopInterior,zipCourse,glider,riders,figure,viewport,batch,stage,software} from './figures.js'
import {names,titles,games,costs,clamp,portals,dist} from './rules.js'
import * as T from './three.module.min.js'
export function social(api){
let offsetMs=0,pending,arenaVersion=0
const $=id=>document.getElementById(id)
let hub=false,ws,online=false,joining=false,me,room='ARUNA',profile={owns:[],badges:[],high:0,wins:0,coins:0},peers={},R={g:0,t:0},my,editing=false,viewing=false,view,preview,look=0,pitch=.49,zoom=8,jump=false,up=0,vy=0,last=0,ts=0,tagIndex=0,tags=[],muted=new Set(),whisper='',currentZone=-2,showBoard=false,drag,portal=-1
const base={skin:'#dc976b',shirt:'#086a78',pants:'#182340',shoes:'#302639',hair:0,face:0,back:1,trail:1,badge:0,name:'Ahmad'}
function read(k,d){try{return JSON.parse(localStorage.getItem('aruna.'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('aruna.'+k,JSON.stringify(v))}catch{}}
let past=[],guest=false,mainSecret,secret=read('identity','')
if(!secret){secret=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');save('identity',secret)}
mainSecret=secret
let outfit={...base,...read('outfit',{})},presets=read('presets',[]),draft=outfit
room=read('room',room)
const el=(tag,parent,text,cls)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;parent.append(e);return e}
const btn=(parent,label,fn,cls)=>{let b=el('button',parent,label,cls);b.onclick=fn;return b}
const row=p=>el('div',p,undefined,'row')
let canvas=el('canvas',document.body);canvas.id='plaza';canvas.hidden=true
let root=el('div',document.body);root.id='social'
root.innerHTML='<div id="tags"></div><div id="live" hidden></div><div id="dock" class="dock"></div><button hidden id="leap">↑ Lompat</button><div id="rankbox" class="window" hidden></div><div id="logbox" class="window" hidden><button class="close" id="endlog">×</button><h2 id="channel">Obrolan</h2><div id="log"></div><form id="sendchat"><input id="message" placeholder="Tulis pesan…" maxlength="140" autocomplete="off" required><button>Kirim</button></form></div><div id="sheet" class="window" hidden></div><div hidden id="pop"></div>'
let sheet=$('sheet'),dock=$('dock'),live=$('live'),rank=$('rankbox'),logbox=$('logbox'),pop=$('pop'),timer
let pic=el('canvas',sheet);pic.id='preview'
function toast(text){pop.textContent=text;pop.hidden=false;clearTimeout(timer);timer=setTimeout(()=>pop.hidden=true,3300)}
function close(){sheet.hidden=true;editing=viewing=false;api.release()}
function open(title,sub){
close();rank.hidden=logbox.hidden=true;sheet.replaceChildren();sheet.hidden=false
btn(sheet,'×',close,'close').ariaLabel='Tutup'
el('div',sheet,sub||'ARUNA  /  '+room,'eyebrow');el('h2',sheet,title);sheet.scrollTop=0}
function send(m){if(ws?.readyState===1)ws.send(JSON.stringify(m))}
function log(text,user='Aruna'){
let line=el('div',$('log'));el('b',line,new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+' '+user+'  ');line.append(document.createTextNode(text))
if($('log').childElementCount>55)$('log').firstChild.remove()
$('log').scrollTop=1e6}
function chat(id=''){
close();rank.hidden=true;whisper=id;logbox.hidden=false
$('channel').textContent=id?'Bisik · '+peers[id]?.o.name:'Ruang '+room
$('message').focus();$('log').scrollTop=1e6}
$('endlog').onclick=()=>{logbox.hidden=true;whisper=''}
$('sendchat').onsubmit=e=>{e.preventDefault();if(!online)return toast('Belum tersambung')
send({type:'chat',text:$('message').value,to:whisper});$('message').value=''}
function order(all=false){return Object.values(peers).sort((a,b)=>all?b.high-a.high||b.wins-a.wins:b.score-a.score||b.high-a.high)}
function board(){
rank.replaceChildren();btn(rank,'×',()=>rank.hidden=true,'close')
el('h2',rank,'Peringkat · '+room)
let bar=row(rank)
for(let [v,label] of [[false,'Ronde'],[true,'Sepanjang masa']])btn(bar,label,()=>{showBoard=v;board()},showBoard===v?'chosen':'')
if(showBoard){
el('p',rank,'Sepuluh rekor terbaik ruang '+room)
if(!past.length)el('p',rank,'Belum ada hasil. Mainkan satu ronde.')
past.forEach((p,i)=>el('div',rank,(i+1)+'. '+p.o.name+' · '+p.high+' poin','row'))
return}
el('p',rank,'Pemain daring · poin sekarang / rekor terbaik')
order(showBoard).forEach((p,i)=>{
let b=btn(rank,(i+1)+'. '+p.o.name,()=>person(p),'person')
el('span',b,(p.score||0)+' / '+p.high)})
}
// Ajakan dan permainan disinkronkan oleh World. Jam mengikuti paket posisi.
const duos=new Map(),pairBox=el('section',root,undefined,'window'),hands=['Batu','Kertas','Gunting']
pairBox.id='duet';pairBox.hidden=true;pairBox.ariaLabel='Interaksi berdua'
const actions={five:['Tos','Sambut dengan kilau emas'],dance:['Tari bersama','Gerakan serempak selama 8 detik'],suit:['Suit','Batu, kertas, gunting · raih 2 kemenangan'],ball:['Bola cahaya','Tangkap bergantian sampai 10 kali']}
const nowServer=()=>offsetMs?performance.now()+offsetMs:Date.now()
let duo=null,bar,desc,catchBtn,clockText,picks
function available(p){return p&&!p.play&&p.zone===currentZone&&p.zone>=-1&&!p.port&&!p.scene&&!(p.ride>=0)&&!(p.seat>=0)&&!(p.food>=0)&&!p.air}
function pairMenu(p){
 const near=my&&p.zone===my.zone?dist(my,p.x,p.z):Infinity
 const zone=p.zone===-1?'Plaza Awan':p.zone<0?'Peta bab':'Bab '+(p.zone+1)
 el('div',sheet,'MAIN BERDUA   /   '+zone+(near<Infinity?' · '+near.toFixed(1)+' m':''),'eyebrow')
 if(muted.has(p.id))return el('p',sheet,'Bunyikan pemain untuk bertukar ajakan.')
 if(duo)return el('p',sheet,'Selesaikan interaksi yang sedang aktif terlebih dahulu.')
 if(!available(my)||!available(p)||near>6||Math.abs(my.y-p.y)>=.6)return el('p',sheet,'Dekati teman hingga 6 m di area yang sama. Keduanya perlu berdiri di tanah dan sedang bebas.')
 const grid=el('div',sheet,undefined,'duoGrid')
 for(const [kind,[label,info]] of Object.entries(actions)){
  const b=btn(grid,label,()=>{close();send({type:'duo',op:'ask',to:p.id,kind});toast('Mengajak '+p.o.name+'…')})
  el('small',b,info)
 }
}
function respond(op,n){
 if(duo)send({type:'duo',op,id:duo.id,round:duo.round,n})
}
function receivePair(d){
 const i=d.ids.indexOf(me),other=peers[d.ids[1-i]]
 if(d.stage==='end'){
  duos.delete(d.id)
  if(duo?.id===d.id){duo=null;pairBox.hidden=true;toast(d.result)}
  return
 }
 if(d.ids.some(id=>muted.has(id))){
  if(i>=0)send({type:'duo',op:'stop',id:d.id})
  return
 }
 if(d.stage!=='ask')duos.set(d.id,d)
 if(i<0||!other)return
 if(d.stage==='ask'&&i===1&&(!api.free()&&!hub||!sheet.hidden&&!viewing)){
  send({type:'duo',op:'stop',id:d.id});return
 }
 if(d.stage==='ask'&&i===1&&viewing)close()
 duo=d;pop.hidden=true;pairBox.hidden=false;pairBox.replaceChildren()
 const title=el('div',pairBox,undefined,'duetTitle')
 el('b',title,actions[d.kind][0]+' · '+other.o.name)
 clockText=el('small',title)
 desc=el('div',pairBox,'','muted')
 bar=el('div',el('div',pairBox,undefined,'duetTrack'))
 const r=row(pairBox)
 catchBtn=picks=null
 if(d.stage==='ask'){
  desc.textContent=(i?'Mau ikut? ':'Menunggu jawaban · ')+actions[d.kind][1]
  if(i)btn(r,'Terima',()=>respond('yes'),'primary')
 }else if(d.kind==='suit'){
  const score=d.points[i]+' – '+d.points[1-i]
  if(d.stage==='show'){
   const a=d.reveal[i],b=d.reveal[1-i]
   desc.textContent=hands[a]+' vs '+hands[b]+' · '+(a===b?'Seri':(a-b+3)%3===1?'Menang':'Kalah')+' · '+score
  }else{
   desc.textContent='Ronde '+(d.round+1)+' · '+score+' · Pilih satu'
   picks=hands.map((name,n)=>btn(r,name,()=>respond('pick',n)))
  }
 }else if(d.kind==='ball'){
  desc.textContent=d.round+'/10 · '+(d.round%2===i?'Giliranmu! Tunggu warna emas.':'Giliran '+other.o.name)
  if(d.round%2===i)catchBtn=btn(r,'Tunggu…',()=>respond('catch'),'primary')
 }else desc.textContent=d.kind==='five'?'Angkat tangan!':'Ikuti irama bersama'
 btn(r,d.stage==='ask'?(i?'Tolak':'Batal'):'Akhiri',()=>respond('stop'))
 updatePair(true)
}
function updatePair(active){
 const now=nowServer()
 for(let [key,d] of duos)if(d.until+1500<now||d.ids.some(id=>!peers[id]))duos.delete(key)
 if(!duo)return
 const left=duo.until-now
 if(left< -1500||duo.ids.some(id=>!peers[id])){duo=null;pairBox.hidden=true;return}
 pairBox.hidden=!active||!sheet.hidden
 const wait=now<duo.at
 clockText.textContent=Math.max(0,Math.ceil(left/1000))+' dtk'
 bar.style.transform='scaleX('+clamp(left/(duo.until-duo.at),0,1)+')'
 if(picks)for(let b of picks)b.disabled=wait||duo.locked||left<=0
 if(catchBtn){
  const ready=left<=1050&&left>0
  catchBtn.disabled=!ready
  catchBtn.classList.toggle('goldCatch',ready)
  catchBtn.textContent=ready?'Tangkap!':'Tunggu…'
 }
}
function pairPose(q){
 for(const d of duos.values()){
  const i=d.ids.indexOf(q.id)
  if(i<0)continue
  const a=peers[d.ids[0]],b=peers[d.ids[1]],sec=(nowServer()-d.at)/1000
  if(!a||!b||sec<0||sec*1000>d.until-d.at||a.zone!==currentZone||b.zone!==currentZone)continue
  let dir=Math.atan2(b.x-a.x,b.z-a.z),x=(a.x+b.x)/2,z=(a.z+b.z)/2,y=(a.y+b.y)/2
  const v={...q,r:dir+i*Math.PI,duet:d.kind,beat:sec,side:i,m:0,stride:0,blend:0,e:'',air:false}
  if(d.kind==='five'){
   let approach=clamp(Math.min(sec,2.1-sec)/.54,0,1)
   approach=approach*approach*(3-2*approach)
   v.x+=(x+(i?1:-1)*Math.sin(dir)*.49-q.x)*approach
   v.z+=(z+(i?1:-1)*Math.cos(dir)*.49-q.z)*approach
   v.stride=Math.sin(sec*19)*Math.sin(approach*Math.PI)*.7
   v.e='wave'
   if(!i&&sec>.88&&sec<1.69)for(let k=0;k<14;k++){
    const t=sec-.88,h=k*2.4,l=.1+t*1.25,w=.09*(1-t/.85)
    add(x+Math.cos(h)*l,1.8+y+Math.sin(h)*l+.17,z+Math.sin(k)*l*.55,w,w*1.7,w,k%2?'#ffcc50':'#fff6bc',h,t*8,h)
   }
  }else if(d.kind==='dance'){
   v.e='dance';v.r=dir+Math.PI/2
   if(!i)for(let k=0;k<14;k++){
    const h=k*.449+sec*1.65,l=1.7+dist(a,b.x,b.z)*.5+.17*Math.sin(sec*6)
    add(x+Math.cos(h)*l,y+.13+.09*Math.sin(sec*6+k),z+Math.sin(h)*l,.12,.14,.12,k%2?'#72f6ef':'#ffc35f',h,.7,.2)
   }
  }else if(d.kind==='suit'){
   v.e=d.stage==='show'?'cheer':'wave'
   if(d.reveal)v.sign=hands[d.reveal[i]]
  }else if(d.kind==='ball'){
   const receiver=d.round%2===i
   v.e=receiver?'cheer':'wave'
   if(!i){
    const [from,to]=d.round%2?[a,b]:[b,a],t=clamp(sec*1000/(d.until-d.at-1050),0,1)
    const X=from.x+(to.x-from.x)*t,Z=from.z+(to.z-from.z)*t,Y=y+1.94+Math.sin(t*Math.PI)*1.32
    for(let k=0;k<4;k++)add(X,Y,Z,.27,.27,.27,t===1?'#ffd456':'#6dfbf5',sec*3,k*.68,k*.81)
    for(let k=0;k<9;k++)add(X+.28*Math.sin(k*2.4+sec*5),Y+.28*Math.cos(k*2.4+sec*5),Z+.18*Math.sin(k),.05,.05,.05,'#ffffea',k)
   }
  }
  return v
 }
 return q
}

function person(p){
if(p.id===me)return customize()
open(p.o.name,titles[p.o.badge]+' · '+p.high+' POIN · '+p.wins+' MENANG')
viewing=true;draft=p.o;sheet.append(pic)
pairMenu(p)
let r=row(sheet)
btn(r,'Sapa',()=>emote('wave',p.id))
btn(r,'Bisik',()=>chat(p.id))
btn(r,muted.has(p.id)?'Bunyikan':'Bisukan',()=>{if(muted.has(p.id))muted.delete(p.id);else{muted.add(p.id);p.bubble='';if(duo?.ids.includes(p.id))respond('stop');for(let [k,d] of duos)if(d.ids.includes(p.id))duos.delete(k)}person(p)})
}
function people(){
open('Pemain daring · '+Object.keys(peers).length)
el('p',sheet,'Pilih nama teman dalam jarak 6 m untuk tos, tari bersama, suit atau lempar tangkap bola cahaya.')
for(let p of order().sort((a,b)=>(a.zone===currentZone?0:1)-(b.zone===currentZone?0:1))){let b=btn(sheet,p.o.name+(p.id===me?' · Anda':''),()=>person(p),'person');el('span',b,(p.zone===-1?'Plaza':p.zone<0?'Peta':'Bab '+(p.zone+1))+(p!==my&&my&&my.zone===p.zone?' · '+dist(my,p.x,p.z).toFixed(1)+' m':''))}
let r=row(sheet),input=el('input',r);input.value=room;input.maxLength=16;input.ariaLabel='Kode ruang'
btn(r,'Pindah ruang',()=>connect(input.value,hub))
btn(sheet,'Keluar dari multiplayer',()=>{disconnect();close();if(hub)back();toast('Mode solo')})}
function emote(e,to){send({type:'emote',e,to});close()}
function gestures(){open('Ekspresi');let r=row(sheet)
;['Sapa','Tari','Sorak','Duduk'].forEach((s,i)=>btn(r,s,()=>emote(['wave','dance','cheer','sit'][i])))}
const slots={hair:['Rambut pendek','Topi','Headphone','Kupluk','Jambul','Plontos'],face:['Senyum','Kacamata','Gembira','Terkejut'],trail:['Tanpa efek','Percikan','Cincin neon','Debu bintang'],back:['Tanpa aksesori','Ransel','Sayap','Jubah','Jetpack','Kucing awan'],badge:titles}
function locked(k,i){return !!costs[k]?.[i]&&!profile.owns.includes(k+i)}
function customize(reuse=false){
if(!reuse)draft={...outfit}
open('Avatar saya','ARUNA   /   '+profile.coins+' KOIN  ·  '+profile.wins+' MENANG')
editing=true;sheet.append(pic)
let basics=row(sheet)
for(let [label,k] of [['Nama tampilan','name'],['Kode ruang','room']]){
let input=el('input',el('label',basics,label));input.maxLength=k==='name'?18:16;input.value=k==='name'?draft.name:room
input.oninput=()=>{if(k==='name')draft.name=input.value;else input.dataset.changed='1'}
if(k==='room')input.id='roomInput'}
if(!online){
let opt=el('label',sheet,undefined,'guest')
let toggle=el('input',opt);toggle.type='checkbox';toggle.checked=guest
toggle.onchange=()=>{guest=toggle.checked;secret=guest?Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join(''):mainSecret}
el('span',opt,'Tamu sementara · main di tab kedua tanpa menyimpan progres')}
let palette=row(sheet)
for(let [k,label] of Object.entries({skin:'Kulit',shirt:'Atasan',pants:'Celana',shoes:'Sepatu'})){
let input=el('input',el('label',palette,label));input.type='color';input.value=draft[k];input.oninput=()=>draft[k]=input.value}
let fields=el('div',sheet,undefined,'slots')
for(let [k,label] of Object.entries({hair:'Kepala',face:'Wajah',trail:'Aura',back:'Punggung',badge:'Gelar'})){
let select=el('select',el('label',fields,label))
slots[k].forEach((s,i)=>{let opt=el('option',select,s+(locked(k,i)?' · '+costs[k][i]+' koin':''));opt.value=i;opt.disabled=k==='badge'&&i>0&&!profile.badges.includes(i)})
select.value=draft[k];select.onchange=()=>{draft[k]=+select.value;refresh()}}
let shop=row(sheet)
function refresh(){shop.replaceChildren()
for(let k of ['trail','back'])if(locked(k,draft[k])){
let i=draft[k];btn(shop,'Buka '+slots[k][i]+' · '+costs[k][i]+' koin',()=>online&&profile.coins>=costs[k][i]?send({type:'buy',k,i}):toast('Selesaikan tantangan untuk mengumpulkan koin'))}}
refresh()
let pr=row(sheet)
for(let i=0;i<3;i++){let group=el('div',pr);btn(group,'Set '+(i+1),()=>{if(!presets[i])return toast('Simpan set terlebih dahulu');draft={...presets[i],name:draft.name};customize(true)})
btn(group,'Simpan',()=>{presets[i]={...draft};save('presets',presets);toast('Set '+(i+1)+' disimpan')})}
let actions=row(sheet)
function apply(plaza){
let name=draft.name.trim()
if(!name)return toast('Masukkan nama tampilan')
let code=roomCode($('roomInput').value)
outfit={...draft,name};if(!guest)save('outfit',outfit)
if(joining)return toast('Sedang menghubungkan…')
if(!online||code!==room)connect(code,plaza)
else{send({type:'outfit',o:outfit});close();if(plaza)enterHub()}}
btn(actions,online?'Terapkan':'Gabung & masuk plaza',()=>apply(!online||hub),'primary')
if(!hub)btn(actions,online?'Ke plaza':'Gabung di peta bab',()=>apply(online))
el('p',sheet,'Gunakan nama panggilan. Ruang dengan kode yang sama berbagi obrolan. Rekor terikat pada peramban. Nama dan avatar terbaik tampil di papan ruang. Kode ruang dapat dipakai siapa pun yang mengetahuinya.')}
function roomCode(v){return v.toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,16)||'ARUNA'}
function disconnect(){
arenaVersion=0
duos.clear();duo=null;pairBox.hidden=true
if(ws){ws.onclose=ws.onmessage=ws.onopen=null;ws.close();ws=null}
online=joining=false;my=null;peers={};R={g:0};currentZone=-2;logbox.hidden=rank.hidden=true;$('log').replaceChildren();hideTags();tools()}
function connect(code,plaza){
disconnect();room=roomCode(code);if(!guest)save('room',room);joining=true;toast('Menghubungkan ke '+room+'…')
ws=new WebSocket('wss://aruna-bersama.kingxapta.workers.dev/')
ws.onopen=()=>send({type:'join',room,secret,o:outfit})
ws.onclose=e=>{disconnect();if(hub)back();toast(e.reason||'Ruang tidak tersambung. Coba lagi melalui Avatar.')}
ws.onmessage=e=>{
let m=JSON.parse(e.data)
if(m.type==='duo'){
 if((window.park?.active||window.festival?.active)&&m.stage==='ask'){send({type:'duo',op:'stop',id:m.id});return}
 receivePair(m);return
}
if(m.type==='locked'&&duo?.id===m.id&&duo.round===m.round&&duo.stage==='play'){
 duo.locked=true;desc.textContent='Pilihan terkunci · Menunggu teman…';return
}
if(m.type==='arena'){window.festival?.syncState(m);return}
if(m.type==='hello'){arenaVersion=m.festival||0;me=m.id;profile=m.profile;if(!guest)save('profile',profile);online=true;joining=false;close();if(plaza)enterHub();else if(api.zone()<0)api.maps();tools();toast('Terhubung · '+room)}
if(m.type==='roster'){past=m.past||[];let next={}
for(let v of m.list)next[v.id]=Object.assign(peers[v.id]||{x:0,y:0,z:0,r:0,score:0,zone:-1},v)
peers=next;my=peers[me];tools()}
if(m.type==='profile'){profile=m.profile;if(!guest)save('profile',profile);if(editing)customize(true)}
if(m.type==='note'){log(m.text);toast(m.text)}
if(m.type==='chat'&&!muted.has(m.id)){let p=peers[m.id];log(m.text,m.name+(m.to?' → '+(peers[m.to]?.o.name||'bisik'):''))
if(p&&!m.to){p.bubble=m.text;p.until=Date.now()+4800}
if(logbox.hidden)toast((m.to?'Bisik · ':'')+m.name+' · '+m.text)}
if(m.type==='emote'&&peers[m.id]&&!muted.has(m.id)){let p=peers[m.id];p.e=m.e;p.exp=Date.now()+3500;if(m.to===me)toast(p.o.name+' menyapamu')}
if(m.type==='busy'&&api.action()?.seat===m.seat){api.stand();toast('Tempat ini sudah terisi')}
if(m.type==='gift')toast(m.from+' berbagi 1 porsi '+api.foodName(m.n))
if(m.type==='receipt'){
 profile.food=m.food
 if(pending&&pending.rev===m.rev&&pending.n===m.n){let cb=pending.cb;pending=null;cb(m.ok,m.customer)}}
if(m.type==='state'){
if(m.now){let diff=m.now-performance.now()-offsetMs;offsetMs+=Math.abs(diff)>500?diff:diff*.05}
let change=R.g!==m.round.g;R=m.round
for(let [id,zone,x,y,z,r,speed,score,falls,step,play,end,air,drop,ride=-1,seat=-1,food=-1,depart=0,port=0,scene=0,park=null] of m.rows){
let p=peers[id];if(!p)continue
if(change||p.zone!==zone||dist(p,x,z)>5||p.falls!==falls)Object.assign(p,{x,y,z,r})
Object.assign(p,{zone,park,ride,seat,food,depart,port,scene,X:x,Y:y,Z:z,R:r,m:speed,score,falls,step,play,end,air,drop})}
if(change){look=0;tools()}
if(!rank.hidden&&Date.now()-ts>700){ts=Date.now();board()}
}}
}
profile=read('profile',profile)
function back(){
hub=false;canvas.hidden=live.hidden=true;document.body.classList.remove('inPlaza');close();hideTags();api.maps();tools()}
function enterHub(){
api.endSpecial()
api.quitPort()
api.stand();api.exitRide()
api.close();api.release();hub=true;canvas.hidden=live.hidden=false;look=0;portal=-1
document.body.classList.add('inPlaza');tools()}
function start(g){
if(!online)return customize()
if(!hub)enterHub()
if(R.g)return toast('Ronde sedang berjalan')
if(currentZone!==-1){send({type:'zone',z:-1});currentZone=-1}
send({type:'start',g});close()}
const help=['Pilih gerbang atau buka Lomba.','Lompati 10 petak. Hindari palang merah, gunakan pelontar kuning.','Ambil kristal selama 75 detik. Lompat ke emas untuk nilai tiga kali lipat.','Hafalkan 6 warna, lalu injak berurutan. Lewati tengah untuk mengulang warna.','Tetap di dalam cincin bergerak yang makin kecil.']
function events(){
open('Pilih lomba','PLAZA AWAN   /   '+room)
for(let i=1;i<=4;i++){
btn(sheet,games[i],()=>start(i),'person');el('p',sheet,help[i])}
el('p',sheet,'Mulai serentak dalam 6 detik untuk semua pemain di plaza. Dapatkan 10 koin dan gelar saat menuntaskan lintasan, meraih 3 nilai kristal, menyelesaikan memori atau bertahan 10 detik. Menang melawan pemain lain memberi 10 koin tambahan.')}
function tools(){
dock.replaceChildren()
btn(dock,online?'Avatar':'Bersama',()=>customize())
if(!online)return
btn(dock,hub?'Peta bab':'Plaza',hub?back:enterHub)
if(hub)btn(dock,'Lomba',events)
btn(dock,'Chat',()=>logbox.hidden?chat():logbox.hidden=true)
btn(dock,'Duo · '+Object.keys(peers).length,people,'duoEntry').title='Daftar pemain dan aktivitas berdua'
btn(dock,'Skor',()=>{close();logbox.hidden=true;rank.hidden=!rank.hidden;if(!rank.hidden)board()})
btn(dock,'Emote',gestures)}
tools()
setInterval(()=>{if(online&&document.hidden)send({type:'input',scene:api.sceneMode(),park:window.park?.packet,port:api.port.mode,ride:api.ride(),seat:api.action()?.seat??-1,dx:0,dz:0,r:my?.r||0,x:api.p.x,z:api.p.z})},10000)
function hideTags(){for(let tag of tags)tag.hidden=true}
function label(project,x,y,z,text,p,click){
let [u,v,d]=project(x,y,z)
if(d<.2||d>40||u<0||v<0||u>innerWidth||v>innerHeight)return
let tag=tags[tagIndex]||(tags[tagIndex]=el('button',$('tags')))
tagIndex++;tag.hidden=false;tag.className='tag '+(!p?'portal':p===my?'mine':'')
tag.style.left=u+'px';tag.style.top=v+'px'
tag.onclick=click||(()=>person(p))
let bubble=p&&p.until>Date.now()?p.bubble:''
if(tag.dataset.last!==text+'|'+bubble){tag.textContent=text;if(bubble)el('span',tag,bubble);tag.dataset.last=text+'|'+bubble}}
let sails=[],boxes=[],visible=[],labels=[],hits=[],passengers=[],passengerTags=[]
function prepare(t,view){
 passengers=[];passengerTags=[]
 let groups=new Map(),camera
 const emit=(...a)=>passengers.push(a)
 if(api.sceneMode()===1){
  shopInterior(emit,12,api.zone()===3?-54:-14,t)
  return null
 }
 if(api.zone()===7)zipCourse(emit,api.zip()?.progress??-1,api.zip()?.hits||[])
 if(api.zone()===5)api.port.scenery((...a)=>passengers.push(a),api.p)
 const self=online&&my?my:{o:outfit,id:'local'}
 for(let p of online&&my?Object.values(peers):[self]){
  if(p!==self&&p.zone!==api.zone())continue
  const b=api.vehicle(p===self?api.ride():p.ride)
  if(!b)continue
  if(b.span)b.hidden=false
  if(!groups.has(b))groups.set(b,[])
  groups.get(b).push({o:p.o,self:p===self,peer:p,id:p.id})
 }
 for(let [b,group] of groups){
  group.sort((a,b)=>a.id.localeCompare(b.id))
  let local=group.some(q=>q.self)
  let scene=riders(b,group,t,local?view:0,innerWidth/innerHeight)
  if(local)camera=scene.camera
  passengers.push(...scene.boxes)
  if(online)passengerTags.push(...scene.labels)
 }
 return camera
}
const add=(...a)=>boxes.push(a)
function specialActor(p,self,t){
 const scene=self?api.sceneMode():p.scene
 if((api.sceneMode()===1)!==(scene===1))return true
 if(!scene)return false
 const q={...p,x:self?api.p.x:p.x,y:scene===1?80:self?api.p.y:p.y,z:self?api.p.z:p.z,r:self?Math.PI-api.yaw():p.r}
 if(self&&scene===1)Object.assign(q,api.walkingPose())
 if(scene===3)airborne(add,q,t,sails,self?api.drop():null)
 else if(scene===2)glider(add,q,t)
 else figure(add,q,t)
 if(online&&!self)labels.push([q.x,q.y+2.34,q.z,q.o.name,p])
 return true
}
function actFigure(q,a,t){
 const s=api.seatAt(a.seat)
 const actor={...q,r:s?.r??a.r,m:0,air:false,e:s?'sit':'',seat:!!s,food:a.food,y:s?s.h-.115:0,x:s?.x??q.x,z:s?.z??q.z}
 figure(add,actor,t)
 return actor
}
function collect(t,skip=false){
sails=[];boxes=[];visible=[];labels=[];hits=[]
if(!hub){
 boxes.push(...passengers);labels.push(...passengerTags)
 const a=api.action()
 if(api.sceneMode()&&(!online||!my))specialActor({o:outfit},true,t)
 if(api.port.mode&&!api.port.hideSelf&&(!online||!my))api.port.actor(add,{o:outfit,x:api.p.x,y:api.p.y,z:api.p.z,r:api.port.r,m:api.port.walk},api.port.mode)
 if(a&&a.seat<0&&(!online||!my))actFigure({o:outfit,x:api.p.x,z:api.p.z},a,t)
}
if(!online||!my)return
let g=hub&&my.play?R.g:0
if(hub){stage(add,g,R,t,my.drop)
if(!g){
(past.length?past:order(true).map(p=>({...p,bubble:''}))).slice(0,3).forEach((p,i)=>{
let q={...p,x:[0,-2.55,2.55][i],y:1.8-i*.44,z:-5,r:0,m:0,e:'',air:false}
figure(add,q,t,i===0&&!!R.champ);labels.push([q.x,q.y+2.45,-5,'#'+(i+1)+' '+p.o.name+' · '+p.high,p.id?p:null,p.id?null:()=>{showBoard=true;rank.hidden=false;board()}])})
portals.forEach((x,i)=>labels.push([x,3.45,-11,games[i+1],null,()=>start(i+1)]))
}}
for(let p of Object.values(peers)){
if((p===my?window.park?.active:p.park)||p.zone!==currentZone||hub&&p.play!==my.play||p===my&&skip&&!api.action()&&!api.sceneMode()||!hub&&p!==my&&!(p.ride>=0)&&Math.hypot(p.x-api.p.x,p.z-api.p.z)>(p.zone===5&&p.port?165:35))continue
if(!hub){
 if(specialActor(p,p===my,t))continue
 const id=p===my?api.ride():p.ride,b=api.vehicle(id)
 if(b)continue
 const port=p===my?api.port.mode:p.port
 if(port&&p.zone===5){
 if(p===my&&api.port.hideSelf)continue
 const q=p===my?{...p,x:api.p.x,y:api.p.y,z:api.p.z,r:api.port.r,m:port===1||port===3?api.port.walk:0}:{...p}
 api.port.actor(add,q,port);labels.push([q.x,q.y+2.28,q.z,p.o.name,p]);continue}
 const a=p===my?api.action():p.seat>=0||p.food>=0?p:null
 if(p===my&&a?.seat>=0)continue
 if(a){
 const q=actFigure(p===my?{...p,x:api.p.x,z:api.p.z}:p,a,t)
 labels.push([q.x,2.28,q.z,p.o.name,p]);visible.push([q,p]);continue
 }}
if(p.exp<Date.now()||p.m&&p.e==='sit')p.e=''
let q=p===my&&!hub?{...p,x:api.p.x,z:api.p.z,y:up,air:up>0,...api.walkingPose()}:p
q=pairPose(q)
figure(add,q,q.duet?q.beat:t,R.champ===p.id)
visible.push([q,p]);labels.push([q.x,q.y+2.37,q.z,(q.sign?q.sign+' · ':q.duet?'✦ ':'')+(R.champ===p.id?'♛ ':'')+p.o.name+(p.o.badge?' · '+titles[p.o.badge]:''),p])}
}
function mark(project){
tagIndex=0
for(let a of labels)label(project,...a)
for(let [q,p] of visible)if(p!==my){
let [x,y,d]=project(q.x,q.y,q.z),[,top]=project(q.x,q.y+2.1,q.z)
if(d>.3)hits.push({x,y,top,p,d})}
for(let i=tagIndex;i<tags.length;i++)tags[i].hidden=true}
function hud(){
if(!my)return
let g=my.play?R.g:0,m=Math.ceil(R.duration-R.t)
let msg=!g?(R.g?'Ronde berlangsung · '+m+' dtk lagi':help[0]):R.t<0?'Mulai dalam '+Math.ceil(-R.t)+' · '+help[g]:my.end?'Selesai · '+my.end.toFixed(2)+' dtk':g===1?Math.floor(my.step*10)+'% · '+R.t.toFixed(1)+' dtk · Jatuh '+my.falls:g===2?'Nilai kristal '+my.step:g===3?(R.t<5?'Ingat · '+(names[R.lit-1]||'Mulai!'):'Urutan '+my.step+'/6 · Salah '+my.falls):my.step?my.step+' detik aman':'Bergeraklah di dalam cincin untuk mulai mencetak poin'
live.textContent=games[g]+' · '+room+'   /   '+(g&&R.t>=0?m+' dtk · '+my.score+' poin':profile.coins+' koin')
el('div',live,msg,'muted')
if(!g&&!R.g)el('div',live,matchMedia('(pointer:coarse)').matches?'Geser layar untuk memutar kamera':'WASD · Spasi lompat · Shift lari · Geser kamera','muted')
if(g===3)el('div',live,'Kiri merah · Depan toska · Kanan kuning · Belakang ungu','muted')
if(!duo&&!g&&!R.g){let i=portals.findIndex(x=>dist(my,x,-11)<1.85)
if(i!==portal&&i>=0)events();portal=i}}
function leap(){if(hub)jump=true;else if(up===0)vy=8}
$('leap').onpointerdown=leap
window.addEventListener('keydown',e=>{
if(e.target.matches('input,select,textarea')||!sheet.hidden){if(e.key==='Escape'){close();logbox.hidden=true;e.target.blur()}e.stopImmediatePropagation();return}
if(!online||!api.free())return
if(e.code==='Space'&&!e.repeat)leap()
if(hub&&['e','m','r'].includes(e.key.toLowerCase())){e.stopImmediatePropagation();if(e.key.toLowerCase()==='m')back();else if(e.key.toLowerCase()==='e')events()}
},true)
for(let c of [canvas,$('world')]){
c.addEventListener('pointerdown',e=>{if(!online||window.festival?.active||window.park?.active)return;drag=[e.clientX,e.clientY,look,pitch];c.setPointerCapture(e.pointerId)})
c.addEventListener('pointermove',e=>{if(hub&&drag){look=drag[2]+(drag[0]-e.clientX)*.006;pitch=clamp(drag[3]+(e.clientY-drag[1])*.005,.14,1.22)}})
c.addEventListener('pointerup',e=>{
if(drag&&Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)<7){
let hit=hits.sort((a,b)=>a.d-b.d).find(a=>Math.abs(e.clientX-a.x)<Math.max(15,(a.y-a.top)*.3)&&e.clientY>=a.top&&e.clientY<=a.y)
if(hit)person(hit.p)}
drag=null})
c.addEventListener('wheel',e=>{if(!online||window.festival?.active||window.park?.active)return;if(hub)zoom=clamp(zoom+Math.sign(e.deltaY),4,15);else api.zoom=clamp((api.zoom||4.65)+Math.sign(e.deltaY)*.5,2.4,8)})}
let lastTick=performance.now(),hudTime=0
function tick(now){
let dt=Math.min(.1,(now-lastTick)/1000);lastTick=now
let active=hub||api.zone()>=0&&api.free()
updatePair(active)
dock.hidden=!active;$('leap').hidden=!online||!active||api.ride()>=0||!!api.action()
if(!active){hideTags();logbox.hidden=rank.hidden=true;hits=[]}
if(!sheet.hidden&&(editing||viewing)){
preview??=viewport(pic);let parts=[];figure((...v)=>parts.push(v),{x:0,y:0,z:0,r:Math.sin(now*.001)*1.55,o:draft,m:0,air:false},now*.001,false)
preview(parts,0,1,0,0,2.52,.15)}
if(!online)return
let zone=hub?-1:api.zone()>=0&& !api.atlas()?api.zone():-2
if(zone!==currentZone&&zone>=-2){currentZone=zone;send({type:'zone',z:zone});hideTags();up=vy=0}
for(let p of Object.values(peers))if(p.X!=null){
let a=1-Math.exp(-dt*18)
p.x+=(p.X-p.x)*a;p.y+=(p.Y-p.y)*a;p.z+=(p.Z-p.z)*a
p.r+=Math.atan2(Math.sin(p.R-p.r),Math.cos(p.R-p.r))*a}
let {f,d,run}=api.controls()
if(!active||!sheet.hidden||document.activeElement.tagName==='INPUT')f=d=0
if(!hub){vy-=20*dt;up=Math.max(0,up+vy*dt);if(!up)vy=0}
if(now-last>60||jump){
let dx=d*Math.cos(look)+f*Math.sin(look),dz=d*Math.sin(look)-f*Math.cos(look)
send(hub?{type:'input',scene:api.sceneMode(),dx,dz,r:f||d?Math.atan2(dx,dz):my?.R||0,j:jump,run}:{type:'input',scene:api.sceneMode(),park:window.park?.packet,port:api.port.mode,ride:api.ride(),seat:api.action()?.seat??-1,x:api.p.x,y:api.sceneMode()>=2||api.port.mode?api.p.y:up,z:api.p.z,r:api.drop()?Math.PI-api.yaw():api.port.mode?api.port.r:api.action()?.r??api.walkingPose().r,m:api.port.mode?Math.abs(api.port.walk):api.walkingPose().m})
jump=false;last=now}
if(hub&&my){
view??=viewport(canvas);collect(now*.001)
let g=my.play?R.g:0,high=g===3||g===4
let project=view(boxes,my.x,1.06+my.y*.55,my.z,look,high?zoom+2:zoom,high?Math.min(1.34,pitch+.47):pitch,!my.play)
if(project)mark(project)
if(now-hudTime>140){hudTime=now;hud()}}}
const apiView={prepare,notify:toast,
 parkPeers(){return online?Object.values(peers).filter(p=>p!==my&&p.zone===currentZone&&p.park).map(p=>[p.id,p]):[]},

 get roomName(){return room},
 get arenaReady(){return !!(online&&my&&arenaVersion===2&&!duo&&!hub)},
 arenaSend(m){
  if(m.op==='join'){
   send({type:'zone',z:api.zone()})
   send({type:'input',x:api.p.x,y:0,z:api.p.z,r:Math.PI-api.yaw(),m:0,scene:0,port:0,ride:-1,seat:-1})
  }
  send({...m,type:'arena'})
 },
 get appearance(){return online&&my?my.o:outfit},
 get departure(){return online&&my?.zone===api.zone()&&my.ride===api.ride()&&my.depart?my.depart/1000:null},taken:id=>online&&Object.values(peers).some(q=>q!==my&&q.zone===api.zone()&&q.seat===id),
 get clock(){return online&&offsetMs?(performance.now()+offsetMs)/1000:null},
 get wallet(){return online?profile.food:null},
 nearbyFood(){return Object.values(peers).filter(q=>q.id!==me&&q.zone===api.zone()&&!q.scene&&!q.port&&!q.park&&q.ride<0&&Math.hypot(q.X-api.p.x,q.Z-api.p.z)<=6).map(q=>({id:q.id,name:q.o.name}))},
 trade(m,cb){
 if(pending)return cb(false)
 if(!online||ws?.readyState!==1)return cb(false)
 pending={...m,cb}
 send({type:'zone',z:api.zone()})
 send({type:'input',scene:api.sceneMode(),seat:api.action()?.seat??-1,x:api.p.x,z:api.p.z,r:api.action()?.r??Math.PI-api.yaw()})
 send({type:'food',...m})
 setTimeout(()=>{if(pending?.cb===cb){pending=null;cb(false)}},5000)},
 get hub(){return hub},get block(){return !sheet.hidden},get enabled(){return !!(online&&my&&!hub&&api.zone()>=0)},get zoom(){return online?api.zoom:0},tick,customize,solo:disconnect,
gl(scene,cam,f,skip){
drawCanopies(scene,[])
if(window.festival?.active||(!this.enabled&&!f.seat&&!f.port)||f.focus||f.watch){if(scene.userData.social)batch(scene,[]);hideTags();return}
scene.userData.social=true;collect(f.t,skip);drawCanopies(scene,sails);batch(scene,boxes);cam.updateMatrixWorld()
mark((x,y,z)=>{let v=new T.Vector3(x,y,z).applyMatrix4(cam.matrixWorldInverse),d=-v.z;v.applyMatrix4(cam.projectionMatrix);return [(1+v.x)*f.W/2,(1-v.y)*f.H/2,d]})},
cpu(ctx,list,project,f,skip){
if(window.festival?.active||(!this.enabled&&!f.seat&&!f.port)||f.focus||f.watch){hideTags();return}
collect(f.t,skip);software(ctx,list,project,boxes);mark(project)}}
return apiView}
