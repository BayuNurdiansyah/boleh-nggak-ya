/** Pegas teredam: nilai mengejar sasaran dengan sedikit ayunan, supaya gerakan terasa lentur */
export class Pegas {
  v = 0;
  constructor(public x = 0, private kaku = 120, private redam = 12) {}
  maju(sasaran: number, dt: number): number {
    // dua langkah kecil supaya tetap stabil di perangkat lambat
    for (let i = 0, h = dt / 2; i < 2; i++) { this.v += ((sasaran - this.x) * this.kaku - this.v * this.redam) * h; this.x += this.v * h; }
    return this.x;
  }
}
export const jepit = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));
