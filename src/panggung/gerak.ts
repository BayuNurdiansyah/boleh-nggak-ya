// Gerakan kamera dan Momo (lompat, gepeng, terbang antarpulau). Panggung 3D dan 2D hanya menggambar nilai di sini.
import { gsap } from 'gsap';
import { bidik, kaki, ukuranLayar, type Kamera, type Mode, type Tempat, type Ukuran } from './kamera';

export type Suasana = 'sapa' | 'tanya' | 'senang' | 'sedih';

export class Gerak {
  u: Ukuran = ukuranLayar();
  mode: Mode = 'awal';
  tempat: Tempat = 'rumah';
  suasana: Suasana = 'tanya';
  mahkota = false;
  kam: Kamera = bidik('awal', 'rumah', this.u);
  pos = kaki('rumah', this.u);
  tubuh = { lompat: 0, gepeng: 1, putar: 0, senang: 0, sedih: 0 };
  private tiba: (() => void) | null = null;

  constructor(readonly tanpaGerak: boolean) {}

  private get momoDi(): Tempat { return this.mode === 'peta' ? 'rumah' : this.tempat; }

  /** Langsung ke posisi akhir. Dipakai saat ukuran layar berubah, juga di tengah penerbangan. */
  pasang(): void {
    this.u = ukuranLayar();
    gsap.killTweensOf([this.kam, this.pos, this.tubuh]);
    Object.assign(this.kam, bidik(this.mode, this.tempat, this.u));
    Object.assign(this.pos, kaki(this.momoDi, this.u));
    Object.assign(this.tubuh, { lompat: 0, gepeng: 1, putar: 0, senang: this.suasana === 'senang' ? 1 : 0, sedih: this.suasana === 'sedih' ? 1 : 0 });
    this.sampai();
  }
  private sampai(): void { const f = this.tiba; this.tiba = null; f?.(); }

  pindah(mode: Mode, tempat: Tempat = 'rumah'): Promise<void> {
    const asal = this.momoDi;
    this.sampai();
    this.mode = mode; this.tempat = tempat;
    const tuju = this.momoDi, k = kaki(tuju, this.u), t = this.tubuh;
    if (this.tanpaGerak) { this.pasang(); return Promise.resolve(); }
    return new Promise((ok) => {
      this.tiba = ok;
      gsap.killTweensOf([this.kam, this.pos]);
      gsap.to(this.kam, { ...bidik(mode, tempat, this.u), duration: 1.35, ease: 'power3.inOut', onComplete: () => this.sampai() });
      if (asal === tuju) return;
      const jarak = Math.hypot(k.x - this.pos.x, k.y - this.pos.y);
      gsap.killTweensOf(t, 'lompat,gepeng,putar');
      gsap.timeline()
        .to(t, { gepeng: 0.68, duration: 0.18 }).to(t, { gepeng: 1.2, duration: 0.12 })
        .to(this.pos, { ...k, duration: 0.85, ease: 'sine.inOut' }, 0.26)
        .to(t, { lompat: 2 + jarak * 0.16, duration: 0.42, ease: 'sine.out' }, 0.26).to(t, { lompat: 0, duration: 0.43, ease: 'sine.in' }, 0.68)
        .fromTo(t, { putar: 0 }, { putar: Math.PI * 2, duration: 0.8, ease: 'sine.inOut' }, 0.28).set(t, { putar: 0 })
        .to(t, { gepeng: 0.7, duration: 0.09 }, 1.11).to(t, { gepeng: 1, duration: 0.7, ease: 'elastic.out(1,.4)' });
    });
  }

  setSuasana(s: Suasana): void {
    this.suasana = s;
    const t = this.tubuh;
    gsap.killTweensOf(t, 'senang,sedih');
    gsap.to(t, { senang: s === 'senang' ? 1 : 0, sedih: s === 'sedih' ? 1 : 0, duration: this.tanpaGerak ? 0 : 0.35 });
    if (this.tanpaGerak || s === 'sapa') return;
    gsap.killTweensOf(t, 'lompat,gepeng');
    const j = gsap.timeline();
    if (s === 'senang') {
      for (const tinggi of [1.05, 0.7]) {
        j.to(t, { gepeng: 0.76, duration: 0.1 }).to(t, { gepeng: 1.16, lompat: tinggi, duration: 0.24, ease: 'power2.out' })
          .to(t, { lompat: 0, gepeng: 1.06, duration: 0.2, ease: 'power2.in' }).to(t, { gepeng: 0.8, duration: 0.07 });
      }
      j.to(t, { gepeng: 1, duration: 0.55, ease: 'elastic.out(1,.4)' });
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
