// Bahasa Jawa, mengikuti unggah-ungguh:
// - Momo ke anak: ngoko. Kalau menyangkut Bapak, Ibu, atau guru jadi ngoko alus:
//   tindakan mereka memakai krama inggil (kersa, mundhut, pirsa, paring), tindakan anak kepada mereka memakai krama andhap (matur, nyuwun, ngaturake).
// - Halaman orang tua dan petunjuk untuk guru: krama alus (panjenengan, putra, mirsani, midhanget).
import type { IdSoal } from '../data/soal';
import type { IsiSoal, Kamus } from './id';

export const jv: Kamus = {
  kode: 'jv',
  judul: 'Oleh Ora, Ya?',
  boleh: 'Oleh', jangan: 'Aja', lanjut: 'Terus', kembali: 'Bali',
  awal: {
    ajakan: 'Kancani Momo njlajah internet kanthi aman. Waca critane, banjur pilih Oleh utawa Aja!',
    main: 'Dolanan', kelas: 'Mode Kelas', dibacakan: (n) => `Diwacakake: ${n ? 'urip' : 'mati'}`, contohBaca: 'Aku bakal macakake critane.', bahasa: 'Basa'
  },
  kenalan: [
    ['Hai, aku Momo!', 'Aku seneng dolanan internet. Nanging kadhang ana sing ngajak aku nglakoni bab sing aneh, lan aku dadi bingung.'],
    ['Ewangi aku, ya!', 'Yen aman, pencet Oleh. Yen mbebayani, pencet Aja. Ati-ati, nyawaku mung telu!']
  ],
  siapMomo: 'Siap, Momo!',
  kepala: {
    orangtua: 'Tiyang sepuh', kePeta: 'Bali menyang peta', suara: (n) => `${n ? 'Pateni' : 'Uripna'} swara`,
    bintang: (n, m) => `${n} saka ${m} lintang`, nyawa: (n, m) => `Nyawa ${n} saka ${m}`, soal: (n, m) => `Soal ${n} saka ${m}`
  },
  peta: { pilih: 'Pilih pulo', terkunci: 'Dikunci', pesanKunci: 'Rampungna patang pulo liyane dhisik, ya!', lemari: 'Dandani Momo' },
  pulau: {
    teman: { nama: 'Pulo Kanca', aturan: 'Wong sing lagi wae dikenal ing internet kuwi tetep wong liya.' },
    rahasia: { nama: 'Pulo Rahasia', aturan: 'Password, alamat, sekolah, lan foto kuwi rahasia.' },
    belanja: { nama: 'Pulo Blanja', aturan: 'Nyuwun pirsa wong tuwamu sadurunge ngeklik hadhiah utawa tuku.' },
    sehat: { nama: 'Pulo Sehat', aturan: 'Yen kesel, mandheg. Yen wedi, crita.' },
    jebakan: { nama: 'Pulo Jebakan', aturan: 'Yen mangu-mangu, mandheg dhisik lan nyuwun pirsa wong tuwamu.' }
  },
  soal: {
    dengar: 'Rungokna', bacakan: 'Wacakna critane', benar: 'Bener!', salah: 'Wah, durung pas.',
    jawabannya: (j) => `Wangsulane ${j}.`, tanyaSuara: 'Oleh, apa aja?'
  },
  hasil: {
    judul: ['Ayo dicoba maneh!', 'Apik, kowe kasil!', 'Hebat, meh sampurna!', 'Sampurna! Kowe jagoan!'], skor: (b, n, p) => `${b} bener saka ${n} soal ing ${p}.`, aturan: (p) => `Aturan saka ${p}`,
    mainLagi: 'Dolanan maneh', ke: (p) => `Menyang ${p}`, peta: 'Deleng peta', sertifikat: 'Jupuk sertifikat', hadiah: 'Anyar ing lemari Momo', coba: 'Jajal dienggo'
  },
  sertifikat: {
    judul: 'Sertifikat Panjlajah Internet Aman', untuk: 'diwenehake marang', karena: 'amarga wis sinau endi sing oleh lan endi sing aja ing internet.',
    cadangan: 'Jagoan Internet', isi: 'Tulisen jeneng samaranmu', ingat: 'Elinga, aja nganggo jeneng asli. Tulisan iki mung disimpen ing piranti iki.'
  },
  lemari: {
    judul: 'Lemari Momo', ajakan: 'Klumpukna lintang kanggo mbukak klambi lan topi anyar.', butuh: (n) => `${n} lintang`, kurang: (n) => `Klumpukna ${n} lintang maneh, ya!`, selesai: 'Rampung',
    barang: { caping: 'Caping', blangkon: 'Blangkon', wisuda: 'Topi wisudha', mahkota: 'Makutha', kaus: 'Kaos garis', lurik: 'Surjan lurik', jubah: 'Jubah pahlawan', bulat: 'Kacamata bunder', hitam: 'Kacamata ireng' }
  },
  kelas: {
    judul: 'Mode Kelas', ajakan: 'Mangga dipuntampilaken ing proyektor. Lare-lare rembagan, lajeng Bapak utawi Ibu Guru mencet pilihanipun saben tim.',
    tim: 'Kelompok', satu: 'Sakelas', nTim: (n) => `${n} tim`, sumber: 'Soal saking', campur: 'Campuran', jumlah: 'Cacahipun soal', mulai: 'Miwiti', layarPenuh: 'Layar kebak',
    namaTim: ['Tim Abang', 'Tim Biru', 'Tim Ijo', 'Tim Wungu'], kelasKita: 'Kelase dhewe', hitung: 'Etung mundur', waktu: 'Ngacung!', habis: 'Wektune entek',
    buka: 'Bukak wangsulan', pilihDulu: 'Mangga dipunpencet pilihanipun saben tim', bantu: 'Mangga dipunpencet wangsulan ingkang paling kathah', soalKe: (n, m) => `Soal ${n} saka ${m}`,
    diskusi: ['Sapa sing tau ngalami iki? Ayo crita!', 'Sawise kuwi, kowe arep ngapa?', 'Kowe bisa crita marang sapa?', 'Kepriye carane nolak kanthi sopan?'],
    hasil: 'Asile kelas', juara: (n) => `Juarane ${n}!`, seri: (n) => `Padha kuwate! Juarane ${n.join(' lan ')}.`, skorKelas: (b, n) => `Kelase dhewe mangsuli bener ${b} saka ${n} soal.`, lagi: 'Dolanan maneh', selesai: 'Rampung', bahas: 'Ingkang prelu dipunrembag malih'
  },
  ortu: {
    judul: 'Kagem Bapak saha Ibu', kembali: 'Wangsul dhateng dolanan',
    pembuka: 'Verifikasi umur saha setelan aplikasi pancen mbiyantu, nanging taksih saged dipuntembus. Pakulinan ingkang aman tuwuh saking rembagan panjenengan kaliyan putra wonten ing dalem.',
    obrolSalah: 'Pitakenan dolanan ingkang klentu dipunwangsuli putra, mangga dipunrembag', obrolAwal: 'Tigang pitakenan saking dolanan kagem miwiti rembagan', siapJudul: 'Ingkang saged panjenengan cawisaken dinten punika',
    siap: ['Mangga ngancani putra dolanan paling boten sapisan, supados panjenengan pirsa game punapa ingkang dipunremeni.', 'Mangga mriksani wates umur game, lajeng kontrol tiyang sepuhipun dipungesangaken.', 'Mangga dipuntata sinten kemawon ingkang panjenengan parengaken wicantenan kaliyan putra ing salebeting game.', 'Pambayaran prayogi dipunkunci mawi PIN ingkang boten dipunmangertosi putra.', 'Mangga dipunrembag wanci dolanan saha papan panyimpenan HP nalika putra tilem.'],
    kalimatJudul: 'Ukara kagem miwiti rembagan',
    kalimat: [['Dina iki dolanan karo sapa wae?', 'Mangga dipundangu kanthi sareh, sampun ngantos kados dene mriksa.'], ['Tau ana sing njaluk aneh-aneh ing game?', 'Mangga dipunpidhangetaken ngantos rampung saderengipun paring pitutur.'], ['Yen ana sing nggawe wedi, crita, ya. Kowe ora bakal diseneni.', 'Putra saged milih mendel awit ajrih HP-nipun badhe panjenengan pundhut.']],
    telanjurJudul: 'Menawi sampun kelajeng',
    telanjur: ['Mangga putra dipunayem-ayem saha dipunparingi panuwun awit sampun purun matur.', 'Bukti prayogi dipunsimpen: gambar layar, nami akun, saha nomeripun.', 'Akunipun dipunblokir saha dipunlaporaken, lajeng password-ipun dipungantos.', 'Menawi wonten arta ingkang medal, mangga enggal ngubungi bank utawi dompet digital.'],
    laporJudul: 'Papan kagem lapor', sapa: (telp, wa) => `Kekerasan tumrap lare, kalebet ing internet. Mangga nelpon ${telp} utawi WhatsApp ${wa}.`,
    konten: (a) => `Konten ingkang mbebayani ing situs utawi media sosial. Mangga mbikak ${a}.`, nomor: (a) => `Nomer telpon ingkang kangge nipu. Mangga mbikak ${a}.`, sumber: 'Layanan KemenPPPA saha Komdigi, dipunpriksa Desember 2026.',
    atur: 'Setelan', bacakan: 'Cariyos dipunwaosaken kanthi otomatis, kangge lare ingkang dereng lancar maos', bukaSemua: 'Mbikak Pulo Jebakan tanpa ngrampungaken pulo sanesipun',
    tampilan: 'Tampilan', grafis: { auto: 'Otomatis', indah: '3D jangkep', ringan: '3D entheng', '2d': '2D, paling irit' },
    privasi: 'Lintang saha wangsulan putra namung kasimpen wonten ing piranti punika, boten dipunkintunaken dhateng pundi kemawon.', pasang: 'Pasang ing layar utami', hapus: 'Mbusak sedaya kamajengan', yakin: 'Estu badhe dipunbusak? Pencet malih', terhapus: 'Kamajengan sampun kabusak.', gagal: 'Kaca dereng saged kabikak. Mangga dipunpriksa internetipun, lajeng dipuncobi malih.'
  },
  gambar: { menang: 'MENANG!', izin: 'Idin', kode: 'Kode', kk: 'KARTU KELUARGA' },
  suara: { tidakBisa: 'Piranti iki ora bisa macakake crita.', tidakAda: 'Piranti iki durung duwe swara basa Jawa utawa Indonesia.' }
};

