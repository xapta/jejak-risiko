// Satu sirkuit tertutup. Lima lengkung mengelilingi taman pada ketinggian berbeda.
// Normalisasi panjang garis tengah dari segmen 3D, lalu indeks menurut jarak.
export function trackData(){
 const P=[],D=[0],N=5000
 for(let j=0;j<=N;j++){
  const u=2*Math.PI*j/N,t=u*5,r=148-47*Math.cos(u)-39*Math.cos(t)
  const p=[r*Math.cos(t),43+21*Math.sin(u)+12*(1-Math.cos(3*t))+6*Math.sin(5*t),r*Math.sin(t)]
  if(j)D.push(D[j-1]+Math.hypot(...p.map((v,k)=>v-P[j-1][k])))
  P.push(p)
 }
 const scale=5000/D[N]
 for(let j=0;j<=N;j++){P[j]=P[j].map(n=>n*scale);D[j]*=scale}
 function sample(distance){
  const d=((distance%5000)+5000)%5000
  let a=0,b=N
  while(b-a>1){const m=(a+b)>>1;if(D[m]<=d)a=m;else b=m}
  return P[a].map((n,k)=>n+(P[b][k]-n)*(d-D[a])/(D[b]-D[a]))
 }
 return {P,D,sample}
}
