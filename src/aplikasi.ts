// Penghubung aturan main, layar, panggung, dan suara.
import { gsap } from 'gsap';
import { pulau, PULAU_AKHIR, type IdPulau } from './data/pulau';
import { soalSekarang, bintangSesi, buatSesi, catatHasil, catatJawaban, jawab, maju, selesai, sudahDijawab, terbuka, type Sesi } from './inti/permainan';
import { KEMAJUAN_AWAL, muat, simpan, type Kemajuan } from './inti/simpanan';
import type { Jawaban } from './data/soal';
import { catatan, fokus, fokusSoal, konfeti, satu } from './layar/alat';
import { JUMLAH_KENALAN, layarAwal, layarKenalan } from './layar/awal';
import { layarHasil, layarSertifikat, NAMA_CADANGAN } from './layar/hasil';
import { gambarKepala } from './layar/kepala';
import { layarPeta, taruhLabel } from './layar/peta';
import { layarSoal, teksBacaan } from './layar/soal';
import { panggung, tanpaGerak } from './panggung';
import { efek, setBunyi } from './suara/efek';
import { bacakan, diam } from './suara/pembaca';

export type Layar = 'awal' | 'kenalan' | 'peta' | 'soal' | 'hasil' | 'sertifikat';
const LANGIT = '#2ba8e8';
const jeda = (d: number, f: () => void) => gsap.delayedCall(tanpaGerak ? 0 : d, f);

export class Aplikasi {
  data: Kemajuan = muat();
  sesi: Sesi | null = null;
  layar: Layar = 'awal';
  langkah = 0;
  /** Menahan pencetan selama perpindahan layar */
  private sibuk = false;

  mulai(): void {
    setBunyi(this.data.bunyi);
    this.tampil('awal'); panggung.suasana('sapa');
    void panggung.mulai(this.data.grafis);
    gsap.ticker.add(() => { if (this.layar === 'peta') taruhLabel(); });
    document.addEventListener('click', (e) => this.klik(e));
    document.addEventListener('keydown', (e) => this.tombol(e));
    document.addEventListener('input', (e) => {
      const t = e.target as HTMLInputElement; if (t.id !== 'nama') return;
      this.ubah({ nama: t.value }); satu('#namaSertifikat')!.textContent = t.value.trim() || NAMA_CADANGAN;
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) diam(); });
  }

  ubah(k: Partial<Kemajuan>): void { this.data = { ...this.data, ...k }; simpan(this.data); }
  hapusKemajuan(): void {
    const { bunyi, bacakan: b, grafis } = this.data;
    this.data = { ...KEMAJUAN_AWAL, bunyi, bacakan: b, grafis, sudahKenalan: true }; simpan(this.data);
  }
  bacakan(teks: string): void { const p = bacakan(teks); if (p) catatan(p); }

  tampil(l: Layar): void {
    this.layar = l; diam(); gambarKepala(this);
    const langit = l === 'sertifikat' ? pulau(PULAU_AKHIR).langit : (l === 'soal' || l === 'hasil') && this.sesi ? pulau(this.sesi.pulau).langit : LANGIT;
    document.body.style.backgroundColor = langit;
    const tetap = l === 'soal' && this.sesi !== null && sudahDijawab(this.sesi);
    ({ awal: layarAwal, kenalan: layarKenalan, peta: layarPeta, soal: layarSoal, hasil: layarHasil, sertifikat: layarSertifikat })[l](this);
    if (!tetap) scrollTo(0, 0);
    if (l === 'soal' && this.data.bacakan) { const s = this.sesi; jeda(0.5, () => { if (this.layar === 'soal' && this.sesi === s && s) this.bacakan(teksBacaan(this)); }); }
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
      efek.salah(); catatan('Selesaikan empat pulau lain dulu, ya!'); if (!tanpaGerak) gsap.fromTo(`.label[data-pulau=${id}] b`, { x: -9 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.25)' });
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
      const b = bintangSesi(s); this.ubah(catatHasil(this.data, s));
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
    const t = (e.target as Element).closest<HTMLElement>('button'); if (!t || this.sibuk) return;
    if (t.dataset.pulau) return this.kePulau(t.dataset.pulau as IdPulau);
    switch (t.dataset.aksi) {
      case 'mulai':
        if (this.data.sudahKenalan) { void this.kePeta(); break; }
        efek.klik(); this.langkah = 0; void this.ganti(() => { this.tampil('kenalan'); fokus('kenal'); }); break;
      case 'kenal':
        efek.klik();
        if (++this.langkah < JUMLAH_KENALAN) { void this.ganti(() => { panggung.suasana('senang'); this.tampil('kenalan'); fokus('kenal'); }); break; }
        this.ubah({ sudahKenalan: true }); void this.kePeta(); break;
      case 'peta': void this.kePeta(); break;
      case 'boleh': case 'jangan': this.jawab(t.dataset.aksi); break;
      case 'lanjut': void this.lanjut(); break;
      case 'dengar': this.bacakan(teksBacaan(this)); break;
      case 'bunyi': this.ubah({ bunyi: !this.data.bunyi }); setBunyi(this.data.bunyi); efek.klik(); gambarKepala(this); fokus('bunyi'); break;
      case 'bacakan': {
        const n = !this.data.bacakan; this.ubah({ bacakan: n }); t.textContent = `Dibacakan: ${n ? 'nyala' : 'mati'}`; t.setAttribute('aria-pressed', String(n));
        if (n) this.bacakan('Aku akan membacakan ceritanya.'); else diam(); break;
      }
      case 'orangtua': diam(); void import('./layar/orangtua').then((m) => m.bukaOrangtua(this)).catch(() => catatan('Halaman belum bisa dibuka. Cek internet, lalu coba lagi.')); break;
      case 'sertifikat': void this.ganti(() => { panggung.mahkota(true); panggung.suasana('senang'); this.tampil('sertifikat'); efek.menang(); jeda(0.5, () => void konfeti('pesta', 0, 0, 3)); }); break;
    }
  }
  /** Panah kiri atau 1 = Boleh, panah kanan atau 2 = Jangan */
  private tombol(e: KeyboardEvent): void {
    if (e.key === 'Escape' && satu('#orangtua')) { satu('#orangtua [data-aksi=tutup]')?.click(); return; }
    if (satu('#orangtua') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'ArrowLeft' || e.key === '1') this.jawab('boleh');
    else if (e.key === 'ArrowRight' || e.key === '2') this.jawab('jangan');
  }
}
