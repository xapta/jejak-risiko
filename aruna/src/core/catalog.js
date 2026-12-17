// Indeks wilayah mengikuti regions di index.html. Hanya pos aktif yang dapat dimasuki.
export const posts=[
 {key:'congklak',title:'Congklak',zone:1,x:-12,z:12},
 {key:'tambang',title:'Tarik Tambang',zone:3,x:15,z:14}
]
export const findPost=zone=>posts.find(p=>p.zone===zone)
