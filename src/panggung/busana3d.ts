// Topi, baju, dan kacamata Momo. Semua barang dibuat sekali, lalu ditampilkan sesuai pilihan.
import { BufferAttribute, BufferGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Group, Mesh, MeshLambertMaterial, SphereGeometry, TorusGeometry } from 'three';
import type { IdBarang } from '../data/lemari';
import { bagianBergerak, bentuk, bola, hash, kerucut, kotak, tabung } from './adonan';
import { jepit } from './pegas';

const halus = (a: number, b: number, x: number) => { const t = jepit((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** Kain yang mengikuti bentuk badan Momo. Bagian depan lebih rendah supaya wajahnya tidak tertutup. */
function kain(besar: number, bawah: number): BufferGeometry {
  const A = 56, B = 14, p: number[] = [], idx: number[] = [];
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const a = (i / A) * Math.PI * 2 - Math.PI, atas = -0.24 + 0.42 * halus(0.95, 1.55, Math.abs(a)), y = atas + (bawah - atas) * (j / B), r = Math.sqrt(1 - y * y), k = (1 - y * 0.13) * besar;
    p.push(Math.sin(a) * r * k, y * 1.2 * (y < 0 ? besar : 1), Math.cos(a) * r * k * 0.92);
    if (i < A && j < B) { const q = i * (B + 1) + j; idx.push(q, q + 1, q + B + 1, q + 1, q + B + 2, q + B + 1); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function kainJubah(): BufferGeometry {
  const A = 18, B = 12, p: number[] = [], idx: number[] = [];
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const v = j / B, a = Math.PI + (i / A - 0.5) * (2.5 + v * 0.5), r = 1.05 + v * v * 0.62 + Math.sin(i * 1.4) * 0.05 * v;
    p.push(Math.sin(a) * r, -v * 1.62, Math.cos(a) * r * 0.95);
    if (i < A && j < B) { const q = i * (B + 1) + j; idx.push(q, q + 1, q + B + 1, q + 1, q + B + 2, q + B + 1); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/** Warna per segitiga, untuk garis dan motif */
const corak = (m: Mesh, f: (x: number, y: number, z: number) => number) => { m.userData.warnaDi = f; return m; };
const LURIK = [0x5a3a22, 0x2b1b12, 0x5a3a22, 0xe0c48a];

export class Busana {
  private barang: Record<IdBarang, Group[]>;
  readonly jubah: Group;

  constructor(t: Group, lengan: Group[], private tanduk: Group, private perut: Group) {
    const k = (x = 0, y = 0, z = 0) => bagianBergerak(t, x, y, z);
    const baju = (warna: number, f: (x: number, y: number, z: number) => number, lenganBaju: (y: number, a: number) => number): Group[] => {
      const g = k(0, 1.45); corak(bentuk(kain(1.12, -0.9), warna, 0, 0, 0, g), f);
      return [g, ...lengan.map((l) => { const s = bagianBergerak(l); corak(bentuk(new CylinderGeometry(0.235, 0.27, 0.42, 14, 5), warna, 0, -0.2, 0, s), (x, y, z) => lenganBaju(y, Math.atan2(x, z))); bola(0.235, warna, 0, 0, 0, s); return s; })];
    };
    const garis = (y: number) => (Math.floor(y / 0.17 + 100) % 2 ? 0xffffff : 0xe23b3b), lurik = (a: number, n: number) => LURIK[Math.floor(((a + Math.PI) / (Math.PI * 2)) * n) % 4];
    const kaus = baju(0xe23b3b, (_x, y) => garis(y), (y) => (y < -0.08 && y > -0.17 ? 0xffffff : 0xe23b3b));
    const surjan = baju(0x5a3a22, (x, _y, z) => lurik(Math.atan2(x, z / 0.92), 56), (_y, a) => lurik(a, 14));
    for (let i = 0; i < 3; i++) bola(0.05, 0xffd77a, 0, -0.42 - i * 0.24, 1.0 - i * i * 0.05, surjan[0]);

    const jubah = (this.jubah = k(0, 1.98, -0.02)); bentuk(kainJubah(), 0xd3312f, 0, 0, 0, jubah);
    const kancing = k(); for (const s of [-1, 1]) bola(0.13, 0xffc928, s * 0.86, 1.86, 0.42, kancing);

    const caping = k(0, 2.72); corak(bentuk(new ConeGeometry(1.08, 0.62, 28, 7, true), 0xdcb46a, 0, 0.08, 0, caping), (x, y, z) => (hash(Math.round(x * 6), Math.round(y * 14), Math.round(z * 6)) > 0.55 ? 0xc99a4c : 0xe3bf7a)); bola(0.07, 0x8a5a2a, 0, 0.39, 0, caping);
    const blangkon = k(0, 2.36); const kubah = bentuk(new SphereGeometry(0.66, 32, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), 0x4a2a18, 0, 0, 0, blangkon); kubah.scale.y = 0.72;
    corak(kubah, (x, y, z) => { const a = Math.floor(((Math.atan2(x, z) + Math.PI) / (Math.PI * 2)) * 32), b = Math.floor((Math.acos(jepit(y / 0.66, -1, 1)) / (Math.PI * 0.52)) * 10); return (a + b) % 2 === 0 && b < 8 ? 0xc99238 : 0x4a2a18; });
    bentuk(new TorusGeometry(0.64, 0.055, 8, 30), 0x2b170d, 0, 0.02, 0, blangkon).rotation.x = Math.PI / 2; bola(0.17, 0x4a2a18, 0, 0.12, -0.68, blangkon); kotak(0.07, 0.34, 0.1, 0xd9a441, 0, 0.2, 0.6, blangkon).rotation.x = -0.45;
    const wisuda = k(0, 2.5); tabung(0.56, 0.34, 0x1d2747, 0, 0.05, 0, wisuda); const papan = kotak(1.5, 0.07, 1.5, 0x26335c, 0, 0.26, 0, wisuda); papan.rotation.y = Math.PI / 4; bola(0.07, 0xffc928, 0, 0.32, 0, wisuda);
    kotak(0.74, 0.03, 0.03, 0xffc928, 0.36, 0.31, 0.1, wisuda).rotation.y = -0.27; kotak(0.035, 0.34, 0.035, 0xffc928, 0.72, 0.14, 0.2, wisuda); kerucut(0.08, 0.2, 0xffc928, 0.72, -0.06, 0.2, wisuda);
    const mahkota = k(0, 2.68); bentuk(new CylinderGeometry(0.36, 0.32, 0.22, 18, 1, true), 0xffc928, 0, 0.1, 0, mahkota);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; kerucut(0.1, 0.26, 0xffc928, Math.cos(a) * 0.34, 0.32, Math.sin(a) * 0.34, mahkota); bola(0.045, 0xe8436a, Math.cos(a) * 0.37, 0.1, Math.sin(a) * 0.37, mahkota); }

    const bulat = k(0, 1.86, 1.08), hitam = k(0, 1.88, 1.1);
    for (const s of [-1, 1]) {
      bentuk(new TorusGeometry(0.32, 0.04, 8, 28), 0x2a1a5e, s * 0.36, 0, 0, bulat); kotak(0.3, 0.05, 0.05, 0x2a1a5e, s * 0.8, 0.04, -0.12, bulat).rotation.y = s * 0.85;
      bola(1, 0x141b2e, s * 0.36, 0, 0, hitam, true).scale.set(0.34, 0.29, 0.07); kotak(0.3, 0.07, 0.05, 0x141b2e, s * 0.82, 0.08, -0.14, hitam).rotation.y = s * 0.85; const kilap = kotak(0.05, 0.2, 0.02, 0x8fa3c9, s * 0.36 - 0.12, 0.05, 0.07, hitam); kilap.rotation.z = -0.5;
    }
    kotak(0.12, 0.05, 0.05, 0x2a1a5e, 0, 0.05, 0, bulat); kotak(0.16, 0.08, 0.05, 0x141b2e, 0, 0.1, 0, hitam);
    this.barang = { kaus, lurik: surjan, jubah: [jubah, kancing], caping: [caping], blangkon: [blangkon], wisuda: [wisuda], mahkota: [mahkota], bulat: [bulat], hitam: [hitam] };
  }

  /** Dipanggil setelah semua bentuk dipanggang. Kain tipis perlu terlihat dari dua sisi. */
  siapkan(bahan: MeshLambertMaterial): void {
    const dua = bahan.clone(); dua.side = DoubleSide;
    for (const g of Object.values(this.barang).flat()) g.traverse((o) => { if (o instanceof Mesh) o.material = dua; });
    this.pakai([]);
  }
  pakai(d: readonly IdBarang[]): void {
    for (const [id, g] of Object.entries(this.barang) as [IdBarang, Group[]][]) g.forEach((x) => { x.visible = d.includes(id); });
    this.tanduk.visible = !d.includes('wisuda') && !d.includes('caping');
    this.perut.visible = !d.includes('kaus') && !d.includes('lurik');
  }
}
