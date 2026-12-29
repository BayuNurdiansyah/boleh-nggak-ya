// Penghubung aturan main, layar, panggung, dan suara.
import { gsap } from 'gsap';
import { setBahasa, t, type KodeBahasa } from './bahasa';
import { adaBarang, BARANG, barangBaru, gantiDandanan, terbukaBarang, type IdBarang } from './data/lemari';
import { pulau, PULAU_AKHIR, type IdPulau } from './data/pulau';
import { soalSekarang, bintangSesi, buatSesi, catatHasil, catatJawaban, jawab, maju, selesai, sudahDijawab, terbuka, totalBintang, type Sesi } from './inti/permainan';
import { KEMAJUAN_AWAL, muat, simpan, type Kemajuan } from './inti/simpanan';
import type { Jawaban } from './data/soal';
import { catatan, fokus, fokusSoal, konfeti, satu } from './layar/alat';
import { layarAwal, layarKenalan } from './layar/awal';
import { layarHasil, layarSertifikat } from './layar/hasil';
import type { ModeKelas } from './layar/kelas';
import { gambarKepala } from './layar/kepala';
import { layarLemari, segarkanLemari } from './layar/lemari';
import { layarPeta, taruhLabel } from './layar/peta';
import { layarSoal, teksBacaan } from './layar/soal';
import { panggung, tanpaGerak } from './panggung';
import { muatVersiBaru } from './pasang';
import { efek, setBunyi } from './suara/efek';
import { bacakan, diam } from './suara/pembaca';

export type Layar = 'awal' | 'kenalan' | 'peta' | 'soal' | 'hasil' | 'sertifikat' | 'lemari' | 'kelas';
const LANGIT = '#2ba8e8';
const jeda = (d: number, f: () => void) => gsap.delayedCall(tanpaGerak ? 0 : d, f);

export class Aplikasi {
  data: Kemajuan = muat();
  sesi: Sesi | null = null;
  layar: Layar = 'awal';
  langkah = 0;
  /** Barang lemari yang baru terbuka di hasil terakhir */
  hadiah: IdBarang[] = [];
  kelas: ModeKelas | null = null;
  /** Menahan pencetan selama perpindahan layar */
  private sibuk = false;

  async mulai(): Promise<void> {
    setBunyi(this.data.bunyi); panggung.dandani(this.data.dandanan);
    await setBahasa(this.data.bahasa).catch(() => { /* berkas bahasa gagal dimuat: tetap pakai bahasa Indonesia */ });
    this.tampil('awal'); panggung.suasana('sapa');
    void panggung.mulai(this.data.grafis);
    gsap.ticker.add(() => { if (this.layar === 'peta') taruhLabel(); });
    document.addEventListener('click', (e) => this.klik(e));
    document.addEventListener('keydown', (e) => this.tombol(e));
    document.addEventListener('input', (e) => {
      const e2 = e.target as HTMLInputElement; if (e2.id !== 'nama') return;
      this.ubah({ nama: e2.value }); satu('#namaSertifikat')!.textContent = e2.value.trim() || t.sertifikat.cadangan;
    });
    addEventListener('popstate', () => this.mundur());
    document.addEventListener('visibilitychange', () => { if (document.hidden) diam(); });
  }

  ubah(k: Partial<Kemajuan>): void { this.data = { ...this.data, ...k }; simpan(this.data); }
  hapusKemajuan(): void {
    const { bunyi, bacakan: b, grafis, bahasa } = this.data;
    this.data = { ...KEMAJUAN_AWAL, bunyi, bacakan: b, grafis, bahasa, sudahKenalan: true }; simpan(this.data); panggung.dandani({});
  }
  bacakan(teks: string): void { const p = bacakan(teks); if (p) catatan(p); }

  segarkanKepala(): void { gambarKepala(this); }

  tampil(l: Layar): void {
    if (l !== 'kelas') { this.kelas?.tutup(); this.kelas = null; }
    this.layar = l; diam(); this.catatRiwayat(); if (l === 'awal' && muatVersiBaru()) return; gambarKepala(this);
    const langit = l === 'sertifikat' ? pulau(PULAU_AKHIR).langit : (l === 'soal' || l === 'hasil') && this.sesi ? pulau(this.sesi.pulau).langit : LANGIT;
    document.body.style.backgroundColor = langit;
    const tetap = l === 'soal' && this.sesi !== null && sudahDijawab(this.sesi);
    ({ awal: layarAwal, kenalan: layarKenalan, peta: layarPeta, soal: layarSoal, hasil: layarHasil, sertifikat: layarSertifikat, lemari: layarLemari, kelas: () => this.kelas?.gambar() })[l](this);
    if (!tetap) scrollTo(0, 0);
    if (l === 'soal' && this.data.bacakan) { const s = this.sesi; jeda(0.5, () => { if (this.layar === 'soal' && this.sesi === s && s) this.bacakan(teksBacaan(this)); }); }
  }