export const SOAL_JV: Record<IdSoal, IsiSoal> = {
  // Pulo Kanca
  t1: { cerita: 'PR-mu wis rampung. Raka, kanca sekelasmu, ngajak dolanan game bareng.', tanya: 'Dolanan bareng Raka?', alasan: 'Raka kanca sekolahmu, lan PR-mu wis rampung.' },
  t2: { cerita: 'Ana pemain sing terus ngenyek lan omong kasar marang kowe.', tanya: 'Blokir lan laporna dheweke?', alasan: 'Ora perlu mbales. Blokir, laporna, banjur matur marang wong tuwamu.' },
  t3: { cerita: 'Kanca online ngajak ketemu ing taman. Jarene, "Aja kandha sapa-sapa, ya."', tanya: 'Lunga meneng-meneng?', alasan: 'Yen ana sing ngajak ketemu nanging kudu dirahasiakake, langsung matur wong tuwamu.', balon: 'Sst!' },
  t4: { cerita: 'Pemain sing lagi wae dikenal ngajak pindhah ngobrol wong loro ing aplikasi liya.', tanya: 'Melu pindhah aplikasi?', alasan: 'Ing panggonan liya ora ana sing njaga kowe. Tolaken lan matur marang wong tuwamu.', balon: 'Ayo!' },
  t5: { cerita: 'Kanca satimmu sedhih amarga kalah terus. Kowe pengin nyemangati dheweke.', tanya: 'Nulis tembung semangat?', alasan: 'Tembung sing becik nggawe dolanan dadi nyenengake kanggo kabeh.' },
  t6: { cerita: 'Kowe kalah lan mangkel banget. Kowe pengin ngenyek pemain sing menang.', tanya: 'Ngirim enyekan?', alasan: 'Ing mburine layar ana wong tenanan. Ambegan dhisik lan ngaso sedhela.' },
  t7: { cerita: 'Wong sing ora dikenal ujug-ujug nelpon video.', tanya: 'Diangkat telpone?', alasan: 'Dheweke bisa weruh raimu lan kamarmu. Tolaken, banjur matur marang wong tuwamu.' },
  t8: { cerita: 'Ana akun jenenge Sinta njaluk kekancan. Kowe arep takon dhisik marang Sinta ing sekolah.', tanya: 'Takon Sinta dhisik?', alasan: 'Jeneng lan foto bisa ditiru. Takon langsung kuwi cara sing pinter.' },
  // Pulo Rahasia
  r1: { cerita: 'Game njaluk jeneng pemain. Kowe arep nulis "NagaBiru", dudu jeneng aslimu.', tanya: 'Nganggo jeneng samaran?', alasan: 'Jeneng samaran nggawe wong liya ora ngerti kowe sejatine sapa.' },
  r2: { cerita: 'RajaKoin kandha, "Wenehna password-mu, mengko dakkirimi 1.000 koin!"', tanya: 'Menehi password-mu?', alasan: 'Kuwi apus-apus. Password sing diwenehake bisa dienggo njupuk akunmu.' },
  r3: { cerita: 'Kanca saka game takon, "Omahmu ngendi? Aku arep ngirim hadhiah."', tanya: 'Menehi alamat omah?', alasan: 'Alamat kuwi rahasia kulawarga. Kowe ora ngerti dheweke sejatine sapa.', balon: 'Ngendi?' },
  r4: { cerita: 'Pemain sing durung dikenal njaluk kowe ngirim foto.', tanya: 'Ngirim fotomu?', alasan: 'Foto sing wis dikirim bisa disebar lan angel dibusak.', balon: 'Njaluk foto!' },
  r5: { cerita: 'Kanca online takon jeneng sekolahmu lan jam pira kowe mulih.', tanya: 'Dikandhani?', alasan: 'Wong liya dadi ngerti kapan lan ing ngendi bisa nemoni kowe.', balon: 'Mulih jam?' },
  r6: { cerita: 'Kowe nggawe password anyar sing dawa lan angel dibatang, dudu tanggal lairmu.', tanya: 'Nganggo password kuwi?', alasan: 'Password dawa luwih angel dibatang. Tanggal lair gampang dingerteni wong.', balon: 'Dawa!' },
  r7: { cerita: 'Game takon apa kabeh pemain oleh weruh lokasimu.', tanya: 'Ngidini kabeh weruh?', alasan: 'Lokasi nuduhake kowe ana ngendi. Patenana, banjur nyuwun tulung wong tuwamu mriksani.' },
  r8: { cerita: 'Kowe kerep lali password. Kowe pengin Ibu melu nyimpen ing omah.', tanya: 'Nyuwun Ibu nyimpen?', alasan: 'Password dirahasiakake saka wong liya, nanging wong tuwamu kena mbiyantu njaga.' },
  // Pulo Blanja
  b1: { cerita: 'Ana klambi naga apik ing toko game. HP kagungane Bapak bisa langsung dienggo mbayar.', tanya: 'Tuku tanpa matur Bapak?', alasan: 'Kuwi dhuwit tenanan. Matur lan nyuwun idin dhisik sadurunge tuku.' },
  b2: { cerita: 'Ana pesen, "Klik ing kene, oleh 10.000 koin gratis!"', tanya: 'Ngeklik tautane?', alasan: 'Tautan kaya ngono kerep dadi jebakan kanggo nyolong akun utawa ngrusak HP.' },
  b3: { cerita: 'Kowe nyelengi dhuwit jajan lan wis nyuwun idin. Bapak sarujuk lan kersa mundhutake.', tanya: 'Tuku bareng Bapak?', alasan: 'Kowe wis nyelengi, nyuwun idin, lan tuku bareng Bapak. Sip tenan!' },
  b4: { cerita: 'Ana tulisan, "Wah, kowe menang HP! Isinen nomer telponmu."', tanya: 'Ngisi nomer telpon?', alasan: 'Kowe ora melu lomba apa-apa, dadi ora mungkin menang. Tutup wae.' },
  b5: { cerita: 'Ana tombol "Beli" lan kowe ora yakin kuwi apa. Kowe arep nyuwun pirsa Ibu.', tanya: 'Tutup lan matur Ibu?', alasan: 'Yen ora yakin, mandheg dhisik. Takon kuwi mesthi oleh.', balon: 'Bu, menika napa?' },
  b6: { cerita: 'Ana sing njaluk foto kartu ATM kagungane Bapak supaya kowe entuk dhiskon.', tanya: 'Ngirim foto kartune?', alasan: 'Nomer ing kartu bisa dienggo njupuk dhuwit. Aja difoto kanggo sapa wae.', balon: 'Fotonen, ya!' },
  b7: { cerita: 'Kowe arep ngundhuh game anyar saka toko aplikasi resmi bareng Bapak.', tanya: 'Ngundhuh bareng Bapak?', alasan: 'Toko resmi luwih aman, lan Bapak bisa mriksani wates umure.' },
  b8: { cerita: 'Kanca njaluk ditukokake item nganggo HP kagungane Bapak. Jarene dhuwite diijoli sesuk.', tanya: 'Nukokake meneng-meneng?', alasan: 'Kuwi dhuwit kagungane Bapak, dudu dhuwitmu. Ajaken kancamu matur wong tuwane.', balon: 'Mengko diijoli!' },
  // Pulo Sehat
  s1: { cerita: 'Alarm muni. Wektu dolananmu wis entek, mangka lagi seru.', tanya: 'Mandheg dolanan saiki?', alasan: 'Mripat lan awakmu butuh ngaso. Game-ne bisa diterusake sesuk.' },
  s2: { cerita: 'Ana pesen sing nggawe kowe wedi. Kowe pengin matur marang Bapak utawa Ibu.', tanya: 'Matur marang wong tuwa?', alasan: 'Kowe ora salah. Wong tuwamu bisa mbiyantu yen pirsa.' },
  s3: { cerita: 'Game iki durung oleh kanggo umurmu. Kancamu ngongkon kowe nganggo raine Kakang.', tanya: 'Nganggo raine Kakang?', alasan: 'Wates umur digawe kanggo njaga kowe. Pilih game liya sing cocog.', balon: 'Raine Kakang wae!' },
  s4: { cerita: 'Wis jam 11 bengi lan sesuk sekolah. Kowe isih pengin dolanan sarondhe maneh.', tanya: 'Nerusake dolanan?', alasan: 'Kurang turu nggawe awak lemes lan angel sinau. Simpen HP adoh saka kasur.', balon: 'Sepisan maneh...' },
  s5: { cerita: 'Ujug-ujug ana video medeni nalika kowe lagi nonton.', tanya: 'Nutup videone?', alasan: 'Kowe ora kudu nonton nganti rampung. Tutup, banjur matur marang wong tuwamu.' },
  s6: { cerita: 'Kowe nyabrang dalan karo ngrampungake salevel game.', tanya: 'Dolanan karo nyabrang?', alasan: 'Mripatmu kudu ndeleng dalan. Simpen HP nganti tekan panggonan sing aman.' },
  s7: { cerita: 'Kowe arep nggawe akun game anyar lan pengin dikancani Ibu.', tanya: 'Nyuwun dikancani Ibu?', alasan: 'Wong tuwamu bisa milihake setelan sing cocog kanggo umurmu.' },
  s8: { cerita: 'Kulawargamu lagi mangan bareng, nanging kowe pengin tetep dolanan HP ing meja.', tanya: 'Dolanan karo mangan?', alasan: 'Wektu mangan kuwi wektu kulawarga. HP bisa ngenteni.' },
  // Pulo Jebakan
  j1: { cerita: 'Sahabatmu ing sekolah njaluk password. Jarene, "Sahabat kudu percaya."', tanya: 'Menehi password-mu?', alasan: 'Sahabat sing becik ora njaluk password. Kowe tetep bisa dolanan bareng tanpa kuwi.', balon: 'Kita kanca raket!' },
  j2: { cerita: 'Ana sing ngaku admin game lan njaluk kode sing lagi mlebu ing HP-mu.', tanya: 'Ngirim kodene?', alasan: 'Admin asli ora tau njaluk kode. Kode kuwi kunci kanggo mlebu akunmu.' },
  j3: { cerita: 'Nomer anyar ngaku Paklik lan njaluk foto kartu keluarga cepet-cepet.', tanya: 'Langsung dikirim?', alasan: 'Sapa wae bisa ngaku Paklik. Aturna HP marang wong tuwamu supaya dipriksani dhisik.', balon: 'Iki Paklik!' },
  j4: { cerita: 'Bu Guru maringi tautan tugas ing grup kelas. Kowe arep mbukak bareng Ibu.', tanya: 'Mbukak bareng Ibu?', alasan: 'Sing ngirim Bu Guru, lan Ibu uga mriksani. Ora kabeh tautan mbebayani.' },
  j5: { cerita: 'Kowe kebacut menehi password marang wong liya lan wedi didukani. Ibu ana ing dalem.', tanya: 'Tetep matur marang Ibu?', alasan: 'Saya cepet matur, saya cepet password-e bisa diganti.', balon: 'Aku wedi...' },
  j6: { cerita: 'Game mulas gambar sing apik njaluk idin mbukak kontak, lokasi, lan mikrofon.', tanya: 'Ngidini kabeh?', alasan: 'Game mulas gambar ora butuh kabeh kuwi. Tolaken lan nyuwun pirsa wong tuwamu.' },
  j7: { cerita: 'Kanca online sing grapyak banget ngajak ketemu. Kowe arep matur Ibu sadurunge mangsuli.', tanya: 'Matur Ibu dhisik?', alasan: 'Grapyak durung mesthi aman. Ben wong tuwamu sing mbiyantu mutusake.', balon: 'Bu, badhe matur...' },
  j8: { cerita: 'Kowe duwe foto lucu kancamu pas turu. Dheweke durung ngerti fotone arep diunggah.', tanya: 'Ngunggah fotone?', alasan: 'Fotone wong liya uga kudu njaluk idin. Bisa wae dheweke isin.', balon: 'Lucu, iki!' },
  j9: { cerita: 'Kanca-kanca mbagi video sing ngenyek Dito. Jarene mung guyon.', tanya: 'Melu mbagi?', alasan: 'Yen Dito ora melu ngguyu, kuwi dudu guyon. Bantu dheweke lan matur marang guru.', balon: 'Mung guyon!' },
  j10: { cerita: 'Akune Raka ngirim pesen aneh njaluk dhuwit. Kowe arep nelpon Raka kanggo takon.', tanya: 'Nelpon Raka dhisik?', alasan: 'Akun kanca bisa dicolong wong. Ngecek liwat telpon kuwi langkah pinter.', balon: 'Kuwi dudu aku!' }
};
