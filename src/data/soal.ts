import type { NamaKiri, NamaKanan } from '../gambar/adegan';

export type Jawaban = 'boleh' | 'jangan';

export interface Soal {
  /** Jawaban yang benar */
  jawaban: Jawaban;
  /** Situasi yang dibaca anak, maksimal dua kalimat pendek */
  cerita: string;
  /** Pertanyaan yang dijawab Boleh atau Jangan */
  tanya: string;
  /** Alasan singkat, muncul setelah menjawab */
  alasan: string;
  /** Gambar kiri (tokoh), gambar kanan (benda), dan balon ucapan */
  gambar: { kiri: NamaKiri; kanan: NamaKanan; balon?: string };
}

// Menambah soal: tulis entri baru di sini, lalu daftarkan id-nya di pulau.ts.
export const SOAL = {
  // Pulau Teman
  t1: {
    jawaban: 'boleh',
    cerita: 'PR kamu sudah selesai. Raka, teman sekelasmu, mengajak main game bareng.',
    tanya: 'Main bareng Raka?',
    alasan: 'Raka teman yang kamu kenal di sekolah, dan PR-mu sudah selesai.',
    gambar: { kiri: 'dua', kanan: 'stik' }
  },
  t2: {
    jawaban: 'boleh',
    cerita: 'Ada pemain yang terus mengejek dan berkata kasar kepadamu.',
    tanya: 'Blokir dan laporkan dia?',
    alasan: 'Tidak perlu membalas. Blokir, laporkan, lalu ceritakan ke orang tua.',
    gambar: { kiri: 'asing', kanan: 'blokir', balon: '#!?*' }
  },
  t3: {
    jawaban: 'jangan',
    cerita: 'Teman online mengajak bertemu di taman. Katanya, "Jangan bilang siapa-siapa, ya."',
    tanya: 'Pergi diam-diam?',
    alasan: 'Kalau ada yang menyuruhmu merahasiakan pertemuan, langsung bilang orang tua.',
    gambar: { kiri: 'asing', kanan: 'taman', balon: 'Sst!' }
  },
  t4: {
    jawaban: 'jangan',
    cerita: 'Pemain yang baru kamu kenal mengajak pindah mengobrol berdua saja di aplikasi lain.',
    tanya: 'Ikut pindah aplikasi?',
    alasan: 'Di tempat lain, tidak ada yang menjagamu. Tolak dan ceritakan ke orang tua.',
    gambar: { kiri: 'asing', kanan: 'chat', balon: 'Yuk!' }
  },
  t5: {
    jawaban: 'boleh',
    cerita: 'Teman satu timmu sedih karena kalah terus. Kamu mau menyemangatinya.',
    tanya: 'Tulis kata penyemangat?',
    alasan: 'Kata yang baik membuat permainan jadi menyenangkan untuk semua.',
    gambar: { kiri: 'anak', kanan: 'hati', balon: 'Semangat!' }
  },
  t6: {
    jawaban: 'jangan',
    cerita: 'Kamu kalah dan kesal sekali. Kamu ingin mengejek pemain yang menang.',
    tanya: 'Kirim ejekan?',
    alasan: 'Di balik layar ada orang sungguhan. Tarik napas dan istirahat sebentar.',
    gambar: { kiri: 'kesal', kanan: 'chat', balon: '@#!' }
  },
  t7: {
    jawaban: 'jangan',
    cerita: 'Orang yang tidak kamu kenal tiba-tiba mengajak panggilan video.',
    tanya: 'Angkat panggilannya?',
    alasan: 'Dia bisa melihat wajah dan kamarmu. Tolak, lalu beri tahu orang tua.',
    gambar: { kiri: 'asing', kanan: 'video', balon: 'Halo!' }
  },
  t8: {
    jawaban: 'boleh',
    cerita: 'Ada akun bernama Sinta minta berteman. Kamu mau bertanya dulu ke Sinta di sekolah.',
    tanya: 'Tanya Sinta dulu?',
    alasan: 'Nama dan foto bisa ditiru. Bertanya langsung adalah cara yang pintar.',
    gambar: { kiri: 'dua', kanan: 'sekolah' }
  },

  // Pulau Rahasia
  r1: {
    jawaban: 'boleh',
    cerita: 'Game meminta nama pemain. Kamu mau menulis "NagaBiru", bukan nama aslimu.',
    tanya: 'Pakai nama samaran?',
    alasan: 'Nama samaran membuat orang asing tidak tahu siapa kamu sebenarnya.',
    gambar: { kiri: 'anak', kanan: 'nama' }
  },
  r2: {
    jawaban: 'jangan',
    cerita: 'RajaKoin bilang, "Kasih password kamu, nanti aku kirim 1.000 koin!"',
    tanya: 'Kasih password-mu?',
    alasan: 'Itu tipuan. Password yang kamu berikan bisa dipakai mengambil akunmu.',
    gambar: { kiri: 'asing', kanan: 'gembok', balon: '1.000 koin!' }
  },
  r3: {
    jawaban: 'jangan',
    cerita: 'Teman dari game bertanya, "Rumah kamu di mana? Aku mau kirim hadiah."',
    tanya: 'Kasih alamat rumah?',
    alasan: 'Alamat itu rahasia keluarga. Kamu tidak tahu siapa dia sebenarnya.',
    gambar: { kiri: 'asing', kanan: 'rumah', balon: 'Di mana?' }
  },
  r4: {
    jawaban: 'jangan',
    cerita: 'Pemain yang belum kamu kenal meminta kamu mengirim foto.',
    tanya: 'Kirim fotomu?',
    alasan: 'Foto yang sudah terkirim bisa disebar dan sulit dihapus.',
    gambar: { kiri: 'asing', kanan: 'foto', balon: 'Foto, dong!' }
  },
  r5: {
    jawaban: 'jangan',
    cerita: 'Teman online bertanya nama sekolahmu dan jam berapa kamu pulang.',
    tanya: 'Kasih tahu dia?',
    alasan: 'Orang asing jadi tahu kapan dan di mana bisa menemuimu.',
    gambar: { kiri: 'asing', kanan: 'sekolah', balon: 'Pulang jam?' }
  },
  r6: {
    jawaban: 'boleh',
    cerita: 'Kamu bikin password baru yang panjang dan sulit ditebak, bukan tanggal lahirmu.',
    tanya: 'Pakai password itu?',
    alasan: 'Password panjang lebih sulit ditebak. Tanggal lahir gampang diketahui orang.',
    gambar: { kiri: 'anak', kanan: 'gembok', balon: 'Panjang!' }
  },
  r7: {
    jawaban: 'jangan',
    cerita: 'Game bertanya apakah semua pemain boleh melihat lokasimu.',
    tanya: 'Izinkan semua melihat?',
    alasan: 'Lokasi menunjukkan di mana kamu berada. Matikan dan minta orang tua mengeceknya.',
    gambar: { kiri: 'anak', kanan: 'pin' }
  },
  r8: {
    jawaban: 'boleh',
    cerita: 'Kamu sering lupa password. Kamu ingin Ibu ikut menyimpannya di rumah.',
    tanya: 'Minta Ibu menyimpannya?',
    alasan: 'Password dirahasiakan dari orang lain, tapi orang tua boleh membantu menjaganya.',
    gambar: { kiri: 'ibu', kanan: 'catatan' }
  },

  // Pulau Belanja
  b1: {
    jawaban: 'jangan',
    cerita: 'Ada baju naga keren di toko game. HP Ayah bisa langsung dipakai membayar.',
    tanya: 'Beli tanpa bilang Ayah?',
    alasan: 'Itu uang sungguhan. Tanya dan minta izin dulu sebelum membeli.',
    gambar: { kiri: 'anak', kanan: 'baju' }
  },
  b2: {
    jawaban: 'jangan',
    cerita: 'Ada pesan, "Klik di sini, dapat 10.000 koin gratis!"',
    tanya: 'Klik tautannya?',
    alasan: 'Tautan seperti itu sering jadi jebakan untuk mencuri akun atau merusak HP.',
    gambar: { kiri: 'asing', kanan: 'tautan', balon: 'Gratis!' }
  },
  b3: {
    jawaban: 'boleh',
    cerita: 'Kamu menabung uang jajan dan sudah minta izin. Ayah setuju dan mau membelikannya.',
    tanya: 'Beli bareng Ayah?',
    alasan: 'Kamu sudah menabung, minta izin, dan membelinya bersama Ayah. Keren!',
    gambar: { kiri: 'ayah', kanan: 'koin' }
  },
  b4: {
    jawaban: 'jangan',
    cerita: 'Muncul tulisan, "Selamat, kamu menang HP! Isi nomor teleponmu."',
    tanya: 'Isi nomor telepon?',
    alasan: 'Kamu tidak ikut lomba apa pun, jadi tidak mungkin menang. Tutup saja.',
    gambar: { kiri: 'anak', kanan: 'iklan' }
  },
  b5: {
    jawaban: 'boleh',
    cerita: 'Muncul tombol "Beli" dan kamu tidak yakin itu apa. Kamu mau bertanya ke Ibu.',
    tanya: 'Tutup dan tanya Ibu?',
    alasan: 'Kalau tidak yakin, berhenti dulu. Bertanya itu selalu boleh.',
    gambar: { kiri: 'ibu', kanan: 'bayar', balon: 'Bu, ini apa?' }
  },
  b6: {
    jawaban: 'jangan',
    cerita: 'Ada yang minta foto kartu ATM Ayah supaya kamu dapat diskon.',
    tanya: 'Kirim foto kartunya?',
    alasan: 'Nomor di kartu bisa dipakai mengambil uang. Jangan difoto untuk siapa pun.',
    gambar: { kiri: 'asing', kanan: 'kartu', balon: 'Difoto, ya!' }
  },
  b7: {
    jawaban: 'boleh',
    cerita: 'Kamu mau mengunduh game baru dari toko aplikasi resmi bersama Ayah.',
    tanya: 'Unduh bareng Ayah?',
    alasan: 'Toko resmi lebih aman, dan Ayah bisa mengecek batas umurnya.',
    gambar: { kiri: 'ayah', kanan: 'toko' }
  },
  b8: {
    jawaban: 'jangan',
    cerita: 'Teman minta dibelikan item pakai HP Ayah. Katanya uangnya diganti besok.',
    tanya: 'Belikan diam-diam?',
    alasan: 'Itu uang Ayah, bukan uangmu. Ajak temanmu bicara dengan orang tuanya.',
    gambar: { kiri: 'dua', kanan: 'bayar', balon: 'Nanti diganti!' }
  },

  // Pulau Sehat
  s1: {
    jawaban: 'boleh',
    cerita: 'Alarm berbunyi. Waktu mainmu sudah habis, padahal lagi seru.',
    tanya: 'Berhenti main sekarang?',
    alasan: 'Mata dan badanmu butuh istirahat. Gamenya bisa dilanjut besok.',
    gambar: { kiri: 'anak', kanan: 'jam' }
  },
  s2: {
    jawaban: 'boleh',
    cerita: 'Ada pesan yang membuatmu takut. Kamu ingin cerita ke Ayah atau Ibu.',
    tanya: 'Cerita ke orang tua?',
    alasan: 'Kamu tidak salah. Orang tua bisa membantu kalau mereka tahu.',
    gambar: { kiri: 'sedih', kanan: 'chat' }
  },
  s3: {
    jawaban: 'jangan',
    cerita: 'Game ini belum boleh untuk umurmu. Temanmu menyuruhmu memakai wajah kakakmu.',
    tanya: 'Pakai wajah Kakak?',
    alasan: 'Batas umur dibuat untuk melindungimu. Pilih game lain yang cocok.',
    gambar: { kiri: 'dua', kanan: 'umur', balon: 'Pakai wajah Kakak!' }
  },
  s4: {
    jawaban: 'jangan',
    cerita: 'Sudah jam 11 malam dan besok sekolah. Kamu masih ingin main satu ronde lagi.',
    tanya: 'Lanjut main?',
    alasan: 'Kurang tidur bikin badan lemas dan susah belajar. Simpan HP jauh dari kasur.',
    gambar: { kiri: 'anak', kanan: 'bulan', balon: 'Satu lagi...' }
  },
  s5: {
    jawaban: 'boleh',
    cerita: 'Tiba-tiba muncul video yang seram saat kamu menonton.',
    tanya: 'Tutup videonya?',
    alasan: 'Kamu tidak harus menontonnya sampai habis. Tutup, lalu ceritakan.',
    gambar: { kiri: 'sedih', kanan: 'seram' }
  },
  s6: {
    jawaban: 'jangan',
    cerita: 'Kamu berjalan menyeberang sambil menamatkan satu level game.',
    tanya: 'Main sambil menyeberang?',
    alasan: 'Matamu harus melihat jalan. Simpan HP sampai kamu tiba di tempat aman.',
    gambar: { kiri: 'anak', kanan: 'jalan' }
  },
  s7: {
    jawaban: 'boleh',
    cerita: 'Kamu mau bikin akun game baru dan ingin ditemani Ibu.',
    tanya: 'Minta Ibu menemani?',
    alasan: 'Orang tua bisa memilih pengaturan yang cocok untuk umurmu.',
    gambar: { kiri: 'ibu', kanan: 'izin' }
  },
  s8: {
    jawaban: 'jangan',
    cerita: 'Keluargamu sedang makan bersama, tapi kamu ingin tetap main HP di meja.',
    tanya: 'Main sambil makan?',
    alasan: 'Waktu makan itu waktu keluarga. HP bisa menunggu.',
    gambar: { kiri: 'ayah', kanan: 'makan' }
  },

  // Pulau Jebakan: jawabannya tidak langsung kelihatan
  j1: {
    jawaban: 'jangan',
    cerita: 'Sahabatmu di sekolah minta password. Katanya, "Sahabat kan harus percaya."',
    tanya: 'Kasih password-mu?',
    alasan: 'Sahabat yang baik tidak meminta password. Kamu tetap bisa main bareng tanpa itu.',
    gambar: { kiri: 'dua', kanan: 'gembok', balon: 'Kita sahabat!' }
  },
  j2: {
    jawaban: 'jangan',
    cerita: 'Ada yang mengaku admin game dan meminta kode yang baru masuk ke HP-mu.',
    tanya: 'Kirim kodenya?',
    alasan: 'Admin asli tidak pernah meminta kode. Kode itu kunci untuk masuk ke akunmu.',
    gambar: { kiri: 'asing', kanan: 'kode', balon: 'Aku admin!' }
  },
  j3: {
    jawaban: 'jangan',
    cerita: 'Nomor baru mengaku Paman dan meminta foto kartu keluarga secepatnya.',
    tanya: 'Langsung kirim?',
    alasan: 'Siapa pun bisa mengaku Paman. Berikan HP ke orang tua supaya dicek dulu.',
    gambar: { kiri: 'asing', kanan: 'dok', balon: 'Ini Paman!' }
  },
  j4: {
    jawaban: 'boleh',
    cerita: 'Bu Guru membagikan tautan tugas di grup kelas. Kamu mau membukanya bersama Ibu.',
    tanya: 'Buka bareng Ibu?',
    alasan: 'Pengirimnya kamu kenal, dan Ibu ikut mengecek. Tidak semua tautan berbahaya.',
    gambar: { kiri: 'ibu', kanan: 'tugas' }
  },
  j5: {
    jawaban: 'boleh',
    cerita: 'Kamu telanjur memberi password ke orang lain dan takut dimarahi. Ibu ada di rumah.',
    tanya: 'Tetap cerita ke Ibu?',
    alasan: 'Semakin cepat cerita, semakin cepat password-nya bisa diganti.',
    gambar: { kiri: 'sedih', kanan: 'hati', balon: 'Aku takut...' }
  },
  j6: {
    jawaban: 'jangan',
    cerita: 'Game mewarnai yang bagus meminta izin membuka kontak, lokasi, dan mikrofon.',
    tanya: 'Izinkan semuanya?',
    alasan: 'Game mewarnai tidak butuh semua itu. Tolak dan tanya orang tua.',
    gambar: { kiri: 'anak', kanan: 'izin' }
  },
  j7: {
    jawaban: 'boleh',
    cerita: 'Teman online yang sangat ramah mengajak bertemu. Kamu mau bilang Ibu sebelum menjawab.',
    tanya: 'Bilang Ibu dulu?',
    alasan: 'Ramah belum tentu aman. Biar orang tua yang membantu memutuskan.',
    gambar: { kiri: 'ibu', kanan: 'taman', balon: 'Bu, dia ngajak...' }
  },
  j8: {
    jawaban: 'jangan',
    cerita: 'Kamu punya foto lucu temanmu waktu tertidur. Dia belum tahu fotonya mau diunggah.',
    tanya: 'Unggah fotonya?',
    alasan: 'Foto orang lain juga harus minta izin. Bisa jadi dia malu.',
    gambar: { kiri: 'dua', kanan: 'foto', balon: 'Lucu, nih!' }
  },
  j9: {
    jawaban: 'jangan',
    cerita: 'Teman-teman membagikan video yang mengejek Dito. Katanya cuma bercanda.',
    tanya: 'Ikut membagikan?',
    alasan: 'Kalau Dito tidak ikut tertawa, itu bukan bercanda. Bantu dia dan lapor guru.',
    gambar: { kiri: 'dua', kanan: 'video', balon: 'Cuma bercanda!' }
  },
  j10: {
    jawaban: 'boleh',
    cerita: 'Akun Raka mengirim pesan aneh minta uang. Kamu mau menelepon Raka untuk bertanya.',
    tanya: 'Telepon Raka dulu?',
    alasan: 'Akun teman bisa dicuri orang. Mengecek lewat telepon itu langkah pintar.',
    gambar: { kiri: 'dua', kanan: 'chat', balon: 'Itu bukan aku!' }
  }
} satisfies Record<string, Soal>;

export type IdSoal = keyof typeof SOAL;
export const soal = (id: IdSoal): Soal => SOAL[id];
export const adaSoal = (id: string): id is IdSoal => Object.prototype.hasOwnProperty.call(SOAL, id);
