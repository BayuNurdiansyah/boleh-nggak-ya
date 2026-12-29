// Letak pulau dan arah kamera. Dipakai bersama oleh panggung 3D dan 2D.
import type { IdPulau } from '../data/pulau';

export type Tempat = IdPulau | 'rumah';
export type Mode = 'awal' | 'peta' | 'main';
export interface Ukuran { w: number; h: number; tegak: boolean }
/** fx dan fy: titik di layar (0 sampai 1) tempat sasaran kamera muncul */
export interface Kamera { x: number; y: number; z: number; d: number; naik: number; fx: number; fy: number }

export const TEMPAT: Tempat[] = ['rumah', 'teman', 'rahasia', 'belanja', 'sehat', 'jebakan'];
type Titik = [number, number, number];
const LEBAR: Record<Tempat, Titik> = { rumah: [0, -4.6, 0], teman: [-9.6, 2.6, 0], rahasia: [0, 3.6, -1], belanja: [9.6, 2.6, 0], sehat: [-9.6, -5, 0], jebakan: [9.6, -5, 0] };
const TEGAK: Record<Tempat, Titik> = { rumah: [-3.7, -8.6, 0], teman: [-3.7, 7.4, 0], rahasia: [3.7, 7.4, 0], belanja: [-3.7, -0.6, 0], sehat: [3.7, -0.6, 0], jebakan: [3.7, -8.6, 0] };

export const SUDUT = 35;
const K = 2 * Math.tan((SUDUT * Math.PI) / 360);

export function ukuranLayar(): Ukuran {
  const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight);
  return { w, h, tegak: w / h < 1.02 || (w < 760 && h > 480) };
}
export const letak = (t: Tempat, u: Ukuran): Titik => (u.tegak ? TEGAK : LEBAR)[t];
export function kaki(t: Tempat, u: Ukuran) {
  const [x, y, z] = letak(t, u);
  return { x: x - (t === 'rumah' ? 0 : 0.25), y, z: z + 0.55 };
}
/** Piksel per satuan dunia */
export const skala = (d: number, u: Ukuran): number => u.h / (K * d);

export function bidik(mode: Mode, t: Tempat, u: Ukuran): Kamera {
  const r = u.w / u.h;
  if (mode === 'peta') {
    return u.tegak
      ? { x: 0, y: 0.3, z: 0, d: Math.max(25.5 / K, 14.6 / r / K), naik: 6, fx: 0.5, fy: 0.53 }
      : { x: 0, y: -0.2, z: 0, d: Math.max(18.4 / K, 27 / r / K), naik: 5, fx: 0.5, fy: 0.54 };
  }
  const p = kaki(t, u), y = p.y + 1.25, pendek = u.h < 620;
  // di layar yang hampir persegi (tablet) kamera mundur, supaya pulau tidak menutupi tulisan dan kartu
  if (mode === 'awal') {
    return u.tegak ? { ...p, y, d: pendek ? 17.5 : 14, naik: 1.6, fx: 0.5, fy: pendek ? 0.23 : 0.27 } : { ...p, y, d: 7.6 * Math.max(1, 1.75 / r), naik: 1.2, fx: 0.73, fy: 0.55 };
  }
  return u.tegak
    ? { ...p, y, d: pendek ? 18.5 : 20 * Math.max(0.75, u.h / 800), naik: 2.4, fx: 0.5, fy: pendek ? 0.2 : 0.225 }
    : { ...p, y, d: 9.2 * Math.max(1, 1.6 / r), naik: 1.6, fx: Math.max(0.17, Math.min(0.24, 300 / u.w)), fy: 0.58 };
}
