export const posts=Array.from({length:10},(_,zone)=>({
 zone,key:'paintball-'+zone,title:'Paintball',x:zone===3?15:zone===7?12:-12,z:zone===3?14:zone===1?12:0
}))
export const findPost=(zone,key)=>posts.find(p=>p.zone===zone&&p.key===key)
