# Festival Nusantara • Jejak Risiko Aruna

Setiap bab memiliki tiga pos permainan 3D. Pilih lawan NPC atau duel dua pemain daring. Permainan beregu diadaptasi menjadi duel singkat. Nilai diskusi, koin, dan peringkat kompetisi tetap terpisah.

## Wahana Aruna

Buka **Tantangan** di bab terkait dan pilih **Naik**, atau dekati papan wahana dan tekan E. Tekan C atau **Kamera** untuk berganti sudut pandang. Tekan Esc atau **Turun** untuk mengakhiri perjalanan lebih awal.

| Bab | Wahana | Aktivitas |
|---|---|---|
| IV · Alun-Alun Aruna | Bianglala 30 m | Satu putaran dalam 60 detik. Kabin tetap tegak saat roda berputar. |
| VIII · Lembah Aruna | Paralayang | Terbang selama 36 detik. Tahan A/D, tombol panah atau tombol layar untuk melewati enam cincin. |
| IX · Taman Sakura | Roller coaster 2 km | Dalam 78 detik, tekan spasi atau ketuk tombol saat berubah emas. Sepuluh gerbang memberi 50 atau 100 poin sesuai ketepatan dan bonus 10 poin per keberhasilan beruntun setelah yang pertama. Skor lokal direset setiap perjalanan. |

[Park.js](src/core/Park.js) mengatur posisi penumpang, kendali, dan kamera. [track.js](src/core/track.js) menjumlahkan panjang 3.000 segmen tiga dimensi lalu menormalkan lintasan tertutup menjadi 2.000 unit dengan skala satu meter per unit. Pemain lain di bab dan ruang yang sama menerima waktu mulai serta simpangan kemudi. Klien menghitung ulang posisi dari lintasan bersama.

## Masuk ke arena

