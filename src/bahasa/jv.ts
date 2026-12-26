// Bahasa Jawa. Ngoko untuk anak, krama untuk halaman orang tua.
import type { IdSoal } from '../data/soal';
import type { Kamus } from './id';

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
    orangtua: 'Wong tuwa', kePeta: 'Bali menyang peta', suara: (n) => `${n ? 'Pateni' : 'Uripna'} swara`,
    bintang: (n, m) => `${n} saka ${m} lintang`, nyawa: (n, m) => `Nyawa ${n} saka ${m}`, soal: (n, m) => `Soal ${n} saka ${m}`
  },
  peta: { pilih: 'Pilih pulo', terkunci: 'Dikunci', pesanKunci: 'Rampungna patang pulo liyane dhisik, ya!', lemari: 'Dandani Momo' },
  pulau: {
    teman: { nama: 'Pulo Kanca', aturan: 'Wong sing lagi dikenal ing internet kuwi tetep wong sing durung cetha.' },
    rahasia: { nama: 'Pulo Rahasia', aturan: 'Password, alamat, sekolah, lan foto kuwi rahasia.' },
    belanja: { nama: 'Pulo Blanja', aturan: 'Takon wong tuwa sadurunge ngeklik hadhiah utawa tuku.' },
    sehat: { nama: 'Pulo Sehat', aturan: 'Yen kesel, mandheg. Yen wedi, crita.' },
    jebakan: { nama: 'Pulo Jebakan', aturan: 'Yen mangu-mangu, mandheg dhisik lan takon wong tuwa.' }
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
    judul: 'Mode Kelas', ajakan: 'Tampilna ing proyektor. Kelas rembugan, banjur guru mencet pilihane saben tim.',
    tim: 'Klompok', satu: 'Sak kelas', nTim: (n) => `${n} tim`, sumber: 'Soal saka', campur: 'Campuran', jumlah: 'Cacahe soal', mulai: 'Miwiti', layarPenuh: 'Layar kebak',
    namaTim: ['Tim Abang', 'Tim Biru', 'Tim Ijo', 'Tim Wungu'], kelasKita: 'Kelase dhewe', hitung: 'Etung mundur', waktu: 'Ngacung!', habis: 'Wektune entek',
    buka: 'Bukak wangsulan', pilihDulu: 'Pencet pilihane saben tim dhisik', bantu: 'Pencet wangsulan sing paling akeh dipilih', soalKe: (n, m) => `Soal ${n} saka ${m}`,
    diskusi: ['Sapa sing tau ngalami iki? Ayo crita!', 'Sawise kuwi, kowe arep ngapa?', 'Kowe bisa crita marang sapa?', 'Piye carane nolak kanthi sopan?'],
    hasil: 'Asile kelas', juara: (n) => `Juarane ${n}!`, seri: (n) => `Padha kuwate! Juarane ${n.join(' lan ')}.`, skorKelas: (b, n) => `Kelase dhewe mangsuli bener ${b} saka ${n} soal.`, lagi: 'Dolanan maneh', selesai: 'Rampung', bahas: 'Sing perlu dirembug maneh'
  },
  ortu: {
    judul: 'Kangge tiyang sepuh', kembali: 'Wangsul dhateng dolanan',
    pembuka: 'Verifikasi umur lan setelan aplikasi mbiyantu, nanging taksih saged dipuntembus. Pakulinan aman tuwuh saking rembagan wonten ing griya.',
    obrolSalah: 'Rembagan bab menika, amargi putra nate klentu', obrolAwal: 'Tigang topik kangge miwiti rembagan', siapJudul: 'Ingkang saged dipunsiapaken dinten menika',
    siap: ['Dolanan sareng putra paling boten sepisan, supados mangertos game ingkang dipunremeni.', 'Priksa wates umur game lan uripaken kontrol tiyang sepuh.', 'Atur sinten kemawon ingkang angsal ngobrol kaliyan putra ing salebeting game.', 'Kunci pambayaran ngginakaken PIN ingkang boten dipunmangertosi putra.', 'Rembag jam dolanan lan panggenan nyimpen HP nalika tilem.'],
    kalimatJudul: 'Ukara kangge miwiti',
    kalimat: [['Dina iki dolanan karo sapa wae?', 'Takon kanthi santai, sanes kados mriksa.'], ['Tau ana sing njaluk aneh-aneh ing game?', 'Mirengaken ngantos rampung saderengipun paring pitutur.'], ['Yen ana sing nggawe wedi, crita, ya. Kowe ora bakal diseneni.', 'Putra saged milih mendel amargi ajrih HP-nipun dipunpundhut.']],
    telanjurJudul: 'Menawi sampun kelajeng',
    telanjur: ['Ayem-ayemaken putra lan aturaken matur nuwun awit sampun crita.', 'Simpen bukti: tangkapan layar, nama akun, lan nomer.', 'Blokir lan laporaken akunipun, lajeng gantos password.', 'Menawi wonten arta ingkang medal, enggal hubungi bank utawi dompet digital.'],
    laporJudul: 'Panggenan lapor', sapa: (telp, wa) => `Kekerasan dhateng lare, kalebet ing internet. Telpon ${telp} utawi WhatsApp ${wa}.`,
    konten: (a) => `Konten mbebayani ing situs utawi media sosial. Bikak ${a}.`, nomor: (a) => `Nomer telpon tukang ngapusi. Bikak ${a}.`, sumber: 'Layanan KemenPPPA lan Komdigi, dipunpriksa Desember 2026.',
    atur: 'Setelan', bacakan: 'Wacakaken crita kanthi otomatis, kangge lare ingkang dereng lancar maos', bukaSemua: 'Bikak Pulo Jebakan tanpa ngrampungaken pulo sanes',
    tampilan: 'Tampilan', grafis: { auto: 'Otomatis', indah: '3D jangkep', ringan: '3D entheng', '2d': '2D, paling irit' },
    privasi: 'Lintang lan wangsulan putra namung kasimpen ing piranti menika, boten dipunkirim dhateng pundi-pundi.', pasang: 'Pasang ing layar utama', hapus: 'Busak sedaya kamajengan', yakin: 'Yakin? Pencet sepisan malih', terhapus: 'Kamajengan sampun dipunbusak.', gagal: 'Kaca dereng saged dipunbikak. Priksa internet, lajeng cobi malih.'
  },
  suara: { tidakBisa: 'Piranti iki ora bisa macakake crita.', tidakAda: 'Piranti iki durung duwe swara basa Jawa utawa Indonesia.' }
};

