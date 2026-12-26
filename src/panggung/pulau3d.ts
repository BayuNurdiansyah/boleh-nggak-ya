// Enam pulau melayang beserta hiasannya.
import { BoxGeometry, CanvasTexture, ConeGeometry, CylinderGeometry, Group, Mesh, MeshLambertMaterial, Object3D, SRGBColorSpace, TorusGeometry } from 'three';
import type { Tempat } from './kamera';
import { atap, bagianBergerak, batu, bentuk, bola, goyang, kelompok, kerucut, kotak, tabung } from './adonan';

export interface Pulau3D { akar: Group; /** dipanggil tiap bingkai, t dalam detik */ gerak: (t: number) => void }

function pohon(i: Object3D, x: number, z: number, s = 1): void {
  const g = kelompok(i, x, 0, z); g.scale.setScalar(s);
  tabung(0.11, 0.8, 0x8a5230, 0, 0.4, 0, g);
  batu(0.62, 0x43ad42, 0, 1.15, 0, g); batu(0.45, 0x62c650, 0.28, 1.5, 0.1, g); batu(0.42, 0x62c650, -0.3, 1.4, -0.05, g);
}
function rumah(i: Object3D, x: number, z: number, warna: number, putar: number): void {
  const g = kelompok(i, x, 0, z, putar);
  kotak(1, 0.9, 0.9, 0xfff0d2, 0, 0.45, 0, g); atap(0.95, 0.7, warna, 0, 1.22, 0, g);
  kotak(0.24, 0.46, 0.04, 0x8a5230, 0, 0.23, 0.46, g); kotak(0.18, 0.18, 0.04, 0x4cc3f0, 0.32, 0.52, 0.46, g);
}
function kotakTanya(i: Object3D, x: number, y: number, z: number, s: number): Object3D {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const k = c.getContext('2d')!; k.fillStyle = '#ffd23f'; k.fillRect(0, 0, 64, 64); k.fillStyle = '#17304f'; k.font = '900 52px "Baloo 2",sans-serif'; k.textAlign = 'center'; k.fillText('?', 32, 51);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  const m = new Mesh(new BoxGeometry(s, s, s), new MeshLambertMaterial({ map: t })); m.position.set(x, y, z); i.add(m); return m;
}

