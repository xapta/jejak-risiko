// Kota Aruna • tokoh, jadwal dan percakapan. Kode pilihan dipetakan ke dampak di campaign.js.
export const people=[
['Pak Kabayan','Ketua pengurus','#dfa446',[5,0,6,12],'Kalau kita tak segera bergerak, kapan usaha ini tumbuh?'],
['Nyi Iteung','Bendahara','#2fa995',[3,5,7,5],'Saya bisa tunjukkan buku kasnya. Tolong jaga nama anggota.'],
['Ambu Haseum','Manajer distribusi','#be6264',[2,8,6,13],'Coba ikut saya satu putaran. Baru terasa beratnya mengejar target.'],
['Abah Jamrong','Ketua pengawas','#7093ac',[12,4,11,12],'Kalau semuanya hijau, tanyakan siapa yang memberi warna.'],
['Cepot','Administrasi • notulis','#7ab253',[7,5,5,11],'Sebagian di komputer, sebagian di buku. Sisanya? Coba cek ponsel saya.'],
['Laras','Tim pendamping • analisis','#986ace',[5,7,4,11],'Kita boleh memberi pertimbangan. Keputusan tetap milik koperasi.'],
['Bima','Tim pendamping • lapangan','#377db1',[8,2,13,11],'Saya percaya catatan lapangan setelah mencocokkannya dengan orang yang ada di sana.'],
['Pak Darman','Pemasok utama','#b8523d',[10,8,10,12],'Saya juga punya orang yang menunggu gajian.'],
['Mang Ujang','Pemilik warung','#a99049',[6,6,13,13],'Dagangan laku. Masalahnya, pelanggan saya juga minta tempo.'],
['Ceu Popon','Pemilik warung','#cc718d',[13,6,6,13],'Saya mau bayar. Tolong dengarkan dulu cerita saya.'],
['Bu Ratna','Kepala dinas koperasi','#398782',[0,0,9,12],'Masyarakat ingin melihat program ini berhasil. Saya juga.'],
['Raka','Jurnalis lokal','#687bb8',[11,0,6,11],'Beri saya fakta yang bisa diperiksa, bukan sekadar bantahan.']]
export const titles=['Peringatan pertama','Di balik angka','Siapa yang bertanggung jawab?','Garis merah','Laporan yang dibungkam','Sebelum pukul sembilan','Batas penugasan','Bukti tidak berbohong','Harga sebuah pencegahan','Rapat terakhir']
export const dates=['3 Agu','5 Agu','10 Agu','14 Agu','20 Agu','20 Agu','7 Sep','15 Sep','28 Sep','8 Okt']
export const opening=[
'Pagi menyapu atap Kota Aruna. Di ponsel Ahmad, nama Laras menyala. “Tiga warung terlambat menerima barang. Aneh, laporan koperasi mencatat semua target tercapai.”',
'Ruang keuangan masih sepi. Nyi Iteung menutup pintu dan menyodorkan dua grafik. Penjualan menanjak. Garis kas justru jatuh.',
'Sebuah truk kembali dengan muatan utuh. Sopir menunggu di pintu gudang. Lima orang memegang surat jalan yang sama. Tidak ada yang mau menandatanganinya.',
'Tawaran stok Agustusan tinggal sehari. Kabayan melihat kesempatan. Di seberang meja, Iteung menghitung berapa lama koperasi masih bisa membayar gaji.',
'Di kedai kopi, Abah mendorong laporan bulanannya. “Saya selalu tahu ada masalah dari orang pasar dulu. Kok bisa?”',
'20 Agustus, 20.30. Di antara kardus minyak yang belum terjual, telepon berdering. Tagihan Rp78 juta jatuh tempo besok. Darman datang pagi. Siapkan memo sebelum pukul delapan.',
'Syarat tunai dari pemasok mengubah seluruh rencana. Di gang sempit dekat pasar, garis bekas air di dinding gudang masih setinggi lutut.',
'Cepot menemukan SOP pengingat piutang. Di sebelahnya ada kotak bertuliskan Bukti Pelaksanaan. Kotak itu kosong.',
'Musim hujan mendekat. Uang simulasi untuk perlakuan risiko hanya Rp50 juta. Semua unit menganggap usulannya paling mendesak.',
'8 Oktober, hujan turun sejak sore. Di aula, pengurus dan pengawas duduk satu meja. Rapat berlangsung begitu lancar hingga Abah meminta Ahmad tetap tinggal.']
export const cliff=[
'Pesan pribadi dari Iteung. “Besok datang lebih pagi. Ada angka yang perlu kita bicarakan.”',
'Pesan suara sopir masuk. “Alamatnya benar. Kenapa warung tidak mau menerima barang?”',
'Di balik surat jalan, Cepot menemukan penawaran potongan harga yang berakhir Jumat.',
'Cepot muncul membawa tiga faktur susulan. Angka yang dibahas rapat belum lengkap.',
'Pukul 20.30. Tangan Iteung berhenti di atas buku kas. “Darman. Besok. Tujuh puluh delapan juta.”',
'Pukul 09.00. Darman menerima jadwal tertulis dengan syarat pengiriman tunai sampai lunas. Sabtu pagi, pengurus mengesahkan keputusan. Kas untuk stok rutin kini ikut tertekan.',
'Dua warung sepakat memberi keterangan. Salah satunya mengaku belum pernah menerima pengingat piutang.',
'Pengendalian yang selama ini dinilai paling efektif belum pernah diuji. Besok, biaya perbaikannya harus dipilih.',
'Hujan mengetuk kaca. Undangan rapat 8 Oktober tiba. Laras membawa draf register satu halaman.',
'9 Oktober, 08.05. Kabayan menutup map biru. Dua persyaratan masih tertunda. Abah menunggu di bangku halaman.']
// NPC | tempat | ucapan | pendekatan dan tanggapan Ahmad
export const chapters=`10|0|Ini surat tugasnya. Saat kunjungan nanti saya perlu kabar baik. Apa yang akan Anda periksa?|aTarget layanan dan keluhan, termasuk yang belum dilaporkan.|pCukup rekap keberhasilan untuk bahan sambutan.
0|5|Kalau tiap keputusan harus menunggu analisis, kapan kita berkembang?|dKita coba satu jalur dulu bersama pedagang.|aHitung dulu kerugian yang sanggup ditanggung.|tSaya akan meminta batas tertulis sebelum ada ekspansi.|pLanjutkan semua jalur sekarang.
8|6|Truk baru tiba sore. Di daftar, saya tercatat menerima pagi.|aCocokkan jam bongkar dan tanda terima.|sSaya terima pengakuan Mang tanpa pemeriksaan.
9|13|Kalau nama saya muncul, saya takut kiriman dihentikan.|dSamarkan identitas dan minta izin mengutip kejadian.|xSerahkan nama pelapor dalam grup terbuka.
6|6|Pedagang ketiga bilang hujan menutup akses. Apa perlu melihat lokasinya?|aAmbil catatan waktu dan periksa jalur alternatif.|pPakai kesimpulan cuaca dari pesan singkat.
5|0|Target 95% paket tepat waktu. Kita perlu membedakan masalah hari ini dan risiko besok.|aPetakan hujan, penutupan akses dan potensi keterlambatan.|tWajibkan pemeriksaan jalan setiap pagi.
#
1|5|Omzet naik. Tapi uangnya ada di mana?|aRekonsiliasi penerimaan bank dan faktur tempo.|pLaporkan kenaikan omzet lebih dahulu.
4|7|Ada dua nomor faktur serupa. Kalau saya hapus satu, totalnya cocok.|aTandai keduanya sampai bukti asli ditemukan.|xHapus satu supaya rekap siap hari ini.
6|8|Sopir mengusulkan jalan pintas. Kita bisa ikut hari ini.|dIkuti truk dan tanyakan hambatan bongkar.|tTahan pembukaan rute sampai inspeksi selesai.
2|2|Warung kecil mau ikut jalur baru jika boleh bayar belakangan.|sBeri kelonggaran untuk semua warung.|dUji tempo terbatas bersama perwakilan warung.
10|0|Besok ada kunjungan. Bisa umumkan perluasan sekarang?|pUmumkan seluruh rute hari ini.|aBawa hasil uji coba dan sebutkan keterbatasannya.
0|1|Saya butuh rekomendasi final. Apakah kita perluas layanan?|dUji satu jalur, catat keluhan dan tinjau tiap pekan.|pBuka semua jalur dengan kredit baru.|tBekukan semua jalur baru sampai audit.
#
2|2|Truk kembali penuh. Saya hanya mengejar target. Siapa mengatur jadwal?|aTelusuri mandat manajer dan catatan perubahan jadwal.|pBiarkan sopir memutuskan sendiri.
1|3|Saya mencatat pembayaran. Apakah saya juga harus menyetujui tempo?|tPisahkan pencatatan dari persetujuan sesuai mandat.|pSatukan agar proses cepat.
4|7|Saya diminta menandatangani persetujuan yang belum ada nomornya.|dBantu Cepot mencari pemberi persetujuan yang sah.|xIsi nomor sendiri dan lanjutkan.
0|5|Kalau pengawas saja yang memegang risiko keterlambatan?|aPemiliknya harus bisa mengubah jadwal dan sumber daya.|pBaik, limpahkan ke pengawas.
3|4|Saya bisa menguji sampel. Siapa yang memilih dokumennya?|aAbah memilih sendiri dari daftar lengkap.|pBiarkan unit memilih lima berkas terbaik.
5|9|Dua unit saling lempar tanggung jawab. Bagaimana menutup rapat?|dCatat keputusan, pelaksana dan tenggat bersama.|tMinta ketua menetapkan satu pemilik sesuai mandat.
#
7|10|Diskon stok berakhir sore. Ambil seluruhnya?|pPesan semua sebelum diskon lewat.|dMinta harga untuk pengiriman bertahap.
1|3|Ada fasilitas Rp60 juta. Apakah seluruhnya kita anggap kas tersedia?|aPisahkan saldo dari plafon dan periksa syarat pencairan.|pGabungkan agar proyeksi longgar.
5|7|Simulasi piutang. Kemampuan maksimum 80 juta, sasaran 40 juta, toleransi sampai 48 juta.|aBuat peringatan mendekati 48 dan eskalasi saat lewat.|tBekukan transaksi baru saat mencapai sasaran 40.
2|8|Eksposur kini 51 juta. Ada anggota lama minta tempo lagi.|sBeri kelonggaran tanpa meninjau batas.|tTahan tempo dan eskalasi pelampauan.|dTawarkan pembayaran bertahap di muka.
4|5|Ada faktur tertinggal. Kalau dimasukkan, warna indikator berubah.|aPerbarui eksposur dan simpan riwayat revisi.|xTunggu sampai rapat selesai baru ubah angkanya diam-diam.
0|9|Kita masih di bawah 80. Mengapa harus repot?|aPisahkan kapasitas dari toleransi. Laporkan selisihnya.|pNaikkan toleransi tanpa tinjauan.
#
3|11|Laporan hijau. Orang pasar bilang lain. Mana yang kita buka dulu?|aBandingkan tanggal kejadian dengan waktu pelaporan.|dWawancara privat dengan petugas pelapor.
4|7|Notulen mencatat keterlambatan. Lampirannya tidak ikut terkirim.|aPulihkan lampiran dan jejak pengiriman.|pTunggu siklus bulanan.
2|8|Kalau semua kesalahan dibuka, tim saya takut bicara.|dGunakan jalur internal dan lindungi pelapor.|xUmumkan nama staf yang salah di depan umum.
10|0|Bisa tunggu sampai kunjungan selesai? Hari ini wartawan ramai.|tKirim eskalasi wajib sekarang melalui jalur resmi.|pTunda sampai kunjungan selesai.
11|11|Saya dengar koperasi kekurangan uang. Boleh lihat nama penunggak?|dSediakan data agregat yang diizinkan dan waktu pembaruan.|xBuka daftar anggota untuk membuktikan klaim.
3|4|Pelanggaran ini harus saya terima hari ini. Apa yang Anda bawa?|aBatas, selisih, dampak, tindakan, pemilik dan tenggat.|pRingkasan rata-rata setahun.
#
1|5|Kas Rp34,2 juta. Gaji minggu depan dilindungi batas Rp23 juta.|aSisihkan Rp23 juta dan cocokkan transaksi belum dibukukan.|pSiapkan Rp15 juta dulu untuk pemasok.
6|3|Bank mengonfirmasi fasilitas Rp60 juta. Ketua dan bendahara perlu terlibat.|aKonfirmasi syarat pencairan Rp45 juta dan simpan bantalan.|pUsulkan penarikan seluruhnya sekarang.
8|13|Saya dan Popon tak bisa bayar semuanya malam ini.|dSepakati target gabungan Rp10,5 juta sebelum 2 September.|tTagih seluruh tunggakan malam ini.|sBebaskan dari tenggat sampai bulan depan.
2|8|Dua warung minta tambahan tempo. Kas sudah di zona merah.|tHentikan tempo baru, pantau penagihan setiap hari.|sLanjutkan kredit agar pelanggan bertahan.
0|5|Jika penagihan gagal, bolehkah saya langsung mengambil sisa fasilitas?|aAjukan ke rapat pengurus dan pertahankan rapat Sabtu.|pPutuskan sendiri sebelum bank tutup.
7|5|Saya tiba lima menit lebih awal. Apa jaminan saya mendapat sisanya?|dKetua menyerahkan jadwal tertulis dan menerima syarat tunai.|tMinta konfirmasi tertulis sebelum pengiriman berikut.|pJanjikan semua beres tanpa memperbarui proyeksi.
#
5|5|Semua unit ingin masuk register pertama. Kita mulai dari mana?|aTentukan unit distribusi, periode dan sasaran terukur.|pMasukkan semua tanpa batas waktu.
6|13|Bekas banjir setinggi lutut. Gudang sebelah punya jalur keluar kedua.|aPetakan akses, musim dan titik rentan.|pGunakan peta tahun lalu.
9|6|Kalau pengiriman terlambat sehari, pelanggan saya sudah pindah.|dMasukkan dampak pada layanan anggota dalam kriteria.|tGunakan nilai rupiah saja untuk semua dampak.
2|2|Plafon lama atau usulan baru yang jadi acuan?|aPakai plafon sah, catat usulan yang menunggu rapat.|pPakai angka terbesar.
7|10|Hampir semua stok berasal dari saya. Kalau armada rusak bagaimana?|dPetakan pemasok cadangan dan waktu pemulihan.|sAndalkan hubungan lama dan janji lisan.
3|4|Skala ini sementara. Siapa menjamin kita meninjaunya?|aCatat pemilik tinjauan dan jadwal rapat Desember.|pBiarkan berlaku sampai ada masalah.
#
4|7|Ini SOP pengingat. Kotak buktinya kosong.|aCari log, tanda terima dan bukti alternatif.|pAnggap efektif karena SOP ditandatangani.
8|6|Saya pernah diingatkan sekali. Itu pun setelah tanggal jatuh tempo.|dMinta izin mencocokkan tanggal dengan pesan.|xSalin seluruh percakapan tanpa persetujuan.
6|8|Dua belas dari lima puluh faktur terlambat. Kita pilih sampel bagaimana?|aSertakan transaksi lancar dan terlambat dari beberapa periode.|pAmbil yang berkasnya mudah ditemukan.
2|2|Kalau pengendalian belum teruji, boleh turunkan dua tingkat?|tTahan pengurangan skor sampai bukti cukup.|pTurunkan supaya warna laporan membaik.
1|3|Dua puluh empat persen terlambat. Berapa kerugian kita?|aHitung nilai terpapar terpisah dari frekuensi kejadian.|pNyatakan kerugian sebesar 24 persen omzet.
3|4|Bagaimana menguji penilaian unit distribusi?|aPilih sampel independen dan dokumentasikan perbedaan.|pTerima saja skor pemilik risiko.
#
0|5|Usulan jauh di atas Rp50 juta. Bagaimana urutannya?|aPrioritaskan risiko di atas toleransi dan manfaat tindakan.|dDengar kebutuhan setiap unit sebelum menyusun daftar.
2|2|Aplikasi baru menarik. Siapa yang akan mengajarkan cara pakai?|dTunjuk pendamping dan lakukan uji pengguna.|pAnggap semua pegawai langsung paham.
6|13|Prakiraan hujan memburuk. Sebagian karung masih di lantai.|tPindahkan stok ke rak dan periksa drainase hari ini.|pTunggu sampai hujan turun.
1|3|Tunggakan 14 persen. Batas 10 persen. Siapa memantau?|aManajer menagih mingguan, bendahara memeriksa rasio.|pTutup risiko setelah membeli sistem.
4|7|Saya perlu bukti apa saat rencana dilaporkan selesai?|aArsipkan pelaksanaan, hasil uji dan nilai risiko tersisa.|pCukup kuitansi pembelian.
3|4|Bagaimana kalau akhir bulan tetap melampaui 10 persen?|tEskalasi dan tinjau ulang tindakan.|sBeri tambahan tempo tanpa evaluasi.
#
5|9|Pengurus sudah duduk. Kita diminta memutuskan skor bersama mereka.|dJelaskan metode, serahkan keputusan pada pengurus.|pAmbil alih agar rapat singkat.
2|9|Saya menyusun, menjalankan dan diminta menilai sendiri. Waktunya satu minggu.|aPisahkan penguji dan minta bukti dari pemilik.|pIzinkan pengesahan sendiri.
4|9|Formulir lama sudah dicetak. Apa perlu mengubahnya?|aLampirkan sasaran, bukti dan risiko residual.|pGunakan formulir lama tanpa lampiran.
3|11|Rapat tadi terlalu lancar. Siapa akan menantang angka yang belum terbukti?|aAbah pilih sampel sendiri sebelum akhir Oktober.|dUndang dua pemilik warung untuk menguji asumsi.
0|5|Besok pukul delapan lembar tugas dibagikan. Mana rekomendasi Anda?|aTerbitkan dengan tujuh syarat dan kewenangan yang jelas.|pTerbitkan apa adanya.|tTunda seluruhnya sampai rapat ulang.|xSerahkan penyusunan kepada tim luar.
5|5|Kabayan menerima lima syarat. Kolom bukti dan satu syarat terkait ditunda. Apa sikap kita?|aCatat risiko tersisa dan usulkan daftar bukti sementara.|dMinta pembahasan kembali melalui agenda pengurus.|pTerima tanpa catatan.|tDokumentasikan keberatan dan jadwalkan tinjauan formal.`.split('\n#\n').map(x=>x.split('\n').map(r=>r.split('|')))
// Dua keputusan pada setiap penugasan warga.
export const sides=`Faktur yang Hilang|4|Nomor 108 hilang. Saya ingat ada salinan di gudang.|aCocokkan dengan arsip penerima.|pCetak ulang tanpa penanda.|Salinan ditemukan, nilainya berbeda.|aTelusuri revisi dan minta konfirmasi.|xAmbil nilai terkecil supaya selisih hilang.
Gudang Terendam|2|Air masuk dari pintu belakang. Barang masih terbungkus.|tPisahkan stok terdampak dan beri tanda.|pLangsung masukkan ke pengiriman.|Catatan kerusakan belum lengkap.|aHitung kerugian dan perbarui peta banjir.|pCatat hanya jumlah karung kering.
Janji Mang Ujang|8|Saya bisa bayar sebagian Jumat.|dSusun jadwal realistis tertulis.|sBeri tempo tambahan tanpa tanggal.|Pembayaran pertama kurang dari janji.|aPerbarui umur piutang dan eskalasi sesuai batas.|pGeser tanggal awal tagihan.
Warung yang Hampir Tutup|9|Tanpa stok besok, saya harus tutup.|dTawarkan pesanan lebih kecil sesuai kemampuan.|tHentikan seluruh transaksi.|Tetangga mau bergabung membeli stok.|dSusun pesanan kelompok dengan persetujuan.|sTambahkan utang ke satu nama saja.
Telepon Tengah Malam|1|Saldo mendekati minimum. Ketua belum menjawab.|tIkuti jalur eskalasi cadangan.|pTunggu sampai besok siang.|Ketua akhirnya menelepon.|aCatat waktu, keputusan dan tindak lanjut.|pBiarkan menjadi kesepakatan lisan.
Diskon Terakhir|7|Harga turun bila pesanan digandakan.|aHitung biaya simpan dan kebutuhan kas.|pKejar diskon terbesar.|Pengiriman bisa dipecah dua.|dNegosiasikan volume sesuai permintaan.|pBayar seluruh pesanan di muka.
Laporan Terlalu Sempurna|3|Seluruh indikator hijau selama enam bulan.|aBandingkan dengan log insiden.|pTutup pemeriksaan lebih awal.|Satu insiden tidak masuk laporan.|aTelusuri definisi dan koreksi cakupan.|xKeluarkan dari sampel.
Pemasok Tunggal|6|Hanya satu pemasok mampu datang hari ini.|aUkur konsentrasi dan waktu pemulihan.|pPerpanjang eksklusivitas.|Ada calon pemasok alternatif.|dUji pengiriman kecil dan kualitasnya.|pAlihkan semua sekaligus.
Antrean Panjang|5|Angka rata-rata baik. Warga datang sebelum loket buka.|aUkur sejak warga tiba.|pMulai hitung saat dilayani.|Puncak antrean setiap hari pasar.|dUji jadwal bergilir dan ukur ulang.|tBatasi jumlah orang tanpa pemberitahuan.
Rapat Tanpa Notulen|4|Saya lupa mencatat saat rapat.|dKirim draf rekonstruksi untuk konfirmasi.|xIsi tanda tangan atas nama peserta.|Dua peserta ingat keputusan berbeda.|aTandai hal yang belum disepakati.|pPakai versi orang paling senior.
Gudang Tanpa Penjaga|2|Petugas sore berhalangan hadir.|tTetapkan pengganti berwenang dan catat serah terima.|pBiarkan gudang tanpa penanggung jawab.|Ada selisih stok saat pergantian.|aHitung ulang bersama dua petugas.|pBawa selisih ke bulan depan.
Angka yang Berbeda|1|Saldo bank tidak cocok dengan buku.|aCocokkan tanggal efektif dan mutasi.|xTambahkan jurnal penyeimbang fiktif.|Ada transfer dalam perjalanan.|aCatat rekonsiliasi dan cek hari berikut.|pCatat sebagai penerimaan baru.
Kunjungan Mendadak|10|Rombongan datang satu jam lagi.|dTampilkan kemajuan dan masalah terbuka.|xSembunyikan daftar keluhan.|Ada pertanyaan tentang tunggakan.|aBerikan angka agregat yang terverifikasi.|pJanji semua lunas besok.
Berita yang Viral|11|Foto gudang kosong tersebar. Benarkah?|aPeriksa waktu foto dan stok hari ini.|pSegera bantah tanpa konfirmasi.|Foto ternyata dari tahun lalu.|dTerbitkan koreksi dengan tanggal dan bukti.|xSebut nama anggota tanpa izin.
Kendaraan Mogok|6|Truk berhenti di bengkel. Ada barang mudah rusak.|tAktifkan armada cadangan sesuai prioritas.|pBiarkan muatan menunggu.|Tiga pelanggan akan terlambat menerima barang.|dKirim jadwal baru dan kontak pengaduan.|pUbah jam pengiriman di sistem saja.
Pegawai Baru|4|Besok staf baru menjaga meja saya.|dLatih dengan transaksi contoh dan supervisi.|pMinta belajar sendiri dari dokumen lama.|Dia salah memasukkan jumlah.|aUji ulang kompetensi dan cek transaksi terkait.|tLarang selamanya mengerjakan tugas itu.
Hadiah dari Mitra|7|Ini bingkisan pribadi sebelum pemilihan pemasok.|tTolak dan laporkan sesuai kebijakan.|xTerima diam-diam.|Panitia meminta rekomendasi pemasok.|aUngkap potensi konflik dan minta penilaian independen.|xPastikan mitra mendapat prioritas.
Batas yang Terlupakan|0|Aturan lama belum masuk dashboard.|aPeriksa keputusan sah dan terapkan parameternya.|pPakai batas paling longgar.|Satu transaksi sudah melampaui batas.|tEskalasi dan dokumentasikan pemulihan.|xHapus transaksi dari laporan.
Pengendalian di Atas Kertas|3|Ada tanda tangan pemeriksa, tanpa hasil uji.|aLakukan pengujian ulang independen.|pTerima tanda tangan saja.|Dua pengecualian terkonfirmasi.|aHitung ulang risiko tersisa.|xPilih sampel baru agar bersih.
Map Biru|1|Di map ini ada janji pengurus sejak Agustus.|aSusun daftar keputusan beserta tenggat.|pSimpan tanpa indeks.|Satu syarat tertunda. Rapat sebentar lagi.|dMinta agenda tindak lanjut dan pemiliknya.|pTunggu sampai ada keluhan.`.split('\n').map(r=>r.split('|'))
export const tasks=[
['Urutan kejadian','Susun dari pemicu sampai dampak pada sasaran.',['Hujan deras','Akses gudang terputus','Pengiriman terlambat','Capaian di bawah 95%']],
['Proses ISO 31000','Susun tahap inti. Konsultasi, pemantauan dan pelaporan menyertai seluruh proses.',['Lingkup, konteks dan kriteria','Identifikasi','Analisis','Evaluasi','Perlakuan']],
['Matriks tanggung jawab','Pasangkan tiap peran dengan tugas sesuai mandat.',['Ambu Haseum','Kabayan','Cepot','Abah Jamrong'],['Mengelola jadwal distribusi','Mengesahkan keputusan pengurus sesuai mandat','Mencatat notulen','Menguji secara independen']],
['Panel batas','Seret penanda atau ketuk angka dalam urutan selera, toleransi, eksposur, kapasitas. Satuan juta rupiah.',['40','48','51','80']],
['Berkas eskalasi','Pilih isi laporan mendesak. Ketuk lagi untuk membatalkan.',['Batas dan selisih','Dampak layanan','Tindakan, pemilik dan tenggat'],['Nama seluruh pelanggan','Hanya omzet rata-rata']],
['Memo krisis','Pilih langkah sesuai rekomendasi studi kasus. Nilai dalam juta rupiah.',['21 Agustus • bayar 11','26 Agustus • bayar 45','4 September • bayar 22','Bekukan tempo baru dan tagih minimal 10,5 sebelum 2 September','Rapat Sabtu dan persetujuan pengurus untuk sisa fasilitas'],['21 Agustus • bayar 15','Ambil seluruh fasilitas tanpa rapat','Buka tempo baru']],
['Kriteria dampak','Skala simulasi layanan. Susun tingkat gangguan dari 1 hingga 5.',['Satu kiriman terlambat kurang dari sejam','Satu warung terlambat sehari','Satu rute terhenti sehari','Beberapa rute terhenti dua hari','Seluruh kota terhenti seminggu']],
['Matriks 5 × 5','Simulasi 12 dari 50 faktur terlambat. Kemungkinan 1–5 memakai batas 5%, 15%, 30%, 60%, 100%. Dampak 4. Pilih sel yang sesuai.'],
['Anggaran mitigasi','Pilih program dalam pagu Rp50 juta. Sisa dana boleh disimpan.',['Digitalisasi','Pelatihan','Perbaikan gudang','Pengingat piutang','Diversifikasi pemasok','Pengujian kontrol'],[20,8,25,12,15,7]],
['Lampiran tujuh syarat','Pilih tujuh usulan. Perubahan kriteria harus melalui rapat.',['Tambah kolom bukti dan sasaran','Uji dasar skor residual dari bukti','Tinjau kriteria Desember','Hubungkan kas dengan laporan mingguan','Ajukan contoh kriteria ke rapat 3 November','Undang dua pemilik warung','Pengawas memilih sampel sendiri'],['Tim tamu menjadi pemilik register','Anggap skor awal sudah final','Penyusun mengesahkan sendiri'] ]]