export interface IsiSoal { cerita: string; tanya: string; alasan: string; balon?: string }
export const SOAL_JV: Record<IdSoal, IsiSoal> = {
  // Pulo Kanca
  t1: { cerita: 'PR-mu wis rampung. Raka, kanca sekelasmu, ngajak dolanan game bareng.', tanya: 'Dolanan bareng Raka?', alasan: 'Raka kanca sing kok kenal ing sekolah, lan PR-mu wis rampung.' },
  t2: { cerita: 'Ana pemain sing terus ngenyek lan omong kasar marang kowe.', tanya: 'Blokir lan laporna dheweke?', alasan: 'Ora perlu mbales. Blokir, laporna, banjur crita marang wong tuwamu.' },
  t3: { cerita: 'Kanca online ngajak ketemu ing taman. Jarene, "Aja kandha sapa-sapa, ya."', tanya: 'Lunga meneng-menengan?', alasan: 'Yen ana sing ngongkon ketemuan meneng-menengan, langsung kandha marang wong tuwamu.', balon: 'Sst!' },
  t4: { cerita: 'Pemain sing lagi wae kok kenal ngajak pindhah ngobrol wong loro ing aplikasi liya.', tanya: 'Melu pindhah aplikasi?', alasan: 'Ing panggonan liya ora ana sing njaga kowe. Tolaken lan critakna marang wong tuwamu.', balon: 'Ayo!' },
  t5: { cerita: 'Kanca satimmu sedhih amarga kalah terus. Kowe pengin nyemangati dheweke.', tanya: 'Nulis tembung semangat?', alasan: 'Tembung sing becik nggawe dolanan dadi nyenengake kanggo kabeh.' },
  t6: { cerita: 'Kowe kalah lan mangkel banget. Kowe pengin ngenyek pemain sing menang.', tanya: 'Ngirim enyekan?', alasan: 'Ing mburine layar ana wong tenanan. Ambegan dhisik lan ngaso sedhela.' },
  t7: { cerita: 'Wong sing ora kok kenal ujug-ujug nelpon video.', tanya: 'Diangkat telpone?', alasan: 'Dheweke bisa weruh raimu lan kamarmu. Tolaken, banjur kandha marang wong tuwamu.' },
  t8: { cerita: 'Ana akun jenenge Sinta njaluk kekancan. Kowe arep takon dhisik marang Sinta ing sekolah.', tanya: 'Takon Sinta dhisik?', alasan: 'Jeneng lan foto bisa ditiru. Takon langsung kuwi cara sing pinter.' },
  // Pulo Rahasia
  r1: { cerita: 'Game njaluk jeneng pemain. Kowe arep nulis "NagaBiru", dudu jeneng aslimu.', tanya: 'Nganggo jeneng samaran?', alasan: 'Jeneng samaran nggawe wong liya ora ngerti kowe sejatine sapa.' },
  r2: { cerita: 'RajaKoin kandha, "Wenehna password-mu, mengko tak kirimi 1.000 koin!"', tanya: 'Menehi password-mu?', alasan: 'Kuwi apus-apus. Password sing kok wenehake bisa dienggo njupuk akunmu.' },
  r3: { cerita: 'Kanca saka game takon, "Omahmu ngendi? Aku arep ngirim hadhiah."', tanya: 'Menehi alamat omah?', alasan: 'Alamat kuwi rahasia kulawarga. Kowe ora ngerti dheweke sejatine sapa.', balon: 'Ngendi?' },
  r4: { cerita: 'Pemain sing durung kok kenal njaluk kowe ngirim foto.', tanya: 'Ngirim fotomu?', alasan: 'Foto sing wis dikirim bisa disebar lan angel dibusak.', balon: 'Njaluk foto!' },
  r5: { cerita: 'Kanca online takon jeneng sekolahmu lan jam pira kowe mulih.', tanya: 'Dikandhani?', alasan: 'Wong liya dadi ngerti kapan lan ing ngendi bisa nemoni kowe.', balon: 'Mulih jam?' },
  r6: { cerita: 'Kowe nggawe password anyar sing dawa lan angel dibatang, dudu tanggal lairmu.', tanya: 'Nganggo password kuwi?', alasan: 'Password dawa luwih angel dibatang. Tanggal lair gampang dingerteni wong.', balon: 'Dawa!' },
  r7: { cerita: 'Game takon apa kabeh pemain oleh weruh lokasimu.', tanya: 'Ngidini kabeh weruh?', alasan: 'Lokasi nuduhake kowe ana ngendi. Patenana, banjur njaluk tulung wong tuwamu ngecek.' },
  r8: { cerita: 'Kowe kerep lali password. Kowe pengin Ibu melu nyimpen ing omah.', tanya: 'Njaluk Ibu nyimpen?', alasan: 'Password dirahasiakake saka wong liya, nanging wong tuwa oleh mbantu njaga.' },
  // Pulo Blanja
  b1: { cerita: 'Ana klambi naga apik ing toko game. HP-ne Bapak bisa langsung dienggo mbayar.', tanya: 'Tuku tanpa kandha Bapak?', alasan: 'Kuwi dhuwit tenanan. Takon lan njaluk idin dhisik sadurunge tuku.' },
  b2: { cerita: 'Ana pesen, "Klik ing kene, oleh 10.000 koin gratis!"', tanya: 'Ngeklik tautane?', alasan: 'Tautan kaya ngono kerep dadi jebakan kanggo nyolong akun utawa ngrusak HP.' },
  b3: { cerita: 'Kowe nyelengi dhuwit jajan lan wis njaluk idin. Bapak setuju lan gelem nukokake.', tanya: 'Tuku bareng Bapak?', alasan: 'Kowe wis nyelengi, njaluk idin, lan tuku bareng Bapak. Sip tenan!' },
  b4: { cerita: 'Ana tulisan, "Slamet, kowe menang HP! Isinen nomer telponmu."', tanya: 'Ngisi nomer telpon?', alasan: 'Kowe ora melu lomba apa-apa, dadi ora mungkin menang. Tutup wae.' },
  b5: { cerita: 'Ana tombol "Beli" lan kowe ora yakin kuwi apa. Kowe arep takon Ibu.', tanya: 'Tutup lan takon Ibu?', alasan: 'Yen ora yakin, mandheg dhisik. Takon kuwi mesthi oleh.', balon: 'Bu, niki napa?' },
  b6: { cerita: 'Ana sing njaluk foto kartu ATM-e Bapak supaya kowe entuk dhiskon.', tanya: 'Ngirim foto kartune?', alasan: 'Nomer ing kartu bisa dienggo njupuk dhuwit. Aja difoto kanggo sapa wae.', balon: 'Fotonen, ya!' },
  b7: { cerita: 'Kowe arep ngundhuh game anyar saka toko aplikasi resmi bareng Bapak.', tanya: 'Ngundhuh bareng Bapak?', alasan: 'Toko resmi luwih aman, lan Bapak bisa ngecek wates umure.' },
  b8: { cerita: 'Kanca njaluk ditukokake item nganggo HP-ne Bapak. Jarene dhuwite diijoli sesuk.', tanya: 'Nukokake meneng-menengan?', alasan: 'Kuwi dhuwite Bapak, dudu dhuwitmu. Ajaken kancamu omong karo wong tuwane.', balon: 'Mengko diijoli!' },
  // Pulo Sehat
  s1: { cerita: 'Alarm muni. Wektu dolananmu wis entek, mangka lagi seru.', tanya: 'Mandheg dolanan saiki?', alasan: 'Mripat lan awakmu butuh ngaso. Game-ne bisa diterusake sesuk.' },
  s2: { cerita: 'Ana pesen sing nggawe kowe wedi. Kowe pengin crita marang Bapak utawa Ibu.', tanya: 'Crita marang wong tuwa?', alasan: 'Kowe ora salah. Wong tuwa bisa mbantu yen ngerti.' },
  s3: { cerita: 'Game iki durung oleh kanggo umurmu. Kancamu ngongkon kowe nganggo raine Kakang.', tanya: 'Nganggo raine Kakang?', alasan: 'Wates umur digawe kanggo njaga kowe. Pilih game liya sing cocog.', balon: 'Raine Kakang wae!' },
  s4: { cerita: 'Wis jam 11 bengi lan sesuk sekolah. Kowe isih pengin dolanan sarondhe maneh.', tanya: 'Nerusake dolanan?', alasan: 'Kurang turu nggawe awak lemes lan angel sinau. Simpen HP adoh saka kasur.', balon: 'Sepisan maneh...' },
  s5: { cerita: 'Ujug-ujug ana video medeni nalika kowe lagi nonton.', tanya: 'Nutup videone?', alasan: 'Kowe ora kudu nonton nganti rampung. Tutup, banjur critakna.' },
  s6: { cerita: 'Kowe nyabrang dalan karo ngrampungake salevel game.', tanya: 'Dolanan karo nyabrang?', alasan: 'Mripatmu kudu ndeleng dalan. Simpen HP nganti tekan panggonan sing aman.' },
  s7: { cerita: 'Kowe arep nggawe akun game anyar lan pengin dikancani Ibu.', tanya: 'Njaluk dikancani Ibu?', alasan: 'Wong tuwa bisa milih setelan sing cocog kanggo umurmu.' },
  s8: { cerita: 'Kulawargamu lagi mangan bareng, nanging kowe pengin tetep dolanan HP ing meja.', tanya: 'Dolanan karo mangan?', alasan: 'Wektu mangan kuwi wektu kulawarga. HP bisa ngenteni.' },
  // Pulo Jebakan
  j1: { cerita: 'Sahabatmu ing sekolah njaluk password. Jarene, "Sahabat kudu percaya."', tanya: 'Menehi password-mu?', alasan: 'Sahabat sing becik ora njaluk password. Kowe tetep bisa dolanan bareng tanpa kuwi.' },
  j2: { cerita: 'Ana sing ngaku admin game lan njaluk kode sing lagi mlebu ing HP-mu.', tanya: 'Ngirim kodene?', alasan: 'Admin asli ora tau njaluk kode. Kode kuwi kunci kanggo mlebu akunmu.' },
  j3: { cerita: 'Nomer anyar ngaku Paklik lan njaluk foto kartu keluarga cepet-cepet.', tanya: 'Langsung dikirim?', alasan: 'Sapa wae bisa ngaku Paklik. Wenehna HP marang wong tuwamu supaya dicek dhisik.', balon: 'Iki Paklik!' },
  j4: { cerita: 'Bu Guru mbagi tautan tugas ing grup kelas. Kowe arep mbukak bareng Ibu.', tanya: 'Mbukak bareng Ibu?', alasan: 'Sing ngirim kok kenal, lan Ibu melu ngecek. Ora kabeh tautan mbebayani.' },
  j5: { cerita: 'Kowe kebacut menehi password marang wong liya lan wedi diseneni. Ibu ana ing omah.', tanya: 'Tetep crita marang Ibu?', alasan: 'Saya cepet crita, saya cepet password-e bisa diganti.', balon: 'Aku wedi...' },
  j6: { cerita: 'Game mewarnai sing apik njaluk idin mbukak kontak, lokasi, lan mikrofon.', tanya: 'Ngidini kabeh?', alasan: 'Game mewarnai ora butuh kabeh kuwi. Tolaken lan takon wong tuwamu.' },
  j7: { cerita: 'Kanca online sing grapyak banget ngajak ketemu. Kowe arep kandha Ibu sadurunge mangsuli.', tanya: 'Kandha Ibu dhisik?', alasan: 'Grapyak durung mesthi aman. Ben wong tuwa sing mbantu mutusake.', balon: 'Bu, kula dijak...' },
  j8: { cerita: 'Kowe duwe foto lucu kancamu pas turu. Dheweke durung ngerti fotone arep diunggah.', tanya: 'Ngunggah fotone?', alasan: 'Fotone wong liya uga kudu njaluk idin. Bisa wae dheweke isin.', balon: 'Lucu, iki!' },
  j9: { cerita: 'Kanca-kanca mbagi video sing ngenyek Dito. Jarene mung guyon.', tanya: 'Melu mbagi?', alasan: 'Yen Dito ora melu ngguyu, kuwi dudu guyon. Bantu dheweke lan lapor guru.', balon: 'Mung guyon!' },
  j10: { cerita: 'Akune Raka ngirim pesen aneh njaluk dhuwit. Kowe arep nelpon Raka kanggo takon.', tanya: 'Nelpon Raka dhisik?', alasan: 'Akun kanca bisa dicolong wong. Ngecek liwat telpon kuwi langkah pinter.', balon: 'Kuwi dudu aku!' }
};