type Hias = (p: Object3D) => ((t: number) => void) | void;
const HIAS: Record<Tempat, Hias> = {
  rumah: (p) => { rumah(p, 1.45, -0.9, 0xe4573d, -0.35); pohon(p, -1.6, -0.8, 0.95); pohon(p, 0.3, -1.9, 0.7); },
  teman: (p) => {
    rumah(p, 1.5, -0.7, 0x3f8fe6, -0.4); rumah(p, -1.5, -1, 0xffb52e, 0.4); pohon(p, 0.1, -1.8, 0.8);
    for (const x of [-2.2, 2.2]) tabung(0.05, 2, 0x8a5230, x, 1, -0.6, p);
    for (let k = 0; k < 7; k++) { const u = (k / 6) * 2 - 1; kerucut(0.17, 0.32, [0xe4573d, 0xffd23f, 0x3f8fe6, 0x4dbb4a][k % 4], u * 2.05, 1.62 + u * u * 0.32, -0.6, p).rotation.x = Math.PI; }
  },
  rahasia: (p) => {
    const g = kelompok(p, 1.35, 0, -1, -0.35);
    kotak(1.5, 1.15, 0.6, 0xff9d24, 0, 0.6, 0, g); bentuk(new TorusGeometry(0.48, 0.12, 8, 18, Math.PI), 0xc9d3de, 0, 1.2, 0, g);
    tabung(0.15, 0.06, 0x17304f, 0, 0.7, 0.3, g).rotation.x = Math.PI / 2; kotak(0.12, 0.34, 0.06, 0x17304f, 0, 0.5, 0.3, g);
    pohon(p, -1.65, -0.8, 0.85); batu(0.36, 0xa9b4c2, -0.9, 0.22, -1.7, p); batu(0.36, 0xa9b4c2, -0.4, 0.22, -1.9, p);
  },
  belanja: (p) => {
    const g = kelompok(p, 1.35, 0, -1, -0.35);
    kotak(1.7, 0.7, 0.8, 0xc98a4b, 0, 0.35, 0, g); for (const x of [-0.8, 0.8]) tabung(0.05, 1.7, 0xfff0d2, x, 0.85, 0.35, g);
    for (let k = 0; k < 6; k++) kotak(0.32, 0.08, 1.15, k % 2 ? 0xffffff : 0xe4573d, -0.8 + k * 0.32, 1.72, 0.1, g).rotation.x = 0.28;
    const koin = ([[-1.5, 1.5, -0.7, 0.42], [-0.95, 2.15, -1.2, 0.3], [2.35, 2.3, -0.9, 0.3]] as const).map(([x, y, z, r]) => {
      const c = bagianBergerak(p, x, y, z); tabung(r, 0.1, 0xffc928, 0, 0, 0, c).rotation.x = Math.PI / 2; tabung(r * 0.62, 0.14, 0xf2a900, 0, 0, 0, c).rotation.x = Math.PI / 2; return c;
    });
    return (t) => koin.forEach((c, i) => { c.rotation.y = t * 1.5 + i; });
  },
  sehat: (p) => {
    const g = kelompok(p, 1.4, 0, -1, -0.35);
    tabung(0.09, 1.1, 0x8a5230, 0, 0.5, 0, g); tabung(0.8, 0.2, 0xe4573d, 0, 1.6, 0, g).rotation.x = Math.PI / 2; tabung(0.64, 0.24, 0xffffff, 0, 1.6, 0.01, g).rotation.x = Math.PI / 2;
    kotak(0.34, 0.07, 0.04, 0x17304f, 0.15, 1.6, 0.17, g); for (const x of [-0.5, 0.5]) bola(0.2, 0xffd23f, x, 2.36, 0, g);
    const j = bagianBergerak(g, 0, 1.6, 0.16); kotak(0.07, 0.48, 0.04, 0x17304f, 0, 0.22, 0, j);
    pohon(p, -1.6, -0.9, 1); pohon(p, -0.5, -1.9, 0.7);
    return (t) => { j.rotation.z = -t * 0.9; };
  },
  jebakan: (p) => {
    const g = kelompok(p, 1.2, 0, -1.15, -0.25);
    kotak(1.5, 1.2, 0.8, 0x9a8be0, 0, 0.6, 0, g); for (const x of [-0.85, 0.85]) { tabung(0.36, 2, 0x8576d6, x, 1, 0, g); kerucut(0.5, 0.8, 0xe8436a, x, 2.4, 0, g); }
    kotak(0.42, 0.7, 0.06, 0x3a2a6b, 0, 0.35, 0.4, g); for (let k = 0; k < 4; k++) kotak(0.2, 0.2, 0.8, 0x9a8be0, -0.45 + k * 0.3, 1.3, 0, g);
    const q = [kotakTanya(p, -1.5, 1.35, -0.9, 0.62), kotakTanya(p, -0.75, 2.5, -1.5, 0.46)];
    return (t) => q.forEach((o, i) => { o.rotation.y = t * 1.2 + i; });
  }
};
const RUMPUT: Record<Tempat, number> = { rumah: 0x5cc24a, teman: 0x66c94c, rahasia: 0x45b893, belanja: 0xe6bf55, sehat: 0x74cc58, jebakan: 0xa988e0 };

export function buatPulau(jenis: Tempat): Pulau3D {
  const g = new Group();
  bentuk(goyang(new CylinderGeometry(2.75, 2.5, 0.6, 22, 1), 0.22), RUMPUT[jenis], 0, -0.32, 0, g, true);
  bentuk(goyang(new ConeGeometry(2.5, 3.3, 12, 5), 0.5), 0xb5734a, 0, -2.2, 0, g, true).rotation.x = Math.PI;
  for (const [x, y, z, s] of [[-1.9, -3, 0.4, 0.32], [1.6, -3.7, -0.3, 0.24]]) batu(s, 0x9c5f3b, x, y, z, g);
  for (let k = 0; k < 9; k++) {
    const a = k * 2.4 + jenis.length, r = 1.5 + (k % 3) * 0.38, z = Math.sin(a) * r;
    if (z > -1.1) bola(0.075, [0xffffff, 0xff8fb0, 0xffe15a][k % 3], Math.cos(a) * r, 0.1, z, g);
  }
  const gerak = HIAS[jenis](g);
  return { akar: g, gerak: gerak ?? (() => {}) };
}
