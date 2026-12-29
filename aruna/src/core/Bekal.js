export function advance(s,dt,moving,seated){
 s.idle=moving?0:s.idle+dt
 s.energy=Math.max(0,Math.min(100,s.energy+dt*(seated?6:moving===2?-1.05:moving?-.42:s.idle>=2?3:0)))
 s.water=Math.max(0,s.water-dt*(.18+.12*moving))
 s.food=Math.max(0,s.food-dt*(.12+.07*moving))
}
export function vitals(open,notify){
 const s={energy:100,water:100,food:100,idle:0}
 try{const old=JSON.parse(localStorage.getItem('aruna.needs.v1'))
 for(const k of ['energy','water','food'])if(old?.[k]>=0&&old[k]<=100&&Number.isFinite(old[k]))s[k]=old[k]}catch{}
 const bar=document.createElement('button')
 bar.id='vitals';bar.hidden=true;bar.onclick=open
 const fields=[['energy','Tenaga','#7ce6b1','Capek · Duduk atau diam sejenak'],['water','Air','#73d5ff','Haus · Minum dulu'],['food','Kenyang','#ffc169','Lapar · Makan dulu']]
 bar.innerHTML=fields.map(([,label,c])=>'<span style="--tint:'+c+'">'+label+' <b></b><i></i></span>').join('')+'<strong>Tas ›</strong>'
 document.body.append(bar)
 const save=()=>{try{localStorage.setItem('aruna.needs.v1',JSON.stringify(s))}catch{}}
 addEventListener('pagehide',save)
 let elapsed=0,refresh=0,remind=0
 return {
  consume(drink){
   const key=drink?'water':'food'
   s[key]=Math.min(100,s[key]+55);save();refresh=0
   notify((drink?'Sudah minum · Air ':'Sudah makan · Kenyang ')+Math.ceil(s[key])+'%')
  },
  tick(dt,active,move,seat){
   if(bar.hidden===active)bar.hidden=!active
   if(!active||document.hidden)return
   advance(s,dt,seat?0:move,seat)
   elapsed+=dt;refresh-=dt;remind-=dt
   if(elapsed>4){save();elapsed=0}
   if(refresh>0)return
   refresh=.3
   const low=[]
   fields.forEach(([k,,,msg],i)=>{
    const el=bar.children[i],v=Math.ceil(s[k])
    el.querySelector('b').textContent=v+'%'
    el.style.setProperty('--fill',v+'%')
    el.classList.toggle('low',v<=25)
    if(v<=25)low.push(msg)
   })
   if(low.length&&remind<=0){notify(low.join('  •  '));remind=35}
   if(!low.length)remind=0
  }
 }
}
