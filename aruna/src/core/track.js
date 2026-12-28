// Satu unit = satu meter. Dua putaran menyilang pada ketinggian berbeda.
export const LENGTH=2000,SECONDS=78
export const gates=[150,365,565,740,902,1060,1285,1475,1690,1880]
export function trackData(){
 const P=[],D=[0],N=3000,times=[0]
 // Puncak, terjun bebas, bukit pendek dan rem menjelang stasiun.
 const profile=[[0,32],[.025,32],[.105,95],[.139,20],[.177,49],[.21,24],[.25,82],[.30,28],[.37,64],[.425,20],[.45,39],[.48,20],[.54,69],[.60,22],[.65,78],[.685,21],[.715,47],[.75,24],[.82,63],[.866,20],[.90,48],[.934,21],[.975,32],[1,32]]
 let k=1
 for(let j=0;j<=N;j++){
  const v=j/N,u=2*Math.PI*v,t=u*2
  const r=132-51*Math.cos(u)-17*Math.cos(t)+12*(1-Math.cos(8*u))
  while(v>profile[k][0])k++
  const [a,h]=profile[k-1],[b,y]=profile[k]
  const p=[r*Math.cos(t),h+(y-h)*(.5-.5*Math.cos(Math.PI*(v-a)/(b-a))),r*Math.sin(t)]
  if(j)D.push(D[j-1]+Math.hypot(...p.map((v,l)=>v-P[j-1][l])))
  P.push(p)
 }
 const scale=LENGTH/D[N]
 for(let j=0;j<=N;j++){
  P[j]=P[j].map(n=>n*scale);D[j]*=scale
  if(j){
   const speed=Math.sqrt(144+17*(95*scale-P[j][1]))
   const ramp=Math.min(1,D[j]/85,(LENGTH-D[j])/85)
   times.push(times[j-1]+(D[j]-D[j-1])/(4+(speed-4)*Math.sqrt(Math.max(0,ramp))))
  }
 }
 function locate(table,d){
  let a=0,b=N
  while(b-a>1){const m=(a+b)>>1;if(table[m]<=d)a=m;else b=m}
  return [a,(d-table[a])/(table[b]-table[a])]
 }
 function sample(distance){
  const [a,w]=locate(D,((distance%LENGTH)+LENGTH)%LENGTH)
  return P[a].map((n,k)=>n+(P[a+1][k]-n)*w)
 }
 function distanceAt(u){
  const [a,w]=locate(times,Math.min(1,Math.max(0,u))*times[N])
  return D[a]+(D[a+1]-D[a])*w
 }
 const cues=gates.map(d=>{
  const [a,w]=locate(D,d)
  return (times[a]+(times[a+1]-times[a])*w)*SECONDS/times[N]
 })
 return {P,D,sample,distanceAt,cues}
}