Buka [Aruna](https://jejak-risiko-aruna.vercel.app/) di browser WebGL 2. Pilih salah satu dari sepuluh bab. Tekan **Tantangan → Festival Nusantara** untuk berpindah ke pos, atau dekati papan bertuliskan Festival Nusantara hingga kurang dari 4 meter. Tekan E atau ketuk tombol Mainkan. Untuk duel, kedua orang masuk melalui Avatar & Multiplayer dengan profil berbeda, kode ruang yang sama, bab yang sama, lalu pilih Daring di pos yang sama dalam 45 detik. Pemain kedua bisa memakai profil tamu bila tersedia. Esc atau Keluar mengembalikan kendali ke peta.

| Pos aktif | Lokasi (x,z) | Kontrol dan tujuan |
|---|---|---|
| Congklak | Bab II, −12 dan 12 | Ketuk lubang di baris bawah atau tekan 1–7. Tombol menampilkan nomor lubang dan jumlah biji. Kumpulkan biji di lumbung kanan. |
| Tarik Tambang | Bab IV, 15 dan 14 | Setelah hitung mundur, tekan A dan D bergantian, gunakan panah atau sentuh tombol yang menyala. Pertahankan interval sekitar setengah detik. Tarik pita ke garis emas di sisi tim sendiri. |

## Jalur berkas dan dependensi

Semua jalur relatif terhadap direktori [aruna](./). Klik nama berkas pada tabel untuk membuka implementasi.

```mermaid
flowchart TD
  A["index.html · peta, input"] --> B["src/core/GameManager.js"]
  V["village.js · kamera dan renderer"] --> B
  B --> C["src/core/catalog.js · pos"]
  B --> D["src/ui/festival.css"]
  B -->|import saat dipilih| E["src/games/congklak/index.js"]
  B -->|import saat dipilih| F["src/games/tambang/index.js"]
  E --> G["congklak/rules.js"]
  F --> H["tambang/rules.js"]
  B <-->|arenaSend dan syncState| S["social.js"]
  S <-->|WebSocket| W["worker.js · World"]
  W --> N["src/network/arena.js"]
  N --> G
  N --> H
  N --> C
```

| Berkas | Tanggung jawab |
|---|---|
| [GameManager dan MiniGame](src/core/GameManager.js) | Siklus hidup, pemuat dinamis, transisi kamera, mode lokal, pergantian arena dan pelepasan sumber daya |
| [Katalog](src/core/catalog.js) | Identitas pos dan koordinat yang sama pada browser dan server |
| [Congklak](src/games/congklak/index.js) dan [aturan](src/games/congklak/rules.js) | Raycast, papan 3D, pemilihan langkah NPC, tabur, tangkap, giliran dan skor |
| [Tarik Tambang](src/games/tambang/index.js) dan [aturan](src/games/tambang/rules.js) | Pose karakter, interpolasi, waktu ketukan NPC, tenaga, kombo dan gaya tarik |
| [Server arena](src/network/arena.js), [World](worker.js), [koneksi](social.js) | Pencocokan lawan, validasi, jam server dan distribusi keadaan |
| [Antarmuka](src/ui/festival.css), [renderer](village.js) | HUD adaptif dan kamera yang sama dengan dunia 3D |
| [Paket](package.json), [Vercel](vercel.json), [Worker](wrangler.jsonc) | Build web dan konfigurasi layanan ruang yang sudah ada |

## Alur pertandingan

```mermaid
flowchart TD
  P[Masuk radius pos] --> M[Pilih permainan]
  M --> L[Muat modul]
  L -->|Solo| AI[Aturan lokal dan NPC]
  L -->|Daring| Q[Antre di ruang dan pos]
  Q -->|Dua orang| S[Server membuat pertandingan]
  Q -->|Batal atau 45 detik| M
  S --> I[Periksa ID, pemain, urutan dan aturan]
  I --> U[Kirim keadaan ke dua peserta]
  U --> R[Perbarui tampilan 3D]
  AI --> R
  R -->|Input lokal| AI
  R -->|Input daring| I
  R -->|Selesai atau keluar| K[Bersihkan arena dan pulihkan kamera]
```

Vercel menyajikan aset web statis. Browser menggunakan satu koneksi ke **wss://aruna-bersama.kingxapta.workers.dev/** untuk dunia, Duo, dan Festival. World pada Cloudflare Durable Objects mengelola simulasi. Setiap ruang memiliki satu Map arena dengan kunci permainan. Saat ini setiap jenis hanya memiliki satu pos. Dua pos berbeda dapat dimainkan paralel di ruang yang sama. Setiap pos menerima dua pemain. Pemain ketiga mendapat informasi bahwa pos sedang digunakan.

Server menyimpan keadaan pertandingan dalam memori. Saat keluar, berpindah wilayah, atau putus koneksi, kursi dilepas. Setelah restart Worker, pemain perlu kembali masuk. Tidak ada pemulihan pertandingan yang terputus. Posisi dunia di bab berasal dari klien dan diperiksa terhadap radius 4,3 m dengan toleransi jaringan. Ini belum mencegah pemalsuan posisi. Skor dan hasil permainan dihitung server. Tidak ada hadiah permanen pada tahap ini.

## Peta 30 permainan

Tiap wilayah mendapat tiga pos. Nomor mengacu pada daftar permintaan. Bentuk permainan disesuaikan untuk web. Aturan lokal dapat berbeda.

| Bab | Wilayah | Pos 1 | Pos 2 | Pos 3 |
|---|---|---|---|---|
| I | Bandara Aruna | 5 Gasing | 13 Yoyo Tradisional | 23 Hompimpa & Suit |
| II | Sekolah Merdeka | **1 Congklak** | 2 Engklek | 11 Lompat Tali |
| III | Kebun Binatang | 14 Petak Umpet | 15 Ular Naga Panjang | 24 Cublak-Cublak Suweng |
| IV | Alun-Alun Aruna | **9 Tarik Tambang** | 10 Balap Karung | 16 Kubuk / Panjat Pinang |
| V | Terminal Aruna | 4 Bakiak | 20 Adu Kemiri | 26 Lari Tempurung Kelapa |
| VI | Pelabuhan Niaga | 19 Sepak Takraw | 25 Pukul Bantal | 29 Gebug Bantal / Dorong Bambu |
| VII | Pasar Buah | 6 Kelereng | 12 Bekel | 28 Dam-Daman |
| VIII | Lembah Aruna | 3 Egrang | 17 Adu Layangan | 21 Ketapel target |
| IX | Taman Sakura | 18 Patok Lele / Gatrik | 22 Bambu Gila | 30 Lompat Karet Bertingkat |
| X | Stasiun Aruna | 7 Gobak Sodor | 8 Bentengan | 27 Kuda Bisik |

### Lima keluarga mekanik

| Keluarga | ID dan rancangan input | Logika yang dapat dipakai bersama |
|---|---|---|
| Turn-Based Board | 1 pilih lubang, 23 pilih simbol rahasia, 28 pilih bidak dan tujuan | Validasi langkah, revisi, batas giliran, pencarian langkah NPC. Untuk 23, simpan pilihan di server sampai semua terkunci. |
| Physics/Action | 3 jaga keseimbangan, 5 atur putaran, 9 tarik bergantian, 10 lompat maju, 16 panjat, 19 pantulkan bola, 22 imbangkan bambu, 25 tahan pukulan, 29 dorong | Integrasi waktu, kecepatan, batas, tenaga dan penentuan menang. |
| Rhythm/Timing | 2 ikuti petak, 4 langkah serempak, 11 lompat saat tali lewat, 12 ambil biji, 13 ikuti putaran, 24 tebak pemegang benda, 26 sinkronkan batok, 30 lompati karet yang makin tinggi | Jendela waktu, urutan, akurasi, kombo dan perubahan tempo. |
| Team/Tag | 7 jaga garis, 8 rebut benteng, 14 cari pemain, 15 ikuti kepala ular, 27 teruskan sinyal | Peran tim, zona, pergantian peran dan NPC pengisi. Untuk 14 dan 27, batasi data yang dibagikan per pemain. |
| Aiming/Projectile | 6 arahkan gundu, 17 kendalikan benang, 18 pukul kayu, 20 bidik kemiri, 21 bidik sasaran | Arah, tenaga, tumbukan, lintasan dan jarak sasaran. |

[Katalog](src/core/catalog.js) menentukan tiga pos per bab. [Pabrik plugin](src/games/nusantara/index.js) membuat kelas MiniGame sesuai pos untuk 28 permainan tambahan. [Aturan bersama](src/games/nusantara/rules.js) menangani ritme, keseimbangan, pilihan serentak, bidikan, ingatan dan Dam-Daman. Contohnya, Gobak Sodor memakai tiga jalur dan pergantian penjaga, sedangkan Kuda Bisik memakai ingatan urutan simbol. Hompimpa menjadi babak pembuka Suit. Untuk menambah pos, daftarkan kunci, koordinat, dan aturan. Batasi hingga lima pos per bab.

## Kontrak modul

| Metode | Pemanggil dan tugas |
|---|---|
| init(manager) | Membuat grup objek, akses HUD dan AbortController. |
| start(state, seat, players) | Mempersiapkan aset, kamera, kontrol dan avatar setelah lawan tersedia. |
| update(delta) | Melangkahkan simulasi solo dan memperbarui visual. Delta dalam detik, jam aturan dalam milidetik. |
| handleInput(data) | Meneruskan perintah ke mesin lokal atau server sesuai mode. |
| syncState(state) | Memasang keadaan terbaru setelah pemeriksaan identitas dan revisi. |
| cleanup() | Melepas listener, grup, geometri, tekstur dan material. |

Semua plugin mewarisi MiniGame. Plugin juga mendefinisikan camera(aspect) untuk posisi kamera dan titik pandang lokal. Kelas GameManager menginterpolasi posisi serta orientasi pada awal dan akhir permainan. Berkas rules.js per permainan hanya memuat aturan murni dan keputusan NPC, tanpa DOM atau Three.js.

### Varian yang diterapkan

**Congklak.** Papan berisi 98 biji. Kursi 0 memakai lubang 0–6 dan lumbung 7. Kursi 1 memakai 8–14 dan lumbung 15. Kamera selalu menempatkan sisi sendiri di bawah. Biji terakhir di lubang berisi melanjutkan taburan. Lumbung lawan dilewati. Bila biji terakhir masuk lubang kosong milik sendiri dan lubang seberangnya berisi, keduanya masuk lumbung sendiri. Saat satu sisi kosong atau sudah 240 giliran, sisa biji masuk lumbung masing-masing. Setelah 30 detik tanpa pilihan, sistem memilih lubang legal pertama. NPC mensimulasikan pilihan legal dan mempertimbangkan selisih skor serta tambahan giliran.

**Tarik Tambang.** Ada hitung mundur 3 detik dan waktu bermain 30 detik. Ketukan pertama menggunakan kiri. Interval di bawah 260 ms ditolak. Interval 395–715 ms menambah kombo hingga lima. Ketukan terlalu cepat yang diterima menghabiskan 18 stamina, sementara ketukan biasa menghabiskan 8. Pemulihan sebesar 15 per detik. Penanda mencapai −1 jika tim kiri menang atau +1 jika tim kanan menang. Saat waktu berakhir, posisi di tengah dengan nilai absolut di bawah 0,015 menghasilkan seri. NPC memvariasikan tempo dan sesekali terlambat.

## Paket WebSocket

Contoh berikut memakai angka waktu ilustratif. ID dipersingkat dan objek kosmetik hanya ditampilkan sebagian. Urutan seq meningkat per peserta sejak 1, sedangkan rev dimiliki pertandingan. Kursi berasal dari koneksi yang bergabung. Klien tidak mengirim pemenang.

### Masuk dan keluar

```json
{"type":"arena","op":"join","key":"congklak"}
```

```json
{"type":"arena","op":"wait","id":"match-A","until":1800000045000,"now":1800000000000}
```

```json
{"type":"arena","op":"leave","id":"match-A"}
```

Server mengirim op closed beserta text saat sesi dibatalkan. Hasil akhir normal dikirim sebagai state dengan winner bernilai 0, 1 atau −1 untuk seri. Nilai null berarti masih berjalan.

### Giliran • Congklak

```json
{"type":"arena","op":"state","id":"match-A","key":"congklak","seat":0,"now":1800000000000,"players":[{"id":"a","o":{"name":"Ahmad"}},{"id":"b","o":{"name":"Bima"}}],"state":{"board":[7,7,7,7,7,7,7,0,7,7,7,7,7,7,7,0],"turn":0,"rev":0,"winner":null,"until":1800000030000}}
```

```json
{"type":"arena","op":"input","id":"match-A","seq":1,"pit":0,"rev":0}
```

Taburan pertama dari lubang 0 menghasilkan baris 0,8,8,8,8,8,8 dan lumbung 1. Giliran tetap di kursi 0. Revisi berikutnya bernilai 1. Paket lama atau tidak sah diabaikan. Server hanya mengirim keadaan papan ketika berubah.

### Waktu nyata • Tarik Tambang

```json
{"type":"arena","op":"state","id":"match-B","key":"tambang","seat":1,"now":1800000000000,"players":[{"id":"c","o":{"name":"Dian"}},{"id":"d","o":{"name":"Bayu"}}],"state":{"start":1800000003000,"until":1800000033000,"t":1800000003000,"rev":0,"winner":null,"pos":0,"speed":0,"team":[{"next":0,"last":0,"energy":100,"combo":0,"power":0},{"next":0,"last":0,"energy":100,"combo":0,"power":0}]}}
```

```json
{"type":"arena","op":"input","id":"match-B","seq":1,"side":0}
```

Kirim setelah start. Nilai side 0 untuk kiri dan 1 untuk kanan. Worker memakai waktu terima untuk menghitung selang dan tenaga. World berjalan dengan interval nominal 66 ms, integrasi membagi waktu menjadi langkah maksimal 40 ms. Keadaan dikirim setelah input valid dan secara berkala saat berubah dengan jeda minimal 95 ms untuk pengiriman berkala. Animasi tali menggunakan interpolasi lokal. Koneksi dengan latensi tinggi dapat memengaruhi kombo.

## Build dan pemeliharaan

Dari akar repositori, jalankan perintah berikut dengan Node dan npm yang tersedia.

```sh
cd aruna
npm install
npm run build
python -m http.server 8080 --directory dist
```

Gunakan localhost untuk mode NPC. Worker produksi memeriksa origin dan menerima alamat produksi Aruna. Gunakan Worker pengembangan serta origin terpisah untuk mencoba multiplayer secara lokal. Jangan melonggarkan pembatasan origin produksi.

Di Vercel gunakan root **aruna**. Build menyalin modul ES dan Three.js 0.169.0 ke **dist**. Konfigurasi vercel.json mengatur build, direktori keluaran dan cache. Plugin dimuat dinamis sesudah pemain memilih mode. Papan memakai satu InstancedMesh untuk 98 biji. Arena memakai renderer yang sudah tersedia dan avatar prosedural yang sama. Jalur fallback 2D tidak memuat Festival. Ini belum merupakan pengukuran FPS.

Publikasikan perubahan backend dari **worker.js** bersama impor modul menggunakan konfigurasi **wrangler.jsonc** pada Worker lama. Binding WORLD merujuk ke kelas World yang sudah ada. Berkas ini tidak membuat namespace baru. Untuk instalasi di akun kosong, siapkan migrasi Durable Object tersendiri, sesuaikan origin dan alamat WebSocket. Setelah backend siap, terbitkan frontend. Klien memeriksa festival bernilai 1 pada pesan hello sebelum mengaktifkan tombol daring.
