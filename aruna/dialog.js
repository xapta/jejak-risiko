// Tokoh mengajukan pertanyaan. Ahmad hanya memilih pernyataan.
const bios=[
['Saya menyetujui arah usaha. Pengurus ingin memperluas pasokan, tetapi saya juga harus menjaga uang anggota.','Notulen pengurus dan mandat persetujuan pembelian','Kalau stok diskon tersedia hari ini, kita uji dulu atau beli semua?','Uji satu pengiriman dan minta laporan sebelum menambah pesanan.','Saya bisa membawa usul uji coba ke rapat. Berapa lama kita beri waktu sebelum meninjau ulang?'],
['Saya menjaga kas tetap cukup untuk gaji dan belanja rutin. Penjualan tempo membuat saldo jauh lebih kecil dari omzet.','Mutasi bank, buku kas, dan tanggal pelunasan setiap faktur','Berapa yang sebaiknya kita bayar hari pertama agar kas Rp34,2 juta tidak kurang dari Rp23 juta?','Sisihkan kas minimum, bayar Rp11 juta, lalu pantau tagihan warung.','Itu memberi sedikit ruang untuk membayar gaji. Siapa yang Anda minta mengecek mutasi besok?'],
['Saya mengatur distribusi. Kalau semua wajib tunai, beberapa warung akan berhenti mengambil barang.','Surat jalan, cap waktu penerimaan dan daftar retur','Bagaimana menjaga layanan tanpa menambah piutang saat zona merah?','Tawarkan paket kecil dengan uang muka dan jadwal realistis.','Paket kecil bisa saya uji dengan dua warung. Menurut Anda, kapan kita evaluasi?'],
['Saya mengawasi pengurus. Skor hijau belum banyak berarti kalau sampel dipilih orang yang sedang dinilai.','Daftar transaksi lengkap, bukti kontrol dan catatan pengecualian','Siapa yang seharusnya memilih sampel pemeriksaan?','Biarkan pengawas memilih transaksi dari populasi lengkap.','Baik, saya akan memilih sampel sendiri. Bagaimana kita mencatat jika bukti tidak ditemukan?'],
['Saya mencatat rapat dan mengarsipkan faktur. Kadang satu bukti ada di buku, yang lain di pesan ponsel.','Nomor faktur, notulen dan lampiran asli','Ada dua nomor hampir sama. Hapus satu atau telusuri dulu?','Beri tanda, cari dokumen sumber, lalu catat alasan koreksi.','Saya tandai dua-duanya. Siapa yang perlu mengonfirmasi koreksinya?'],
['Saya membantu menyusun analisis. Keputusan tetap di tangan pengurus koperasi.','Lembar konteks, kriteria dan register dengan bukti uji','Jika SOP ada tetapi log kosong, apa skor risiko boleh langsung turun?','Uji pelaksanaan dan nyatakan ketidakpastiannya sebelum mengubah skor.','Itu bisa diuji. Bukti alternatif apa yang akan Anda minta?'],
['Saya memeriksa kondisi di lapangan. Jam truk berangkat dan jam pelanggan menerima barang sering tertukar.','Foto lokasi, waktu bongkar dan wawancara penerima','Apa yang kita periksa lebih dulu jika waktu di laporan berbeda?','Cocokkan jam bongkar dengan keterangan penerima dan catatan perjalanan.','Saya akan menemui penerimanya. Apakah kita perlu melihat rute cadangan juga?'],
['Saya memasok kebutuhan warung. Saya juga harus membayar pekerja dan membutuhkan kepastian kapan tagihan dilunasi.','Faktur Rp78 juta dan jadwal pembayaran yang ditandatangani','Bagaimana saya tahu sisa tagihan akan dibayar sesuai jadwal?','Saya bersedia mempertimbangkan cicilan tertulis dengan syarat transaksi baru tunai sampai lunas.','Saya tunggu kesepakatan tertulisnya. Jika jadwal meleset, siapa yang harus saya hubungi?'],
['Saya menjual kebutuhan harian. Pelanggan sering mengambil barang hari ini dan membayar saat gajian.','Buku bon pelanggan dan kuitansi setoran','Bisa kita cicil tanpa menghentikan seluruh pasokan?','Cocokkan tanggal pembayaran dengan arus kas dan batasi pesanan baru.','Saya bisa mencatat tanggal setoran. Bagaimana jika pembeli saya membayar terlambat?'],
['Warung saya bergantung pada pengiriman pagi. Kalau terlambat, pembeli pindah ke tempat lain.','Catatan penerimaan dan pesanan yang batal','Kalau saya memberi keterangan, bagaimana identitas saya dilindungi?','Gunakan kode warung dan minta izin sebelum membagikan data.','Kalau nama saya dijaga, saya bersedia menjelaskan lebih jauh. Data apa yang diperlukan?'],
['Saya mendampingi koperasi dari dinas. Saya ingin tahu apakah keberhasilan di laporan juga dirasakan warga.','Rekap layanan, daftar keluhan dan waktu penerimaan di warung','Kalau target terlihat tercapai tetapi ada tiga keluhan, apa yang perlu kita cek?','Periksa sampel pengiriman, wawancarai warung, lalu laporkan selisihnya.','Baik. Bawa catatan waktu dari warung dan laporan pengurus. Bagaimana kita menjelaskan selisihnya kepada warga?'],
['Saya meliput pelayanan warga. Saya perlu fakta yang bisa dikonfirmasi tanpa membuka identitas pelanggan.','Rilis resmi, data agregat dan konfirmasi silang dari anggota','Informasi apa yang boleh kita bagikan kepada publik?','Gunakan angka agregat terverifikasi dan sebutkan waktu pembaruan.','Saya bisa menunggu rilis resmi. Kapan pengurus memberi pembaruan?']]
const local=[
['Sore baru sampai, tetapi jam penerimaan ditulis pagi.','Tanda terima dan jam pada pesan kurir','Jam mana yang akan Anda jadikan patokan?','Gunakan waktu barang diterima warga.'],
['Saat banjir, jalan timur masih terbuka untuk gerobak.','Peta gang dan bekas genangan','Apa kita perlu mencoba rute cadangan hari ini?','Cek jalur bersama petugas sebelum musim hujan.'],
['Saya ingin ikut rapat tanpa membuka nama pelanggan.','Catatan keluhan tanpa identitas','Siapa boleh membaca daftar keluhan?','Batasi akses dan samarkan nama.'],
['Jadwal pemasok berubah tanpa pemberitahuan.','Pesan pengiriman dari pemasok','Bagaimana saya tahu jika jadwal berubah?','Kabari warung melalui grup resmi.'],
['Papan harga belum diperbarui sejak Jumat.','Daftar harga dan tanggal berlakunya','Harga mana yang harus kami pakai?','Cek daftar sah sebelum transaksi.'],
['Ada dua faktur dengan nomor sama.','Salinan faktur dan catatan stok','Bagaimana memastikan kami tidak ditagih dua kali?','Minta petugas merekonsiliasi bukti sebelum menagih.'],
['Saya bisa bayar tunai kalau jumlahnya lebih sedikit.','Catatan belanja dan saldo harian','Bisakah stok dibagi dengan warung sebelah?','Catat pesanan dan pembayaran masing-masing.'],
['Kami datang sebelum loket dibuka tetapi antrean tidak dihitung.','Tiket antrean dan waktu kedatangan','Kapan pengukuran waktu tunggu dimulai?','Hitung sejak warga tiba.']]
export function profile(i){if(i<12)return bios[i]
let a=local[(i-12)%8];return [...a,'Terima kasih sudah mendengarkan. Kapan hasilnya akan disampaikan ke warga?']}
// Setiap baris berisi jawaban awal, dua cabang, dan situasi lanjutan.
const cases=`Uji satu pengiriman sebelum membeli lebih banyak.|Pesan seluruh stok sebelum diskon habis.|Apa batas uji cobanya?|Batasi volume dan pantau sisa kas.|Biarkan volume mengikuti tawaran pemasok.|Jika barang tidak laku, apa yang perlu dilindungi?|Kas untuk belanja rutin dan gaji.|Besarnya diskon yang tercantum di faktur.|Penjualan naik, tetapi kas turun. Apa keputusan berikutnya?|Periksa piutang sebelum memperbesar pesanan.|Tambah pesanan lagi karena omzet naik.
Bayar Rp11 juta.|Bayar Rp15 juta.|Berapa saldo setelah pembayaran itu?|Rp23,2 juta, masih di atas minimum.|Rp22,2 juta, di bawah minimum.|Pembayaran itu menyisakan Rp19,2 juta. Berapa batas pembayaran awal agar kas aman?|Maksimal Rp11,2 juta.|Maksimal Rp13,2 juta.|Jika target penagihan Rp10,5 juta tidak tercapai, siapa yang memutuskan pencairan sisa fasilitas?|Rapat pengurus.|Petugas penagihan sendiri.
Tawarkan paket kecil dengan uang muka.|Buka kembali kredit untuk semua warung.|Bagaimana menentukan volume paket?|Sesuaikan dengan kemampuan bayar dan kebutuhan.|Samakan dengan pesanan terbesar bulan lalu.|Jika tunggakan bertambah, langkah mana yang paling aman?|Hentikan tempo baru dan tawarkan transaksi tunai.|Perpanjang semua jatuh tempo tanpa penilaian.|Warung tetap butuh pasokan besok. Mana yang kita kirim?|Jumlah yang sudah disepakati dan dapat dibayar.|Semua stok yang tersisa di gudang.
Pengawas memilih sampel sendiri.|Penyusun laporan memilih berkas terbaiknya.|Apa cakupan sampelnya?|Transaksi normal dan transaksi bermasalah.|Hanya transaksi tanpa keluhan.|Siapa yang bisa memperbaiki bias pemilihan sampel?|Pengawas yang punya akses ke daftar lengkap.|Penyusun yang memilih berkas semula.|Dua sampel gagal uji. Apa sikap kita?|Catat pengecualian dan perluas pengujian.|Ganti dengan transaksi yang bersih.
Telusuri kedua nomor sebelum mengubah data.|Hapus salah satu nomor sekarang.|Apa yang membedakan transaksi asli dan duplikat?|Rujukan surat jalan dan jumlah barang.|Warna map tempat faktur disimpan.|Kalau faktur asli ikut terhapus, bagaimana memulihkannya?|Cari salinan dari pemasok dan cocokkan stok.|Terbitkan nomor baru tanpa riwayat.|Satu salah ketik ditemukan. Bagaimana memperbaikinya?|Simpan nilai awal, alasan dan persetujuan koreksi.|Timpa nilai lama tanpa catatan.
Pertahankan skor sementara sampai kontrol diuji.|Turunkan skor karena SOP disahkan.|Bagaimana menilai pelaksanaan SOP?|Uji sampel pelaksanaan dan konfirmasi penerima.|Periksa tanggal pengesahan saja.|SOP ternyata jarang dijalankan. Bagaimana mengoreksi skor?|Nilai ulang dan catat ketidakpastian.|Pertahankan skor rendah agar laporan stabil.|Log tidak lengkap. Apa bukti alternatifnya?|Pesan bertanggal dan konfirmasi penerima.|Pernyataan umum bahwa semua berjalan baik.
Cocokkan waktu bongkar dengan penerima.|Pakai jam berangkat truk saja.|Jika jam penerima berbeda, apa yang kita cari?|Bukti bertanggal dari kedua pihak.|Jam yang paling dekat target.|Apakah waktu berangkat membuktikan barang sudah diterima?|Tidak. Saya akan mencari jam serah terima.|Ya, karena truk sudah meninggalkan gudang.|Rute cepat rawan banjir. Bagaimana menilainya?|Uji rute cadangan dan bandingkan waktu tiba.|Gunakan catatan hari cerah saja.
Serahkan jadwal tertulis yang disetujui pengurus.|Beri jaminan lisan bahwa semua beres.|Setelah Rp11 juta dibayar, berapa sisa dari Rp78 juta?|Rp67 juta.|Rp57 juta.|Kalau janji lisan diperselisihkan, apa yang bisa kita perbaiki?|Buat kesepakatan jumlah, tanggal dan penanggung jawab.|Ulangi janji tanpa tanggal.|Selama cicilan berjalan, bagaimana dengan kiriman baru sesuai kesepakatan?|Bayar tunai sampai tagihan lama lunas.|Tambahkan ke utang lama.
Sepakati cicilan dan batasi pesanan baru sesuai kemampuan.|Lanjutkan tempo tanpa tenggat.|Kapan cicilan pertama sebaiknya jatuh tempo?|Saat ada penerimaan yang bisa dikonfirmasi.|Saat pelanggan lain berjanji akan membeli.|Kalau utang terus bertambah, apa yang dilakukan dulu?|Cocokkan saldo dan sepakati jadwal tertulis.|Hapus tanggal transaksi lama.|Cicilan pertama kurang. Apa tindak lanjutnya?|Perbarui sisa kewajiban dan laporkan selisih.|Catat lunas supaya warung tetap berbelanja.
Samarkan nama dan minta izin sebelum mengutip.|Kirim semua nama ke grup umum.|Apa yang boleh masuk laporan publik?|Jumlah keluhan dan pola keterlambatan.|Nomor ponsel seluruh pelapor.|Pelapor keberatan. Apa tindakan pertama?|Batasi penyebaran dan laporkan insiden melalui jalur resmi.|Kirim ulang agar semua tahu konteksnya.|Tim membutuhkan konfirmasi. Bagaimana menghubungi pelapor?|Lewat petugas berwenang secara pribadi.|Panggil namanya di rapat terbuka.
Cek jam terima di warung dan cocokkan dengan laporan.|Gunakan rekap bulanan saja.|Catatan mana yang menunjukkan waktu tiba?|Tanda terima yang dikonfirmasi pedagang.|Surat jalan saat kendaraan berangkat.|Rekapnya hijau. Bagaimana memastikan tiga keluhan tidak terlewat?|Ambil sampel pengiriman termasuk yang dikeluhkan.|Periksa transaksi yang tepat waktu saja.|Jika 94 dari 100 paket tepat waktu, bagaimana melaporkan target 95%?|Belum tercapai, selisih satu poin persentase.|Tercapai karena perbedaannya kecil.
Bagikan angka agregat yang sudah diperiksa.|Bagikan daftar penunggak beserta alamat.|Apa yang perlu disertakan agar angka dapat diperiksa?|Sumber, periode dan cara menghitung.|Slogan keberhasilan program.|Bagaimana mengurangi risiko bagi anggota?|Batasi data pribadi dan perbaiki rilis.|Tambahkan foto agar mudah dikenali.|Foto stok kosong ternyata dari tahun lalu. Apa yang diterbitkan?|Koreksi disertai tanggal dan keadaan terbaru.|Foto lama dengan judul baru.
Gunakan jam barang diterima.|Gunakan jam berangkat.|Siapa yang dapat mengonfirmasi jam itu?|Penerima di warung.|Petugas yang hanya melihat truk keluar.|Jika barang tertahan di jalan, apa yang luput dari catatan?|Durasi perjalanan dan keterlambatan.|Warna kendaraan.|Dua catatan berbeda. Apa tindak lanjutnya?|Cek bukti waktu dan catat koreksi.|Ambil waktu yang paling awal.
Uji jalur timur jika kondisinya aman.|Langsung gunakan untuk semua muatan.|Apa yang diperiksa sebelum uji jalan?|Keamanan jalur dan kapasitas gerobak.|Harga jual barang saja.|Gang ternyata sempit. Apa yang harus diubah?|Batasi muatan dan periksa jalur lain.|Paksa jadwal tetap sama.|Air naik lagi. Bagaimana mengatur pengiriman?|Hentikan rute berbahaya dan beri tahu penerima.|Biarkan semua pengiriman berangkat tanpa tinjauan.
Batasi akses ke petugas yang berwenang.|Bagikan daftar lengkap ke seluruh desa.|Bagaimana peserta rapat memahami keluhan?|Sajikan ringkasan anonim.|Bagikan nomor pelapor.|Kalau ada anggota keberatan, bagaimana memperbaikinya?|Batasi akses dan samarkan identitas.|Tambahkan alamat lengkap.|Pelapor mau diwawancara. Apa langkah pertama?|Minta persetujuan dan jelaskan penggunaan keterangannya.|Rekam dan sebarkan tanpa izin.
Kirim pemberitahuan resmi sebelum warung buka.|Tunggu pedagang menelepon sendiri.|Bagaimana memastikan kabar sudah sampai?|Minta konfirmasi dari setiap penerima.|Hitung jumlah pesan terkirim saja.|Warung telanjur menunggu. Bagaimana menanganinya?|Berikan perkiraan waktu baru dan kontak petugas.|Jangan menghubungi sebelum pengiriman selesai.|Ada warung tanpa akses grup. Apa solusinya?|Sediakan jalur telepon cadangan.|Anggap otomatis sudah tahu.
Gunakan daftar sah yang masih berlaku.|Pilih harga yang paling tinggi.|Apa yang perlu dilihat pada daftar?|Tanggal berlaku dan persetujuannya.|Ukuran huruf saja.|Jika harga keliru terlanjur dipakai, apa prioritasnya?|Verifikasi selisih dan koreksi transaksi terdampak.|Biarkan sampai bulan depan.|Harga berubah lagi. Siapa yang memperbarui papan?|Petugas yang ditunjuk dengan pemeriksaan ulang.|Siapa saja yang mendengar kabar.
Tahan pembayaran ganda dan cocokkan faktur.|Bayar kedua faktur dahulu.|Apa yang dicocokkan?|Nomor pengiriman, jumlah barang dan mutasi.|Warna kertas faktur.|Jika sudah terbayar dua kali, apa langkah awal?|Konfirmasi pemasok dan telusuri pengembalian.|Catat sebagai pembelian baru.|Duplikat terkonfirmasi. Bagaimana mencegah pengulangan?|Validasi nomor unik sebelum pembayaran.|Hanya mengganti warna map.
Boleh, dengan bukti pemesanan masing-masing.|Gabungkan seluruh utang atas nama tetangga.|Bagaimana menentukan bagian masing-masing?|Catat kuantitas dan pembayaran per warung.|Bagi utang rata tanpa persetujuan.|Tetangga keberatan. Bagaimana memperbaiki kesepakatan?|Pisahkan kewajiban dan minta persetujuan.|Biarkan satu nama menanggung semuanya.|Uang muka kurang. Apa pilihan yang aman?|Kurangi jumlah pesanan sesuai dana.|Kirim seluruh stok dengan tempo tak terbatas.
Mulai saat warga tiba.|Mulai saat petugas melayani.|Bagaimana merekam waktu kedatangan?|Ambil nomor antrean bertanda waktu.|Pakai jam selesai layanan.|Bagian mana yang terlewat?|Waktu menunggu sebelum pelayanan.|Waktu petugas pulang.|Antrean memuncak pada hari pasar. Apa tindakan berikutnya?|Uji jadwal bergilir lalu ukur ulang.|Hentikan pencatatan pada jam sibuk.`.split('\n').map(s=>s.split('|'))
export const condition=q=>q.trim().endsWith('?')?q:q.trim()+' Apa langkah Anda, Ahmad?'
export function round(i,n,last=true){
const k=i<12?i:12+(i-12)%8,[intro,proof,ask]=profile(i),a=cases[k]
switch(n){
case 0:return [intro+' '+ask,a[0],a[1]]
case 1:return a.slice(last?2:5,last?5:8)
case 2:return [last?'Bukti apa yang kita lampirkan untuk mendukung langkah tadi?':'Agar kita bisa memeriksa kembali keputusan tadi, bukti mana yang paling relevan?',proof+'.','Ringkasan lisan tanpa rujukan transaksi atau tanggal.']
case 3:return [last?'Setelah bukti diperiksa, ada perkembangan baru. '+a[8]:'Tanpa bukti yang cukup kita perlu lebih berhati-hati. '+a[8],a[9],a[10]]
case 4:return [last?'Bagaimana kita memastikan keputusan ini berhasil?':'Masalah itu mungkin muncul lagi. Bagaimana kita mengecek perbaikannya?','Tetapkan penanggung jawab dan waktu pemeriksaan, lalu bandingkan hasil dengan sasaran.','Tutup laporan segera setelah rencana disetujui.']
default:throw Error('Pertemuan sudah selesai')
}}
// Urutan sepadan dengan enam pertemuan setiap bab di story.js.
const followups=`Apa yang perlu dicantumkan di surat tugas?|Hak melihat data dan batas peran pendamping.|Kuasa penuh pendamping untuk mengganti pengurus.
Bagaimana menguji rencana pertumbuhan?|Batasi pesanan pertama dan ukur pengaruhnya pada kas.|Beli stok untuk setahun agar segera terlihat hasilnya.
Apa yang menentukan waktu penerimaan Mang Ujang?|Saat barang benar-benar diterima warung.|Saat sopir berangkat dari gudang.
Bagaimana kita menyampaikan keluhan Ceu Popon saat rapat?|Pakai kode warung dengan persetujuannya.|Tampilkan tangkapan layar berisi nama lengkap.
Kalau hujan turun lagi, apa yang perlu kita pastikan?|Jalur pengganti aman dan mampu dilalui.|Waktu tempuh pada hari cerah saja.
Jika 94 dari 100 paket tepat waktu, bagaimana hasilnya?|Kurang satu poin persentase dari target.|Sudah memenuhi target karena mendekati 95%.
Apakah selisih omzet dan kas selalu berarti kerugian?|Belum tentu, periksa piutang dan waktu pembayaran.|Ya, seluruh selisih pasti hilang.
Apa yang membuktikan dua faktur merujuk transaksi yang sama?|Cocokkan surat jalan, tanggal dan jumlah barang.|Cukup lihat kemiripan nomor.
Apa yang kita ukur saat ikut truk?|Waktu tempuh, waktu bongkar dan hambatan di rute.|Hanya panjang jalur di peta.
Bagaimana menguji kelonggaran pembayaran?|Tetapkan plafon uji dan pantau pelunasan.|Pakai jumlah pelanggan baru sebagai satu-satunya ukuran.
Bagaimana melaporkan hasil uji yang belum lengkap?|Jelaskan keterbatasan dan tanggal evaluasi.|Umumkan semua jalur siap.
Setelah jalur dibuka, apa yang kita tinjau tiap minggu?|Keluhan, ketepatan pengiriman dan arus kas.|Jumlah pesanan baru saja.
Siapa bisa mengubah jadwal pengiriman?|Manajer distribusi sesuai mandatnya.|Notulis rapat.
Mengapa persetujuan dipisahkan dari pencatatan?|Ada pemeriksaan oleh pihak lain.|Agar transaksi tidak perlu diperiksa.
Apa yang harus dilakukan ketika tanda tangan sah belum tersedia?|Tahan proses dan hubungi pejabat berwenang.|Isi persetujuan atas nama pejabat.
Kalau pengawas mengurus jadwal, apa risikonya?|Pengawas menilai pekerjaannya sendiri.|Kebutuhan pengawasan otomatis berkurang.
Dari mana sampel pengawasan diambil?|Daftar transaksi lengkap beserta pengecualian.|Berkas pilihan unit yang diawasi.
Apa isi notulen agar tidak ada saling lempar tanggung jawab?|Pemilik, tindakan, wewenang dan tenggat.|Nama semua peserta tanpa pembagian tugas.
Biaya apa yang dapat menghapus manfaat diskon?|Biaya penyimpanan dan risiko stok tak terjual.|Biaya rapat bulan lalu yang sudah dibayar.
Selain plafon, apa yang diperiksa di bank?|Syarat, biaya dan waktu pencairan.|Jumlah nasabah bank.
Berapa selisih dari selera 40 juta sampai batas toleransi 48 juta?|Rp8 juta.|Rp40 juta.
Berapa pelampauan jika eksposur 51 juta dan batas 48 juta?|Rp3 juta.|Rp11 juta.
Apa yang dilakukan sesudah faktur susulan ditemukan?|Hitung ulang eksposur dan simpan jejak revisi.|Pertahankan angka lama sampai tahun depan.
Apakah kapasitas 80 juta menghapus kewajiban eskalasi?|Tidak, toleransi sudah terlampaui.|Ya, organisasi masih mampu menanggungnya.
Bagaimana menilai apakah laporan terlambat?|Bandingkan waktu kejadian, batas pelaporan dan waktu diterima.|Periksa tanggal cetak sampul saja.
Apa bukti bahwa lampiran yang hilang sudah sampai?|Konfirmasi penerimaan berkas lengkap.|Tanggal penyusunan draf.
Bagaimana melindungi staf yang melapor?|Batasi akses identitas pada petugas berwenang.|Sampaikan identitasnya kepada seluruh unit.
Mengapa pelaporan tidak boleh menunggu kunjungan selesai?|Pengawas perlu waktu untuk merespons pelanggaran hari ini.|Agar acara kunjungan segera dibatalkan.
Apa yang bisa Raka terbitkan?|Ringkasan terverifikasi tanpa identitas penunggak.|Daftar tagihan dan kontak pribadi anggota.
Bagaimana Abah memeriksa tindak lanjut?|Bandingkan bukti pelaksanaan dengan tenggat dalam laporan.|Anggap selesai ketika laporan dikirim.
Berapa ruang pembayaran dari saldo 34,2 juta jika minimum 23 juta?|Rp11,2 juta.|Rp15 juta.
Setelah pencairan 45 dari plafon 60 juta, berapa cadangan fasilitas?|Rp15 juta.|Rp23 juta.
Berapa target penagihan gabungan sebelum 2 September?|Minimal Rp10,5 juta.|Rp5 juta tanpa tenggat.
Apa alternatif bagi warung yang masih membutuhkan stok saat zona merah?|Pesanan kecil yang dibayar tunai.|Tempo baru tanpa persetujuan.
Siapa yang berwenang memutuskan pemakaian sisa fasilitas jika penagihan gagal?|Rapat pengurus.|Petugas administrasi sendiri.
Bagaimana syarat pengiriman Pak Darman sampai tagihan lunas?|Pengiriman baru dibayar tunai.|Tambahkan pengiriman baru ke utang lama.
Mengapa lingkup distribusi perlu periode yang jelas?|Agar sasaran dan data bisa dibandingkan dalam rentang yang sama.|Agar risiko di luar periode tidak pernah ditinjau lagi.
Bekas air setinggi lutut memberi petunjuk tentang apa?|Kerentanan stok dan akses ketika banjir.|Kepastian banjir terjadi setiap hari.
Apa indikator dampak sosial keterlambatan?|Warung kehilangan pembeli dan akses pasokan.|Jumlah rapat di kantor.
Kapan plafon usulan boleh menjadi acuan resmi?|Setelah disahkan pihak berwenang dan berlaku.|Sejak pertama kali disebut dalam diskusi.
Bagaimana menguji kesiapan pemasok cadangan?|Uji pesanan kecil dan ukur waktu pemulihan.|Simpan nomor kontak tanpa pengujian.
Kapan kriteria sementara harus ditinjau menurut rencana?|Paling lambat rapat Desember.|Hanya jika ada kerugian besar.
Apakah SOP yang ditandatangani membuktikan pengingat dikirim?|Belum, periksa bukti pelaksanaan.|Ya, tanda tangan sudah cukup.
Bagaimana menilai pengingat yang terlambat?|Bandingkan tanggal pesan dengan jatuh tempo.|Hitung semua pesan sama efektifnya.
Berapa frekuensi 12 keterlambatan dari 50 faktur?|24 persen.|12 persen.
Apa yang mendukung penurunan skor setelah pengendalian?|Hasil uji bahwa pengendalian bekerja.|Jumlah halaman prosedur.
Data apa yang diperlukan untuk menilai potensi rugi dalam rupiah?|Nilai tagihan terpapar dan kemungkinan pemulihan.|Persentase keterlambatan saja.
Bagaimana mengatasi beda penilaian antara pengawas dan unit?|Dokumentasikan selisih dan uji buktinya.|Gunakan skor terendah tanpa penjelasan.
Apa prioritas ketika biaya program melebihi dana?|Risiko di atas toleransi dengan tindakan yang efektif.|Program dengan harga tertinggi.
Apa tanda pengguna sudah menguasai aplikasi?|Mampu memproses transaksi uji dengan benar.|Nama tercantum dalam daftar distribusi aplikasi.
Bagaimana memeriksa hasil tindakan menjelang hujan?|Inspeksi rak dan aliran drainase.|Lihat foto gudang tahun lalu.
Apa indikator keberhasilan penagihan?|Rasio tunggakan turun sampai batas 10 persen atau lebih rendah.|Jumlah surat pengingat saja.
Apa yang diperiksa setelah biaya program dibayar?|Hasil uji dan risiko yang masih tersisa.|Kuitansi sebagai bukti tunggal efektivitas.
Apa yang perlu dilampirkan jika batas masih terlampaui?|Penyebab, tindakan koreksi, pemilik dan tenggat baru.|Permintaan agar warna indikator diganti.
Siapa pemilik keputusan akhir dalam rapat?|Pengurus koperasi sesuai kewenangannya.|Tim pendamping dari luar.
Bagaimana menjaga objektivitas pengujian?|Penguji terpisah dari penyusun.|Penyusun menetapkan sendiri bahwa kontrolnya efektif.
Jika formulir tetap dipakai, bagaimana menambahkan bukti?|Lampiran yang dihubungkan ke setiap entri.|Bukti disimpan tanpa nomor rujukan.
Bagaimana memasukkan sudut pandang anggota?|Undang dua pemilik warung untuk menguji asumsi.|Anggap pendapat staf mewakili semua warung.
Siapa yang menyusun draf sebelum 15 Oktober?|Ambu Haseum dan Cepot.|Tim pendamping mengambil alih.
Apa tindak lanjut untuk dua syarat yang tertunda?|Catat alasannya, buat daftar bukti sementara dan jadwalkan peninjauan.|Tutup kedua syarat sebagai selesai.`.split('\n').map(s=>s.split('|'))
export function missionRound(c,k,positive){
let [q,a,b]=followups[c*6+k]
return [(positive?'':'Sebelum kita lanjut, mari periksa kembali keputusan itu. ')+q,a,b]
}
