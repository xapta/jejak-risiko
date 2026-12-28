const festivalSchedule=[
 ['gasing|Gasing|beat','yoyo|Yoyo Tradisional|beat','suit|Hompimpa & Suit|duel'],
 ['congklak|Congklak|board','engklek|Engklek|beat','tali|Lompat Tali|beat'],
 ['umpet|Petak Umpet|duel','naga|Ular Naga Panjang|duel','suweng|Cublak-Cublak Suweng|memory'],
 ['tambang|Tarik Tambang|force','karung|Balap Karung|beat','pinang|Panjat Pinang|beat'],
 ['bakiak|Bakiak|beat','kemiri|Adu Kemiri|aim','batok|Lari Tempurung|beat'],
 ['takraw|Sepak Takraw|beat','bantal|Pukul Bantal|duel','dorong|Dorong Bambu|duel'],
 ['gundu|Kelereng|aim','bekel|Bekel|beat','dam|Dam-Daman|dam'],
 ['egrang|Egrang|balance','layang|Adu Layangan|aim','ketapel|Ketapel|aim'],
 ['gatrik|Patok Lele|aim','bambu|Bambu Gila|balance','karet|Karet Bertingkat|beat'],
 ['sodor|Gobak Sodor|duel','benteng|Bentengan|duel','bisik|Kuda Bisik|memory']
]
const festSites={1:[[-12,12],[12,12],[-36,0]],3:[[15,14],[-15,14],[15,-14]],7:[[12,0],[36,0],[12,24]]}
export const posts=festivalSchedule.flatMap((row,zone)=>row.map((v,j)=>{
 const [key,title,family]=v.split('|'),[x,z]=(festSites[zone]||[[-36,0],[-12,0],[12,0]])[j]
 return {key,title,family,zone,x,z}
}))
export const findPost=(zone,key)=>posts.find(p=>p.zone===zone&&p.key===key)