  /** Satu langkah riwayat browser selama tidak di halaman awal, supaya tombol kembali HP tidak langsung menutup game */
  private catatRiwayat(paksa = false): void {
    try {
      const ada = (history.state as { bny?: number } | null)?.bny === 1;
      if (this.layar === 'awal') { if (ada) history.back(); } else if (!ada || paksa) history.pushState({ bny: 1 }, '');
    } catch { /* halaman yang melarang riwayat */ }
  }
  private mundur(): void {
    if (this.layar === 'awal' || (history.state as { bny?: number } | null)?.bny === 1) return;
    const tutup = satu('#orangtua [data-aksi=tutup]');
    if (tutup || this.sibuk) { this.catatRiwayat(true); tutup?.click(); return; }
    if (this.layar === 'peta' || this.layar === 'kenalan' || this.layar === 'kelas') this.keAwal(); else void this.kePeta();
  }

  /** Mengosongkan layar lama, lalu menjalankan langkah berikutnya */
  private async ganti(f: () => void | Promise<void>): Promise<void> {
    if (this.sibuk) return;
    this.sibuk = true; diam();
    try {
      if (!tanpaGerak && satu('#isi>*')) await gsap.to('#isi>*', { opacity: 0, y: -24, duration: 0.22, ease: 'power2.in' });
      satu('#isi')!.innerHTML = '';
      await f();
    } finally { this.sibuk = false; }
  }

