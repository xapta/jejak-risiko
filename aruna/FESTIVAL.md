# Paintball dan wahana Jejak Risiko Aruna

Buka [Jejak Risiko](https://jejak-risiko-aruna.vercel.app/) dan pilih **Bab VI · Pelabuhan Niaga**. Ketuk **Paintball · Dermaga Timur** atau berjalan ke gerbang di sisi tenggara pelabuhan dan tekan **E**. Pilih lawan NPC atau duel daring. Delapan kontainer di dermaga menghalangi gerak dan peluru cat.

- **Solo** menghadapi Bima yang membidik, bergerak menyamping, dan mengejar bonus.
- **Daring** mempertemukan dua profil berbeda di ruang dan bab yang sama. Pilih Daring di pos yang sama dalam 45 detik.
- **Menang** dengan meraih lima poin lebih dulu atau unggul setelah 90 detik. Tiga tembakan yang mengenai lawan memberi satu poin. Skor seri tetap seri. Skor tidak memengaruhi hasil diskusi.
- **Taktik** Gunakan delapan pelindung untuk mengisi ulang. Perisai awal hilang ketika menembak. Ambil kristal emas di tengah untuk peluru penuh dan tembakan tiga arah selama 5,5 detik.

| Aksi | Komputer | Layar sentuh |
|---|---|---|
| Bergerak | WASD atau panah | Stik arah |
| Bidik otomatis | Tahan spasi | Tahan Tembak |
| Bidik manual | Klik atau seret di arena | Sentuh atau seret di arena |
| Mengelak | Shift sambil bergerak | Elak sambil bergerak |
| Isi sembilan peluru | R | Isi |
| Kembali | Esc | Keluar |

## Implementasi

[GameManager](src/core/GameManager.js) memuat [arena 3D](src/games/paintball/index.js) sesuai kebutuhan. [Aturan](src/games/paintball/rules.js) dipakai oleh simulator NPC dan Worker. [Pengelola pertandingan](src/network/arena.js) membatasi satu duel per ruang di Pelabuhan Niaga dan memeriksa posisi saat bergabung. Server menerima arah gerak, sudut bidik opsional dan tombol. Server menghitung pergerakan, peluru, tabrakan, pengisian, bonus dan hasil. Pertandingan berakhir jika pemain pergi atau terputus. Deployment web memakai root aruna, npm run build dan direktori dist. Worker memakai binding WORLD dari wrangler.jsonc.

## Wahana Aruna

Buka **Tantangan** di bab terkait dan pilih **Naik**, atau dekati papan wahana dan tekan E. Tekan C atau **Kamera** untuk berganti sudut pandang. Tekan Esc atau **Turun** untuk mengakhiri perjalanan lebih awal.

| Bab | Wahana | Aktivitas |
|---|---|---|
| IV · Alun-Alun Aruna | Bianglala 30 m | Satu putaran dalam 60 detik. Kabin tetap tegak saat roda berputar. |
| VIII · Lembah Aruna | Paralayang | Terbang selama 36 detik. Tahan A/D, tombol panah atau tombol layar untuk melewati enam cincin. |
| IX · Taman Sakura | Roller coaster 2 km | Dalam 78 detik, tekan spasi atau ketuk tombol saat berubah emas. Sepuluh gerbang memberi 50 atau 100 poin sesuai ketepatan dan bonus 10 poin per keberhasilan beruntun setelah yang pertama. Skor lokal direset setiap perjalanan. |

[Park.js](src/core/Park.js) mengatur posisi penumpang, kendali, dan kamera. [track.js](src/core/track.js) menjumlahkan panjang 3.000 segmen tiga dimensi lalu menormalkan lintasan tertutup menjadi 2.000 unit dengan skala satu meter per unit. Pemain lain di bab dan ruang yang sama menerima waktu mulai serta simpangan kemudi. Klien menghitung ulang posisi dari lintasan bersama.

