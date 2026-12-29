// Topi, baju, dan kacamata Momo. Semua barang dibuat sekali, lalu ditampilkan sesuai pilihan.
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, ConeGeometry, CylinderGeometry, DoubleSide, Group, Material, Mesh, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from 'three';
import type { IdBarang } from '../data/lemari';
import { bagianBergerak, bentuk, bola, kerucut, kotak, tabung, zat } from './adonan';
import { ZAT } from './bahan';
import { bentukBadan, PINGGANG } from './momo3d';

function jala(A: number, B: number, titik: (i: number, j: number) => [number, number, number]): BufferGeometry {
  const p: number[] = [], idx: number[] = [];
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    p.push(...titik(i / A, j / B)); if (i < A && j < B) { const q = i * (B + 1) + j; idx.push(q, q + 1, q + B + 1, q + 1, q + B + 2, q + B + 1); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/** Kain mengikuti bentuk badan, dengan kerutan halus */
const kain = (besar: number) => jala(72, 20, (u, v) => {
  const a = u * Math.PI * 2 - Math.PI, y = 0.72 - v * 1.5, r = Math.sqrt(Math.max(0, 1 - y * y)), q = bentukBadan(new Vector3(Math.sin(a) * r, y, Math.cos(a) * r), besar + Math.sin(a * 9 + y * 6) * 0.006 + Math.sin(a * 5 - y * 14) * 0.006 + (v > 0.97 ? 0.012 : 0)); return [q.x, q.y, q.z];
});
const kainJubah = () => jala(40, 18, (u, v) => { const a = Math.PI + (u - 0.5) * (2.7 + v * 0.35), r = 0.66 + v ** 0.8 * 0.62 + Math.sin(u * 26) * 0.055 * v; return [Math.sin(a) * r, -v * 1.42, Math.cos(a) * r * 0.95]; });

export class Busana {
  private barang: Record<IdBarang, Group[]>;
  readonly jubah: Group;

  constructor(t: Group, kepala: Group, lengan: Group[]) {
    const k = (x = 0, y = 0, z = 0) => bagianBergerak(t, x, y, z), h = (x = 0, y = 0, z = 0) => bagianBergerak(kepala, x, y, z);
    const baju = (warna: number, zBadan: number, zLengan: number): Group[] => {
      const g = k(0, PINGGANG); zat(bentuk(kain(0.05), warna, 0, 0, 0, g), zBadan);
      return [g, ...lengan.map((l) => { const s = bagianBergerak(l); zat(bentuk(new CylinderGeometry(0.235, 0.262, 0.44, 24, 6, true), warna, 0, -0.14, 0, s), zLengan); zat(bentuk(new SphereGeometry(0.235, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), warna, 0, 0.075, 0, s), zLengan); return s; })];
    };
    const kaus = baju(0xc52a2a, ZAT.kaus, ZAT.kaus), kemeja = baju(0x2f6fd6, ZAT.kotak, ZAT.kotakLengan);
    for (let i = 0; i < 4; i++) { const y = 0.32 - i * 0.24, q = bentukBadan(new Vector3(0, y, Math.sqrt(1 - y * y)), 0.06); zat(bola(1, 0xffffff, 0, q.y, q.z, kemeja[0]), ZAT.kilap).scale.set(0.042, 0.042, 0.022); }

    const jubah = (this.jubah = k(0, 1.5, 0)); zat(bentuk(kainJubah(), 0xc22420, 0, 0, 0, jubah), ZAT.kain);
    // tali jubah melingkari leher, diikat di bawah dagu
    const tali = k(0, 1.36, 0), lingkar = new CatmullRomCurve3([-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((a) => new Vector3(Math.sin(a) * 0.71, 0.1 - Math.cos(a) * 0.13, Math.cos(a) * 0.72)));
    zat(bentuk(new TubeGeometry(lingkar, 30, 0.035, 8), 0xc22420, 0, 0, 0, tali), ZAT.kain); zat(bola(1, 0xf0b92e, 0, -0.03, 0.75, tali), ZAT.logam).scale.set(0.1, 0.1, 0.045);

    const caping = h(0, 0.62, -0.04); zat(bentuk(new ConeGeometry(1.2, 0.66, 48, 8, true), 0xd9b066, 0, 0.2, 0, caping), ZAT.anyaman); zat(bentuk(new TorusGeometry(1.19, 0.022, 6, 48), 0x9a6c34, 0, -0.125, 0, caping), ZAT.kayu).rotation.x = Math.PI / 2; zat(bola(0.05, 0x8a5a2a, 0, 0.53, 0, caping), ZAT.kayu);
    // topi koboi: pinggiran melengkung naik di samping, puncaknya berlekuk
    const koboi = h(0, 0.765, -0.02); koboi.rotation.x = 0.1;
    zat(bentuk(jala(48, 8, (u, v) => { const a = u * Math.PI * 2, r = 0.42 + v * 0.5, x = Math.sin(a) * r, z = Math.cos(a) * r; return [x * 1.12, 0.24 * v ** 3 * Math.abs(Math.sin(a)) ** 3 - 0.2 * v * Math.abs(Math.cos(a)) ** 1.5, z]; }), 0xa9682f, 0, 0, 0, koboi), ZAT.beludru);
    zat(bentuk(jala(48, 14, (u, v) => { const a = u * Math.PI * 2, w = Math.min(1, v / 0.65), t = Math.max(0, (v - 0.65) / 0.35), r = (0.47 - 0.07 * w) * Math.cos(t * Math.PI / 2), x = Math.sin(a) * r, z = Math.cos(a) * r; return [x * 1.02, 0.46 * w + 0.1 * Math.sin(t * Math.PI / 2) - 0.17 * t * Math.exp(-((x / 0.13) ** 2)), z]; }), 0xa9682f, 0, 0, 0, koboi), ZAT.beludru);
    const bibir = new CatmullRomCurve3(Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * Math.PI * 2; return new Vector3(Math.sin(a) * 1.03, 0.24 * Math.abs(Math.sin(a)) ** 3 - 0.2 * Math.abs(Math.cos(a)) ** 1.5, Math.cos(a) * 0.92); }), true);
    zat(bentuk(new TubeGeometry(bibir, 64, 0.026, 6, true), 0x8a5222, 0, 0, 0, koboi), ZAT.beludru);
    zat(bentuk(new CylinderGeometry(0.462, 0.482, 0.1, 40, 1, true), 0xc22420, 0, 0.07, 0, koboi), ZAT.kain);
    const wisuda = h(0, 0.58, -0.05); zat(tabung(0.42, 0.3, 0x18203c, 0, 0.09, 0, wisuda), ZAT.kain); const papan = zat(kotak(1.18, 0.05, 1.18, 0x1c2648, 0, 0.27, 0, wisuda), ZAT.kain); papan.rotation.y = Math.PI / 4; zat(bola(0.05, 0xf0b92e, 0, 0.31, 0, wisuda), ZAT.kilap);
    zat(kotak(0.62, 0.022, 0.022, 0xf0b92e, 0.3, 0.305, 0.08, wisuda), ZAT.kain).rotation.y = -0.27; zat(kotak(0.026, 0.26, 0.026, 0xf0b92e, 0.6, 0.18, 0.165, wisuda), ZAT.kain); zat(kerucut(0.06, 0.18, 0xf0b92e, 0.6, 0.02, 0.165, wisuda), ZAT.kain);
    const mahkota = h(0, 0.68, -0.05); zat(bentuk(new CylinderGeometry(0.36, 0.33, 0.2, 36, 1, true), 0xf5bd2c, 0, 0.07, 0, mahkota), ZAT.logam);
    for (const y of [-0.03, 0.17]) zat(bentuk(new TorusGeometry(y < 0 ? 0.33 : 0.36, 0.022, 8, 36), 0xf5bd2c, 0, y, 0, mahkota), ZAT.logam).rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + Math.PI / 2; zat(kerucut(0.1, 0.25, 0xf5bd2c, Math.cos(a) * 0.35, 0.29, Math.sin(a) * 0.35, mahkota), ZAT.logam); zat(bola(0.035, 0xf5bd2c, Math.cos(a) * 0.35, 0.43, Math.sin(a) * 0.35, mahkota), ZAT.logam); zat(bola(0.045, [0xd0203f, 0x2f6fd6][i % 2], Math.cos(a) * 0.36, 0.075, Math.sin(a) * 0.36, mahkota), ZAT.kilap); }

    const bulat = h(0, 0.07, 0.86), hitam = h(0, 0.08, 0.86);
    for (const s of [-1, 1]) {
      zat(bentuk(new TorusGeometry(0.29, 0.026, 10, 40), 0x3a2418, s * 0.365, 0, 0, bulat), ZAT.kilap).rotation.y = s * 0.12; zat(kotak(0.24, 0.035, 0.035, 0x3a2418, s * 0.7, 0.05, -0.1, bulat), ZAT.kilap).rotation.y = s * 1.2;
      zat(bola(1, 0x10151f, s * 0.36, 0, 0.0, hitam, true), ZAT.kaca).scale.set(0.315, 0.26, 0.05); zat(bentuk(new TorusGeometry(0.3, 0.026, 10, 40), 0x0c0f16, s * 0.36, 0, 0, hitam), ZAT.kilap).scale.set(1.03, 0.86, 1); zat(kotak(0.24, 0.05, 0.035, 0x0c0f16, s * 0.71, 0.08, -0.1, hitam), ZAT.kilap).rotation.y = s * 1.2;
    }
    zat(kotak(0.16, 0.035, 0.035, 0x3a2418, 0, 0.05, 0.02, bulat), ZAT.kilap); zat(kotak(0.16, 0.05, 0.035, 0x0c0f16, 0, 0.09, 0.02, hitam), ZAT.kilap);
    this.barang = { kaus, kotak: kemeja, jubah: [jubah, tali], caping: [caping], koboi: [koboi], wisuda: [wisuda], mahkota: [mahkota], bulat: [bulat], hitam: [hitam] };
  }

  /** Dipanggil setelah semua bentuk dipanggang. Kain tipis perlu terlihat dari dua sisi. */
  siapkan(bahan: Material): void {
    const dua = bahan.clone(); dua.onBeforeCompile = bahan.onBeforeCompile; dua.customProgramCacheKey = bahan.customProgramCacheKey; dua.side = DoubleSide;
    for (const g of Object.values(this.barang).flat()) g.traverse((o) => { if (o instanceof Mesh) o.material = dua; });
    this.pakai([]);
  }
  pakai(d: readonly IdBarang[]): void { for (const [id, g] of Object.entries(this.barang) as [IdBarang, Group[]][]) g.forEach((x) => { x.visible = d.includes(id); }); }
}