  private kePeta(): Promise<void> {
    return this.ganti(() => {
      efek.lompat(); panggung.mahkota(false); panggung.suasana('sapa'); void panggung.pindah('peta');
      this.tampil('peta');
    });
  }
  private kePulau(id: IdPulau): void {
    if (!terbuka(id, this.data)) {
      efek.salah(); catatan(t.peta.pesanKunci); if (!tanpaGerak) gsap.fromTo(`.label[data-pulau=${id}] b`, { x: -9 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.25)' });
      return;
    }
    void this.ganti(async () => {
      this.sesi = buatSesi(id, this.data.ulang); this.layar = 'soal';
      efek.lompat(); document.body.style.backgroundColor = pulau(id).langit; gambarKepala(this);
      panggung.mahkota(false); panggung.suasana('tanya');
      await panggung.pindah('main', id);
      this.tampil('soal'); fokusSoal();
    });
  }

  private keAwal(): void {
    void this.ganti(() => {
      if (document.fullscreenElement) void document.exitFullscreen();
      panggung.mahkota(false); panggung.suasana('sapa'); void panggung.pindah('awal'); this.tampil('awal');
    });
  }
  private keLemari(): void {
    void this.ganti(() => { efek.klik(); panggung.mahkota(false); panggung.suasana('tanya'); void panggung.pindah('awal'); this.tampil('lemari'); });
  }
  private pakaiBarang(b: IdBarang): void {
    const n = totalBintang(this.data);
    if (!terbukaBarang(b, n)) { efek.salah(); catatan(t.lemari.kurang(BARANG[b].butuh - n)); return; }
    this.ubah({ dandanan: gantiDandanan(this.data.dandanan, b) }); panggung.dandani(this.data.dandanan);
    if (this.data.dandanan[BARANG[b].jenis] === b) efek.benar(); // melepas barang tidak berbunyi
    panggung.suasana('senang'); segarkanLemari(this); satu(`[data-barang=${b}]`)?.focus({ preventScroll: true });
  }
  private async gantiBahasa(b: KodeBahasa): Promise<void> {
    if (b === this.data.bahasa) return;
    try { await setBahasa(b); } catch { catatan(t.ortu.gagal); return; }
    this.ubah({ bahasa: b }); efek.klik(); this.tampil(this.layar); satu(`[data-bahasa=${b}]`)?.focus({ preventScroll: true });
  }

  private jawab(j: Jawaban): void {
    const s = this.sesi; if (this.layar !== 'soal' || !s || sudahDijawab(s) || this.sibuk) return;
    const r = satu(`[data-aksi=${j}]`)?.getBoundingClientRect(), baru = jawab(s, j), benar = baru.hasil[s.no];
    this.sesi = baru; this.ubah(catatJawaban(this.data, soalSekarang(s), benar));
    this.tampil('soal'); panggung.suasana(benar ? 'senang' : 'sedih');
    if (benar) {
      efek.benar(); if (r) void konfeti('jawaban', (r.left + r.width / 2) / innerWidth, r.top / innerHeight);
      if (!tanpaGerak) gsap.from(`.jalan i:nth-child(${s.no + 1})`, { scaleY: 3, duration: 0.6, ease: 'elastic.out(1,.4)' });
    } else {
      efek.salah();
      if (!tanpaGerak) {
        gsap.fromTo('.kartu', { x: -16 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.2,.2)', clearProps: 'transform' });
        gsap.from(`.nyawa svg:nth-child(${baru.nyawa + 1})`, { scale: 2.3, rotation: 30, duration: 0.7, ease: 'elastic.out(1,.4)' });
      }
    }
    fokus('lanjut'); satu('[data-aksi=lanjut]')?.scrollIntoView({ block: 'nearest', behavior: tanpaGerak ? 'auto' : 'smooth' });
  }

  private async lanjut(): Promise<void> {
    const s = this.sesi; if (!s || this.sibuk || !sudahDijawab(s)) return;
    if (selesai(s)) {
      const b = bintangSesi(s), dulu = totalBintang(this.data); this.ubah(catatHasil(this.data, s)); this.hadiah = barangBaru(dulu, totalBintang(this.data));
      await this.ganti(() => {
        panggung.suasana(b ? 'senang' : 'sedih'); this.tampil('hasil');
        for (let k = 0; k < b; k++) jeda(0.45 + k * 0.28, () => efek.bintang(k));
        if (b) jeda(1.2, () => { if (this.layar === 'hasil') { efek.menang(); void konfeti('pesta', 0, 0, b); } });
      });
      return;
    }
    this.sibuk = true; diam(); panggung.suasana('tanya');
    if (!tanpaGerak) await gsap.to('.kartu', { x: -260, rotation: -9, opacity: 0, duration: 0.26, ease: 'power2.in' });
    this.sesi = maju(s); this.sibuk = false; this.tampil('soal'); fokusSoal();
  }

  private klik(e: Event): void {
    const e2 = (e.target as Element).closest<HTMLElement>('button'); if (!e2 || this.sibuk) return;
    if (this.layar === 'kelas' && this.kelas?.klik(e2)) return;
    if (adaBarang(e2.dataset.barang)) return this.pakaiBarang(e2.dataset.barang);
    if (e2.dataset.pulau) return this.kePulau(e2.dataset.pulau as IdPulau);
    switch (e2.dataset.aksi) {
      case 'mulai':
        if (this.data.sudahKenalan) { void this.kePeta(); break; }
        efek.klik(); this.langkah = 0; void this.ganti(() => { this.tampil('kenalan'); fokus('kenal'); }); break;
      case 'kenal':
        efek.klik();
        if (++this.langkah < t.kenalan.length) { void this.ganti(() => { panggung.suasana('senang'); this.tampil('kenalan'); fokus('kenal'); }); break; }
        this.ubah({ sudahKenalan: true }); void this.kePeta(); break;
      case 'peta': void this.kePeta(); break;
      case 'boleh': case 'jangan': this.jawab(e2.dataset.aksi); break;
      case 'lanjut': void this.lanjut(); break;
      case 'dengar': this.bacakan(teksBacaan(this)); break;
      case 'bunyi': this.ubah({ bunyi: !this.data.bunyi }); setBunyi(this.data.bunyi); efek.klik(); gambarKepala(this); fokus('bunyi'); break;
      case 'bacakan': {
        const n = !this.data.bacakan; this.ubah({ bacakan: n }); e2.textContent = t.awal.dibacakan(n); e2.setAttribute('aria-pressed', String(n));
        if (n) this.bacakan(t.awal.contohBaca); else diam(); break;
      }
      case 'orangtua': diam(); void import('./layar/orangtua').then((m) => m.bukaOrangtua(this)).catch(() => catatan(t.ortu.gagal)); break;
      case 'bahasa': void this.gantiBahasa(e2.dataset.bahasa as KodeBahasa); break;
      case 'lemari': this.keLemari(); break;
      case 'keawal': this.keAwal(); break;
      case 'layarpenuh': if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => { /* ditolak browser */ }); break;
      case 'kelas': void import('./layar/kelas').then((m) => this.ganti(() => { efek.klik(); this.kelas = new m.ModeKelas(this); this.tampil('kelas'); void panggung.pindah('main', 'teman'); })).catch(() => catatan(t.ortu.gagal)); break;
      case 'sertifikat': void this.ganti(() => { panggung.mahkota(true); panggung.suasana('senang'); this.tampil('sertifikat'); efek.menang(); jeda(0.5, () => void konfeti('pesta', 0, 0, 3)); }); break;
    }
  }
  /** Panah kiri atau 1 = Boleh, panah kanan atau 2 = Jangan */
  private tombol(e: KeyboardEvent): void {
    if (e.key === 'Escape' && satu('#orangtua')) { satu('#orangtua [data-aksi=tutup]')?.click(); return; }
    if (satu('#orangtua') || e.ctrlKey || e.metaKey || e.altKey) return;
    const j = e.key === 'ArrowLeft' || e.key === '1' ? 'boleh' : e.key === 'ArrowRight' || e.key === '2' ? 'jangan' : null;
    if (j) { if (this.layar === 'kelas') this.kelas?.tombol(j); else this.jawab(j); }
  }
}
