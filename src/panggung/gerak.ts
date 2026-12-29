// Gerakan kamera dan Momo (lompat, gepeng, terbang antarpulau). Panggung 3D dan 2D hanya menggambar nilai di sini.
import { gsap } from 'gsap';
import type { Dandanan, IdBarang } from '../data/lemari';
import { bidik, kaki, ukuranLayar, type Kamera, type Mode, type Tempat, type Ukuran } from './kamera';

export type Suasana = 'sapa' | 'tanya' | 'senang' | 'sedih';

export class Gerak {
  u: Ukuran = ukuranLayar();
  mode: Mode = 'awal';
  tempat: Tempat = 'rumah';
  suasana: Suasana = 'tanya';
  mahkota = false;
  dandanan: Dandanan = {};
  kam: Kamera = bidik('awal', 'rumah', this.u);
  pos = kaki('rumah', this.u);
  /** maju: jarak ke arah kamera, supaya tidak menembus pulau yang dilewati saat terbang */
  tubuh = { lompat: 0, gepeng: 1, putar: 0, maju: 0, senang: 0, sedih: 0 };
  private tiba: (() => void) | null = null;
  private kamera: gsap.core.Tween | null = null;
  private loncat: gsap.core.Timeline | null = null;

  constructor(readonly tanpaGerak: boolean) {}

  /** Barang yang sedang dipakai. Mahkota sertifikat menggantikan topi. */
  get dipakai(): IdBarang[] { return Object.values(this.mahkota ? { ...this.dandanan, topi: 'mahkota' as const } : this.dandanan); }

  private get momoDi(): Tempat { return this.mode === 'peta' ? 'rumah' : this.tempat; }

  /** Sedang terbang antarpulau */
  get terbang(): boolean { return this.loncat?.isActive() ?? false; }

  /** Menyesuaikan ukuran layar. Address bar HP yang muncul atau hilang tidak boleh memotong penerbangan. */
  pasang(): void {
    const lama = this.u; this.u = ukuranLayar();
    const k = this.kamera;
    if (!this.tanpaGerak && k?.isActive() && this.u.tegak === lama.tegak) {
      const sisa = Math.max(0.2, k.duration() - k.time()); k.kill();
      this.kamera = gsap.to(this.kam, { ...bidik(this.mode, this.tempat, this.u), duration: sisa, ease: 'power2.out', onComplete: () => this.sampai() });
      return;
    }
    this.loncat?.kill(); gsap.killTweensOf([this.kam, this.pos, this.tubuh]);
    Object.assign(this.kam, bidik(this.mode, this.tempat, this.u));
    Object.assign(this.pos, kaki(this.momoDi, this.u));
    Object.assign(this.tubuh, { lompat: 0, gepeng: 1, putar: 0, maju: 0, senang: this.suasana === 'senang' ? 1 : 0, sedih: this.suasana === 'sedih' ? 1 : 0 });
    this.sampai();
  }
  private sampai(): void { const f = this.tiba; this.tiba = null; f?.(); }

  pindah(mode: Mode, tempat: Tempat = 'rumah'): Promise<void> {
    const asal = this.momoDi, sama = this.mode === mode && this.tempat === tempat;
    this.sampai();
    if (sama) return Promise.resolve();
    this.mode = mode; this.tempat = tempat;
    const tuju = this.momoDi, k = kaki(tuju, this.u), t = this.tubuh;
    if (this.tanpaGerak) { this.pasang(); return Promise.resolve(); }
    return new Promise((ok) => {
      this.tiba = ok;
      this.kamera?.kill();
      this.kamera = gsap.to(this.kam, { ...bidik(mode, tempat, this.u), duration: 1.35, ease: 'power3.inOut', onComplete: () => this.sampai() });
      if (asal === tuju) return; // Momo tetap menyelesaikan lompatan yang sedang berjalan
      this.loncat?.kill(); gsap.killTweensOf(this.pos); t.putar %= Math.PI * 2;
      const jarak = Math.hypot(k.x - this.pos.x, k.y - this.pos.y);
      gsap.killTweensOf(t, 'lompat,gepeng,putar,maju');
      this.loncat = gsap.timeline()
        .to(t, { gepeng: 0.72, duration: 0.2, ease: 'sine.inOut' }).to(t, { gepeng: 1.14, duration: 0.12, ease: 'sine.out' })
        .to(this.pos, { ...k, duration: 0.88, ease: 'sine.inOut' }, 0.26)
        .to(t, { lompat: 2 + jarak * 0.16, duration: 0.44, ease: 'power1.out' }, 0.26).to(t, { lompat: 0, duration: 0.44, ease: 'power1.in' }, 0.7)
        .to(t, { maju: 3.6, duration: 0.4, ease: 'sine.out' }, 0.26).to(t, { maju: 0, duration: 0.48, ease: 'sine.in' }, 0.66)
        .to(t, { putar: Math.PI * 2, duration: 0.8, ease: 'sine.inOut' }, 0.28).set(t, { putar: 0 })
        .to(t, { gepeng: 0.74, duration: 0.09, ease: 'sine.out' }, 1.14).to(t, { gepeng: 1, duration: 0.8, ease: 'elastic.out(1,.45)' });
    });
  }

  setSuasana(s: Suasana): void {
    this.suasana = s;
    const t = this.tubuh;
    gsap.killTweensOf(t, 'senang,sedih');
    gsap.to(t, { senang: s === 'senang' ? 1 : 0, sedih: s === 'sedih' ? 1 : 0, duration: this.tanpaGerak ? 0 : 0.35 });
    if (this.tanpaGerak || s === 'sapa' || this.terbang) return;
    gsap.killTweensOf(t, 'lompat,gepeng');
    const j = gsap.timeline();
    if (s === 'senang') {
      // tiga lompatan yang makin rendah, naik dan turun mengikuti gravitasi
      j.to(t, { gepeng: 0.78, duration: 0.14, ease: 'sine.inOut' });
      for (const [tinggi, lama, tekan] of [[1.15, 0.27, 0.8], [0.7, 0.21, 0.86], [0.28, 0.13, 0.93]]) {
        j.to(t, { lompat: tinggi, duration: lama, ease: 'power1.out' }).to(t, { gepeng: 1.08, duration: 0.12, ease: 'sine.out' }, '<')
          .to(t, { lompat: 0, duration: lama, ease: 'power1.in' }).to(t, { gepeng: tekan, duration: 0.08, ease: 'sine.out' });
      }
      j.to(t, { gepeng: 1, duration: 0.7, ease: 'elastic.out(1,.45)' });
    } else if (s === 'sedih') {
      j.to(t, { gepeng: 0.84, lompat: 0, duration: 0.18 }).to(t, { gepeng: 0.95, duration: 0.7, ease: 'elastic.out(1,.5)' });
    } else j.to(t, { gepeng: 1, lompat: 0, duration: 0.3 });
  }
}

/** Yang harus dipunyai setiap panggung */
export interface Panggung {
  /** Letak label pulau di layar */
  label(t: Tempat): { x: number; y: number };
  ukur(): void;
  jeda(v: boolean): void;
  buang(): void;
}
