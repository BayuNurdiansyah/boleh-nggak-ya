// Semua tulisan di layar dalam bahasa Indonesia. Bahasa lain harus punya isi yang sama persis (dijaga TypeScript).
import type { IdBarang } from '../data/lemari';
import type { IdPulau } from '../data/pulau';

const hebat = ['Ayo coba sekali lagi!', 'Bagus, kamu berhasil!', 'Hebat, hampir sempurna!', 'Sempurna! Kamu jagoan!'];

export const id = {
  kode: 'id' as string,
  judul: 'Boleh Nggak, Ya?',
  boleh: 'Boleh', jangan: 'Jangan', lanjut: 'Lanjut', kembali: 'Kembali',
  awal: {
    ajakan: 'Bantu Momo menjelajahi internet dengan aman. Baca ceritanya, lalu pilih Boleh atau Jangan!',
    main: 'Main', kelas: 'Mode Kelas', dibacakan: (n: boolean) => `Dibacakan: ${n ? 'nyala' : 'mati'}`, contohBaca: 'Aku akan membacakan ceritanya.', bahasa: 'Bahasa'
  },
  kenalan: [
    ['Meong! Aku Momo!', 'Aku suka main internet. Tapi kadang ada yang mengajakku melakukan hal yang aneh, dan aku jadi bingung.'],
    ['Bantu aku, ya!', 'Kalau aman, pencet Boleh. Kalau berbahaya, pencet Jangan. Hati-hati, nyawaku cuma tiga!']
  ],
  siapMomo: 'Siap, Momo!',
  kepala: {
    orangtua: 'Orang tua', kePeta: 'Kembali ke peta', suara: (n: boolean) => `${n ? 'Matikan' : 'Nyalakan'} efek suara`,
    bintang: (n: number, m: number) => `${n} dari ${m} bintang`, nyawa: (n: number, m: number) => `Nyawa ${n} dari ${m}`, soal: (n: number, m: number) => `Soal ${n} dari ${m}`
  },
  peta: { pilih: 'Pilih pulau', terkunci: 'Terkunci', pesanKunci: 'Selesaikan empat pulau lain dulu, ya!', lemari: 'Lemari Momo' },
  pulau: {
    teman: { nama: 'Pulau Teman', aturan: 'Orang yang baru dikenal di internet tetap orang asing.' },
    rahasia: { nama: 'Pulau Rahasia', aturan: 'Password, alamat, sekolah, dan foto itu rahasia.' },
    belanja: { nama: 'Pulau Belanja', aturan: 'Tanya orang tua sebelum klik hadiah atau membeli.' },
    sehat: { nama: 'Pulau Sehat', aturan: 'Kalau capek, berhenti. Kalau takut, cerita.' },
    jebakan: { nama: 'Pulau Jebakan', aturan: 'Kalau ragu, berhenti dulu dan tanya orang tua.' }
  } as Record<IdPulau, { nama: string; aturan: string }>,
  soal: {
    dengar: 'Dengar', bacakan: 'Bacakan ceritanya', benar: 'Benar!', salah: 'Ups, belum tepat.',
    jawabannya: (j: string) => `Jawabannya ${j}.`, tanyaSuara: 'Boleh, atau jangan?'
  },
  hasil: {
    judul: hebat, skor: (b: number, n: number, p: string) => `${b} benar dari ${n} soal di ${p}.`, aturan: (p: string) => `Aturan dari ${p}`,
    mainLagi: 'Main lagi', ke: (p: string) => `Ke ${p}`, peta: 'Lihat peta', sertifikat: 'Ambil sertifikat', hadiah: 'Baru di lemari Momo', coba: 'Coba pakai'
  },
  sertifikat: {
    judul: 'Sertifikat Penjelajah Internet Aman', untuk: 'diberikan kepada', karena: 'karena sudah belajar mana yang boleh dan mana yang jangan di internet.',
    cadangan: 'Jagoan Internet', isi: 'Tulis nama samaranmu', ingat: 'Ingat, jangan pakai nama asli. Tulisan ini hanya tersimpan di perangkatmu.'
  },
  lemari: {
    judul: 'Lemari Momo', ajakan: 'Kumpulkan bintang untuk membuka baju dan topi baru.', butuh: (n: number) => `${n} bintang`, kurang: (n: number) => `Kumpulkan ${n} bintang lagi, ya!`, selesai: 'Selesai',
    barang: {
      caping: 'Topi petani', koboi: 'Topi koboi', wisuda: 'Topi wisuda', mahkota: 'Mahkota',
      kaus: 'Kaus garis', kotak: 'Kemeja kotak', jubah: 'Jubah pahlawan', bulat: 'Kacamata bulat', hitam: 'Kacamata hitam'
    } as Record<IdBarang, string>
  },
  kelas: {
    judul: 'Mode Kelas', ajakan: 'Tampilkan di proyektor. Kelas berdiskusi, lalu guru memencet pilihan tiap tim.',
    tim: 'Kelompok', satu: 'Satu kelas', nTim: (n: number) => `${n} tim`, sumber: 'Soal dari', campur: 'Campuran', jumlah: 'Jumlah soal', mulai: 'Mulai', layarPenuh: 'Layar penuh',
    namaTim: ['Tim Merah', 'Tim Biru', 'Tim Hijau', 'Tim Ungu'], kelasKita: 'Kelas kita', hitung: 'Hitung mundur', waktu: 'Angkat tangan!', habis: 'Waktu habis',
    buka: 'Buka jawaban', pilihDulu: 'Pencet pilihan tiap tim dulu', bantu: 'Pencet jawaban yang paling banyak dipilih', soalKe: (n: number, m: number) => `Soal ${n} dari ${m}`,
    diskusi: ['Siapa yang pernah mengalami ini? Ceritakan, yuk!', 'Apa yang akan kamu lakukan setelah itu?', 'Kepada siapa kamu bisa bercerita?', 'Bagaimana cara menolaknya dengan sopan?'],
    hasil: 'Hasil kelas', juara: (n: string) => `Juaranya ${n}!`, seri: (n: string[]) => `Seri! Juaranya ${n.join(' dan ')}.`, skorKelas: (b: number, n: number) => `Kelas kita menjawab benar ${b} dari ${n} soal.`, lagi: 'Main lagi', selesai: 'Selesai', bahas: 'Yang perlu dibahas lagi'
  },
  ortu: {
    judul: 'Untuk orang tua', kembali: 'Kembali ke permainan',
    pembuka: 'Verifikasi umur dan pengaturan aplikasi membantu, tetapi masih bisa ditembus. Kebiasaan aman tumbuh dari obrolan di rumah.',
    obrolSalah: 'Obrolkan ini, karena anak sempat keliru', obrolAwal: 'Tiga topik untuk mulai mengobrol', siapJudul: 'Yang bisa disiapkan hari ini',
    siap: ['Main bareng anak minimal sekali, supaya tahu game apa yang ia sukai.', 'Cek batas umur game dan nyalakan kontrol orang tua.', 'Atur siapa saja yang boleh mengobrol dengan anak di dalam game.', 'Kunci pembayaran dengan PIN yang tidak diketahui anak.', 'Sepakati jam main dan tempat menyimpan HP saat tidur.'],
    kalimatJudul: 'Kalimat pembuka yang enak',
    kalimat: [['Hari ini main sama siapa saja?', 'Tanyakan dengan santai, bukan seperti memeriksa.'], ['Pernah ada yang minta hal aneh di game?', 'Dengarkan sampai selesai sebelum memberi nasihat.'], ['Kalau ada yang bikin takut, cerita, ya. Kamu tidak akan dimarahi.', 'Anak bisa memilih diam karena takut HP-nya diambil.']],
    telanjurJudul: 'Kalau sudah telanjur terjadi',
    telanjur: ['Tenangkan anak dan ucapkan terima kasih karena sudah cerita.', 'Simpan bukti: tangkapan layar, nama akun, dan nomor.', 'Blokir dan laporkan akunnya, lalu ganti password.', 'Kalau ada uang yang keluar, segera hubungi bank atau dompet digital.'],
    laporJudul: 'Tempat melapor', sapa: (telp: string, wa: string) => `Kekerasan terhadap anak, termasuk di internet. Telepon ${telp} atau WhatsApp ${wa}.`,
    konten: (a: string) => `Konten berbahaya di situs atau media sosial. Buka ${a}.`, nomor: (a: string) => `Nomor telepon penipu. Buka ${a}.`, sumber: 'Layanan KemenPPPA dan Komdigi, dicek Desember 2026.',
    atur: 'Pengaturan', bacakan: 'Bacakan cerita otomatis, untuk anak yang belum lancar membaca', bukaSemua: 'Buka Pulau Jebakan tanpa menyelesaikan pulau lain',
    tampilan: 'Tampilan', grafis: { auto: 'Otomatis', indah: '3D penuh', ringan: '3D ringan', '2d': '2D, paling hemat' },
    privasi: 'Bintang dan jawaban anak hanya tersimpan di perangkat ini, tidak dikirim ke mana pun.', pasang: 'Pasang di layar utama', hapus: 'Hapus semua kemajuan', yakin: 'Yakin? Pencet sekali lagi', terhapus: 'Kemajuan sudah dihapus.', gagal: 'Halaman belum bisa dibuka. Cek internet, lalu coba lagi.'
  },
  gambar: { menang: 'MENANG!', izin: 'Izin', kode: 'Kode', kk: 'KARTU KELUARGA' },
  suara: { tidakBisa: 'Perangkat ini tidak bisa membacakan cerita.', tidakAda: 'Perangkat ini belum punya suara bahasa Indonesia.' }
};
export type Kamus = typeof id;
/** Terjemahan satu soal. Balon yang tidak ditulis memakai balon aslinya. */
export interface IsiSoal { cerita: string; tanya: string; alasan: string; balon?: string }
