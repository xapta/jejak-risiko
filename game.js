const $=id=>document.getElementById(id), paths=[
'M3 21h18M5 18V10m5 8V10m4 8V10m5 8V10M2 7l10-5 10 5z',
'M3 10v11h18V10M2 9l3-6h14l3 6q-2 4-5 1-2 3-5 0-3 3-5 0-3 3-5-1M9 21v-6h6v6',
'M3 21h18M5 21V3h10v18m0-13h5v13M8 7h3m-3 4h3m-3 4h3',
'M3 6h18v15H3zM3 6l14-4v4m4 5h-7v5h7m-4-2.5h.2',
'M2 12Q12-3 22 12 12 27 2 12M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
'M3 21V8l9-5 9 5v13zM7 21v-9h10v9M7 15h10M7 18h10',
'M3 4h2l3 12h11l3-9H6M9 20h1m8 0h1',
'M2 17V5h12v12H9m5-9h5l3 5v4h-2M2 17h3m0 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0m11 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
'M2 15h20M6 20V5m12 15V5M2 11l4-5q6 12 12 0l4 5M12 12v3',
'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3',
'M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 0-4-2-10 0zM12 5v15',
'M9 9a3 3 0 1 1 5 2l-2 2v1m0 3v.3M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0',
'M2 9h4l5-5v16l-5-5H2zM16 10l5 5m0-5-5 5',
'M2 9h4l5-5v16l-5-5H2zM15 8q4 4 0 8m3-11q7 7 0 14',
'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
'M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 1v6m0 10v6M1 12h6m10 0h6',
'M4 12h16m-6-6 6 6-6 6','M5 5l14 14M5 19 19 5','M3 12l6 6L21 5',
'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 0v3m0 18v3M0 12h3m18 0h3M16 6l-2 8-6 4 2-8zM10 10l4 4']
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>', roman='I II III IV V VI VII VIII IX X'.split(' '),key='jejak1',l=$('layer')
let state={s:Array(10).fill(0),miss:0,i:0,x:47.5,y:61}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
let i=state.i,s=state.s,px=state.x,py=state.y,tx=px,ty=py,z=1,X,Y,W,H,drag,travel,keys={},timer,ctx,muted=true
function save(){try{localStorage.setItem(key,JSON.stringify({...state,x:px,y:py,i}))}catch{}}
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2500)}
function sound(){muted=!muted;$('audioBtn').innerHTML=icon(muted?12:13);if(!muted){ctx??=new AudioContext();ctx.resume();tone(550)}toast(muted?'Suara nonaktif':'Efek suara aktif')}
function tone(f){if(muted)return;let a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=f;g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.38);a.connect(g).connect(ctx.destination);a.start();a.stop(ctx.currentTime+.4)}
async function full(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{toast('Layar penuh tidak tersedia')}}
for(let [k,n] of Object.entries({logo:19,info:11,audioBtn:12,expand:14}))$(k).innerHTML=icon(n)
const face=a=>'<div class=portrait style="background-position:'+(a%2?89.2:10.8)+'% '+(a>1?100:0)+'%"></div>',count=()=>s.filter(v=>v===3).length
const cross='<button class=round aria-label="Kembali ke peta" onclick="closePanel()">'+icon(17)+'</button>'
function closePanel(){if(s[i]===3)i=nextIndex();l.innerHTML='';hud();save()}
function panel(html,scene){halt();l.innerHTML='<section role=dialog aria-modal=true class=panel>'+(scene!=null?'<div class=scene style="background-position:'+(scene%3)*50+'% '+Math.floor(scene/3)*50+'%">'+cross+'</div>':'')+'<div class=inside>'+html+'</div></section>';l.querySelector('button')?.focus({preventScroll:true})}
l.onclick=e=>{if(e.target===l)closePanel()}
function heading(t){return '<div class="row between"><h2>'+t+'</h2>'+cross+'</div>'}
function journal(){panel(heading('Jurnal Misi')+'<p>'+count()+' dari 10 misi tuntas · '+s.reduce((a,b)=>a+Math.max(0,b-1),0)+' dari 20 keputusan tepat</p>'+(count()===10?'<div class=box>Seluruh kasus selesai. Ketepatan percobaan keseluruhan '+Math.round(2000/(20+state.miss))+'%. Pilih bab untuk membaca kembali keputusanmu.</div>':'')+q.map((a,j)=>'<button class=option onclick="'+(s[j]===3?'review('+j+')':'go('+j+')')+'"><b style="width:34px">'+roman[j]+'</b><span>'+a[6]+'<span class=minor>'+a[4]+' · hlm. '+a[7]+(s[j]===1?' · Bukti dibaca':s[j]===2?' · 1/2 keputusan':'')+'</span></span>'+icon(s[j]===3?18:16)+'</button>').join('')+'<button class=ghost onclick="resetGame()">Ulangi permainan</button>')}
function resetGame(){panel(heading('Mulai lagi?')+'<p>Semua progres dan hasil keputusan di browser ini akan dihapus.</p><div class="row split"><button onclick="journal()">Batal</button><button class=gold onclick="restart()">Hapus progres dan mulai lagi</button></div>')}
function restart(){s.fill(0);state.miss=0;i=0;state.place=null;resetPosition();closePanel()}
function proof(a){return '<div class=box><small>'+a[10]+'</small>'+a[11]+'</div>'}
function mission(){
let a=q[i],v=s[i],b=a[11+v]
if(v===3)return review(i)
let html='<small>Bab '+roman[i]+' · '+a[4]+' · hlm. '+a[7]+'</small><h1>'+a[5]+'</h1>'
if(!v)html+='<div class=row>'+face(a[3])+'<strong>'+actors[a[3]]+'</strong></div><p>“'+a[9]+'”</p><button class=gold onclick="seek()">Cari bukti di dalam gedung '+icon(16)+'</button>'
else{
html+=proof(a)+'<small>Keputusan '+v+' / 2</small><h3>'+b[0]+'</h3>'
if(b.length===3)html+='<form onsubmit="event.preventDefault();answer(Number(this.amount.value))"><input aria-label="Juta rupiah" type=number name=amount placeholder="Jumlah (Rp juta)" step=any required><button class=gold>Uji perhitungan '+icon(16)+'</button></form>'
else {let order=[1,2,3].sort(()=>Math.random()-.5);html+=order.map((k,n)=>'<button class=option onclick="answer('+k+')"><b>'+'ABC'[n]+'</b>'+b[k]+'</button>').join('')}
}
panel(html+'<button class=ghost onclick="closePanel()">← Kembali ke kota</button>',a[2])}
function inspect(){delete state.seek;s[i]=1;save();tone(590);mission()}
function answer(n){
let a=q[i],v=s[i],b=a[11+v],num=b.length===3,ok=num?n===b[1]:n===1
if(ok)s[i]++;else state.miss++
save();tone(ok?760:190)
let end=s[i]===3,all=count()===10
panel('<small>Bab '+roman[i]+' · '+a[6]+'</small><h1 class='+(ok?'ok':'wrong')+'>'+(all?'Seluruh misi tuntas':end?'Misi tuntas':ok?'Keputusan tepat':'Tinjau kembali')+'</h1><div class=box><small>Pilihanmu</small>'+(num?'Rp'+n+' juta':b[n])+'</div><p>'+b.at(-1)+'</p>'+(end?'<p class=minor>'+count()+' dari 10 misi tuntas · '+(all?'Buka jurnal untuk melihat hasilmu.':'Misi berikutnya tersedia di peta.')+'</p>':'')+'<div class="row split"><button onclick="back()">Ke kota</button><button class=gold onclick="'+(all?'journal()':end?'nextMission()':'mission()')+'">'+(all?'Lihat jurnal':end?'Misi berikutnya':ok?'Lanjutkan':'Coba lagi')+icon(16)+'</button></div>',a[2])}
function nextIndex(){for(let j=1;j<=10;j++){let k=(i+j)%10;if(s[k]<3)return k}return i}
function back(){if(s[i]===3)i=nextIndex();closePanel()}
function nextMission(){go(nextIndex())}
function review(j){let a=q[j];panel(heading('Bab '+roman[j]+' · Selesai')+'<h3>'+a[6]+' · hlm. '+a[7]+'</h3>'+proof(a)+a.slice(12).map(b=>'<h3>'+b[0]+'</h3><div class=ok>'+(b.length===3?'Rp'+b[1]+' juta':b[1])+'</div><p>'+b.at(-1)+'</p>').join('')+'<button class=gold onclick="journal()">Jurnal Misi '+icon(10)+'</button>')}
if(s[i]===3)i=nextIndex()
