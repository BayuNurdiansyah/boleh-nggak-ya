// Enam pulau melayang beserta hiasannya.
import { BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, Quaternion, Shape, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3 } from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Tempat } from './kamera';
import { bagianBergerak, bentuk, bola, hash, kelompok, kotak, panggang, tabung, zat } from './adonan';
import { ZAT } from './bahan';

export interface Pulau3D { akar: Group; /** dipanggil tiap bingkai, t dalam detik */ gerak: (t: number) => void }

/** Derau halus tiga dimensi, 0 sampai 1 */
function derau(x: number, y: number, z: number): number {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), h = (v: number) => v * v * (3 - 2 * v), a = h(x - i), b = h(y - j), c = h(z - k), L = (p: number, q: number, t: number) => p + (q - p) * t;
  return L(L(L(hash(i, j, k), hash(i + 1, j, k), a), L(hash(i, j + 1, k), hash(i + 1, j + 1, k), a), b), L(L(hash(i, j, k + 1), hash(i + 1, j, k + 1), a), L(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), a), b), c);
}
const gunung = (x: number, y: number, z: number) => derau(x, y, z) * 0.55 + (1 - Math.abs(derau(x * 2.1, y * 2.1, z * 2.1) * 2 - 1)) * 0.3 + derau(x * 4.7, y * 4.7, z * 4.7) * 0.15;
function kisi(A: number, B: number, titik: (a: number, v: number) => [number, number, number]): BufferGeometry {
  const p: number[] = [], idx: number[] = [];
  for (let j = 0; j <= B; j++) for (let i = 0; i < A; i++) { p.push(...titik((i / A) * Math.PI * 2, j / B)); if (j < B) { const n = (i + 1) % A, q = j * A; idx.push(q + i, q + n, q + A + i, q + n, q + A + n, q + A + i); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const tepi = (a: number, b: number) => 2.62 + (derau(Math.cos(a) * 2 + b, Math.sin(a) * 2, b) - 0.5) * 0.5 + (derau(Math.cos(a) * 6, Math.sin(a) * 6 + b, 2) - 0.5) * 0.16;

const batuan = (() => { const g0 = new IcosahedronGeometry(1, 3); g0.deleteAttribute('uv'); g0.deleteAttribute('normal'); const g = mergeVertices(g0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.72 + gunung(x * 1.3 + 5, y * 1.3, z * 1.3) * 0.5; p.setXYZ(i, x * k, y * k * 0.85, z * k); } g.computeVertexNormals(); return g; })();
const batu = (r: number, c: number, x: number, y: number, z: number, i: Object3D, putar = 0) => { const m = zat(bentuk(batuan, c, x, y, z, i), ZAT.batu); m.scale.setScalar(r); m.rotation.y = putar; return m; };

/** Kumpulan daun di permukaan beberapa gumpalan. Arah cahayanya mengikuti gumpalan supaya terlihat rimbun. */
function daun(gumpal: [number, number, number, number][], tiap: number, warna: number[]): BufferGeometry {
  const P: number[] = [], N: number[] = [], C: number[] = [], I: number[] = [], q = new Quaternion(), v = new Vector3(), d = new Vector3(), atas = new Vector3(0, 1, 0), pilihan = warna.map((c) => new Color(c)), helai = [0, 0, 0, 0.42, 0.5, 0.1, 0, 1.15, 0, -0.42, 0.5, 0.1];
  gumpal.forEach(([gx, gy, gz, r], g) => {
    const banyak = Math.round(tiap * r * r * 7);
    for (let i = 0; i < banyak; i++) {
      const y = 1 - (2 * (i + 0.5)) / banyak, a = i * 2.39996, s = Math.sqrt(1 - y * y), nx = Math.cos(a) * s, nz = Math.sin(a) * s, b = r * (0.8 + hash(i, g, 1) * 0.32), l = BESAR_DAUN * (0.095 + hash(i, g, 2) * 0.065);
      q.setFromUnitVectors(atas, d.set(hash(i, g, 3) - 0.5, hash(i, g, 4) - 0.8, hash(i, g, 5) - 0.5).normalize());
      const w = pilihan[Math.floor(hash(i, g, 6) * warna.length)], t = (0.5 + 0.55 * Math.max(0, y * 0.6 + 0.5)) * (0.75 + (b / r - 0.8) * 1.1), k = P.length / 3;
      for (let j = 0; j < 12; j += 3) { v.set(helai[j] * l, helai[j + 1] * l, helai[j + 2] * l).applyQuaternion(q); P.push(v.x + gx + nx * b, v.y + gy + y * b * 0.86, v.z + gz + nz * b); N.push(nx, y + 0.25, nz); C.push(w.r * t, w.g * t, w.b * t); }
      I.push(k, k + 1, k + 2, k, k + 2, k + 3, k + 2, k + 1, k, k + 3, k + 2, k);
    }
  });
  const g = new BufferGeometry(); g.setIndex(I); for (const [k, a] of [['position', P], ['normal', N], ['color', C]] as const) g.setAttribute(k, new BufferAttribute(new Float32Array(a), 3)); return g;
}
let lebat = 1, BESAR_DAUN = 1, pohonJadi: BufferGeometry | null = null;
function pohon(i: Object3D, x: number, z: number, s = 1): void {
  // satu pohon disusun sekali, lalu dipakai ulang dengan arah dan ukuran berbeda
  const m = bentuk((pohonJadi ??= susunPohon()), 0xffffff, x, 0, z, i); m.rotation.y = x * 3; m.scale.setScalar(s);
}
function susunPohon(): BufferGeometry {
  const g = new Group();
  const batang = (t: [number, number, number][], r: number) => zat(bentuk(new TubeGeometry(new CatmullRomCurve3(t.map((p) => new Vector3(...p))), 8, r, 8), 0x7a5236, 0, 0, 0, g), ZAT.kayu);
  batang([[0, -0.1, 0], [0.03, 0.4, 0.02], [-0.02, 0.85, 0], [0.04, 1.25, 0]], 0.095); batang([[0, 0.65, 0], [0.18, 0.95, 0.05], [0.34, 1.3, 0.08]], 0.045); batang([[0, 0.72, 0], [-0.18, 1, -0.02], [-0.34, 1.25, -0.05]], 0.042);
  for (let k = 0; k < 5; k++) { const a = k * 1.257; zat(bola(1, 0x6d4830, Math.cos(a) * 0.12, 0.0, Math.sin(a) * 0.12, g), ZAT.kayu).scale.set(0.09, 0.07, 0.09); }
  const gumpal: [number, number, number, number][] = [[0, 1.42, 0, 0.5], [0.36, 1.38, 0.1, 0.36], [-0.38, 1.32, -0.02, 0.36], [0.08, 1.8, -0.02, 0.38], [-0.1, 1.3, 0.32, 0.33], [0.1, 1.35, -0.34, 0.33]];
  gumpal.forEach(([a, b, c, r]) => zat(bola(r * 0.78, 0x2f6a22, a, b, c, g), ZAT.daun)); zat(bentuk(daun(gumpal, 200 * lebat, [0x4c9a2e, 0x5fae38, 0x7cc34a, 0x3c8427]), 0xffffff, 0, 0, 0, g), ZAT.daun);
  panggang(g, new MeshBasicMaterial(), false); return (g.children.find((c) => c instanceof Mesh) as Mesh).geometry as BufferGeometry;
}
function semak(i: Object3D, x: number, z: number, r: number): void { zat(bola(r * 0.8, 0x1f4a1c, x, r * 0.5, z, i), ZAT.daun); zat(bentuk(daun([[x, r * 0.5, z, r], [x + r * 0.8, r * 0.35, z + 0.05, r * 0.7]], 210 * lebat, [0x3f8a2b, 0x5aa836, 0x74bd46]), 0xffffff, 0, 0, 0, i), ZAT.daun); }

function rumah(i: Object3D, x: number, z: number, warna: number, putar: number): void {
  const g = kelompok(i, x, 0, z, putar), KAYU = 0x8a5c38;
  zat(kotak(1.08, 0.14, 0.98, 0x9a948a, 0, 0.05, 0, g), ZAT.batu); zat(kotak(1, 0.8, 0.9, 0xf3e4c6, 0, 0.5, 0, g), ZAT.plester);
  const s = new Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0, 0.52); s.closePath(); zat(bentuk(new ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: false }), 0xf3e4c6, 0, 0.9, -0.45, g), ZAT.plester);
  for (const k of [-1, 1]) { const a = zat(kotak(0.86, 0.07, 1.16, warna, k * 0.31, 1.16, 0, g), ZAT.genteng); a.rotation.z = -k * 0.806; for (const zz of [-0.585, 0.585]) { const l = zat(kotak(0.88, 0.1, 0.035, 0xf5efe2, k * 0.31, 1.16, zz, g), ZAT.kayu); l.rotation.z = -k * 0.806; } }
  zat(tabung(0.045, 1.18, warna, 0, 1.47, 0, g), ZAT.batu).rotation.x = Math.PI / 2;
  zat(kotak(0.17, 0.5, 0.17, 0xa5533c, 0.28, 1.5, -0.2, g), ZAT.bata); zat(kotak(0.22, 0.05, 0.22, 0x8d8981, 0.28, 1.76, -0.2, g), ZAT.batu);
  zat(kotak(0.3, 0.54, 0.03, 0xf5efe2, -0.18, 0.37, 0.455, g), ZAT.kayu); zat(kotak(0.24, 0.5, 0.04, KAYU, -0.18, 0.36, 0.462, g), ZAT.kayu); zat(bola(0.02, 0xe0b04a, -0.1, 0.36, 0.49, g), ZAT.logam); zat(kotak(0.38, 0.05, 0.16, 0x9a948a, -0.18, 0.1, 0.53, g), ZAT.batu);
  const jendela = (a: number, b: number, c: number, ry = 0) => { const j = kelompok(g, a, b, c, ry); zat(kotak(0.27, 0.29, 0.03, 0xf5efe2, 0, 0, 0, j), ZAT.kayu); zat(kotak(0.21, 0.23, 0.036, 0x5b8fb0, 0, 0, 0.002, j), ZAT.kaca); zat(kotak(0.018, 0.23, 0.045, 0xf5efe2, 0, 0, 0, j), ZAT.kayu); zat(kotak(0.21, 0.018, 0.045, 0xf5efe2, 0, 0, 0, j), ZAT.kayu); zat(kotak(0.31, 0.03, 0.07, 0xf5efe2, 0, -0.16, 0.02, j), ZAT.kayu); };
  jendela(0.24, 0.52, 0.455); jendela(0.505, 0.52, 0, Math.PI / 2); jendela(-0.505, 0.52, 0, -Math.PI / 2);
  semak(g, 0.34, 0.6, 0.13);
}
function kotakTanya(i: Object3D, x: number, y: number, z: number, s: number): Object3D {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const k = c.getContext('2d')!; k.fillStyle = '#f2b52c'; k.fillRect(0, 0, 128, 128); k.strokeStyle = '#a8701a'; k.lineWidth = 12; k.strokeRect(6, 6, 116, 116); k.fillStyle = '#7a4f12'; for (const a of [20, 108]) for (const b of [20, 108]) { k.beginPath(); k.arc(a, b, 5, 0, 7); k.fill(); }
  k.fillStyle = '#5a3608'; k.font = '900 92px "Baloo 2",sans-serif'; k.textAlign = 'center'; k.fillText('?', 64, 96); k.fillStyle = '#fff6da'; k.fillText('?', 61, 93);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  const m = new Mesh(new BoxGeometry(s, s, s), new MeshLambertMaterial({ map: t })); m.position.set(x, y, z); m.castShadow = true; i.add(m); return m;
}

type Hias = (p: Object3D) => ((t: number) => void) | void;
const HIAS: Record<Tempat, Hias> = {
  rumah: (p) => { rumah(p, 1.45, -0.9, 0xb5452e, -0.35); pohon(p, -1.6, -0.8, 1.02); pohon(p, 0.2, -1.95, 0.8); batu(0.26, 0x9b958c, -2.05, 0.06, 0.25, p); batu(0.15, 0x8d877e, -1.75, 0.04, 0.45, p, 2); },
  teman: (p) => {
    rumah(p, 1.5, -0.7, 0x2f6fb0, -0.4); rumah(p, -1.5, -1, 0xd08a26, 0.4); pohon(p, 0.1, -1.9, 0.9);
    for (const x of [-2.2, 2.2]) zat(tabung(0.045, 2.1, 0x8a5c38, x, 1, -0.6, p), ZAT.kayu);
    zat(bentuk(new TubeGeometry(new CatmullRomCurve3([-2.2, -1.1, 0, 1.1, 2.2].map((x) => new Vector3(x, 1.72 + (x * x) / 4.84 * 0.3, -0.6))), 24, 0.012, 5), 0x6d5a48, 0, 0, 0, p), ZAT.kain);
    for (let k = 0; k < 9; k++) { const u = (k / 8) * 2 - 1, s = new Shape(); s.moveTo(-0.14, 0); s.lineTo(0.14, 0); s.lineTo(0, -0.3); s.closePath(); const m = zat(bentuk(new ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }), [0xc9452f, 0xe8b32a, 0x2f6fb0, 0x4c9a3a][k % 4], u * 2, 1.71 + u * u * 0.26, -0.6, p), ZAT.kain); m.rotation.y = Math.sin(k * 2) * 0.3; }
  },
  rahasia: (p) => {
    const g = kelompok(p, 1.35, 0, -1, -0.35), s = new Shape(), w = 0.72, h = 1.16, r = 0.16; s.moveTo(-w + r, 0); s.lineTo(w - r, 0); s.quadraticCurveTo(w, 0, w, r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, r); s.quadraticCurveTo(-w, 0, -w + r, 0);
    zat(bentuk(new ExtrudeGeometry(s, { depth: 0.44, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4 }), 0xd9962a, 0, 0.05, -0.22, g), ZAT.logam);
    zat(bentuk(new TorusGeometry(0.46, 0.1, 14, 32, Math.PI), 0xb9c1c9, 0, 1.42, 0, g), ZAT.logam); for (const x of [-0.46, 0.46]) zat(tabung(0.1, 0.3, 0xb9c1c9, x, 1.3, 0, g), ZAT.logam);
    zat(tabung(0.19, 0.05, 0xb07a1c, 0, 0.68, 0.29, g), ZAT.logam).rotation.x = Math.PI / 2; zat(tabung(0.085, 0.06, 0x10151f, 0, 0.72, 0.3, g), ZAT.polos).rotation.x = Math.PI / 2; zat(kotak(0.075, 0.2, 0.06, 0x10151f, 0, 0.6, 0.3, g), ZAT.polos);
    pohon(p, -1.65, -0.8, 0.95); batu(0.46, 0x8f939a, -0.75, 0.16, -1.75, p); batu(0.34, 0x9ea2a8, -0.2, 0.1, -1.95, p, 1); batu(0.2, 0x868a90, 2.05, 0.05, 0.1, p, 2);
  },
  belanja: (p) => {
    const g = kelompok(p, 1.35, 0, -1, -0.35), KAYU = 0xa8703e;
    for (let k = 0; k < 5; k++) zat(kotak(0.33, 0.62, 0.06, KAYU, -0.68 + k * 0.34, 0.34, 0.38, g), ZAT.kayu); zat(kotak(1.7, 0.6, 0.7, 0x7a4f2b, 0, 0.33, 0, g), ZAT.kayu); zat(kotak(1.9, 0.07, 0.95, 0xb98250, 0, 0.69, 0.05, g), ZAT.kayu);
    for (const x of [-0.84, 0.84]) for (const z of [-0.35, 0.44]) zat(tabung(0.04, 1.75, 0x8a5c38, x, 0.86, z, g), ZAT.kayu);
    for (let k = 0; k < 8; k++) { const w = k % 2 ? 0xf6efe2 : 0xc4392b; zat(kotak(0.24, 0.035, 1.2, w, -0.84 + k * 0.24, 1.78, 0.08, g), ZAT.kain).rotation.x = 0.28; zat(tabung(0.12, 0.034, w, -0.84 + k * 0.24, 1.6, 0.665, g), ZAT.kain).rotation.x = Math.PI / 2; }
    for (let k = 0; k < 9; k++) zat(bola(0.085, [0xc62a22, 0xe88a1e, 0x6fa52e][Math.floor(k / 3)], -0.6 + (k % 3) * 0.13 + Math.floor(k / 3) * 0.44, 0.79, 0.12 + (k % 2) * 0.13, g, true), ZAT.kilap);
    pohon(p, -1.75, -1.15, 0.72);
    const koin = ([[-1.5, 2.15, -0.7, 0.34], [-0.85, 2.6, -1.2, 0.26], [2.35, 2.35, -0.9, 0.26]] as const).map(([x, y, z, r]) => {
      const c = bagianBergerak(p, x, y, z); zat(bentuk(new CylinderGeometry(r, r, 0.07, 40), 0xf0ae22, 0, 0, 0, c), ZAT.logam).rotation.x = Math.PI / 2; for (const s of [-1, 1]) { zat(bentuk(new TorusGeometry(r * 0.88, 0.024, 8, 40), 0xf7c84a, 0, 0, s * 0.036, c), ZAT.logam); zat(bentuk(new CylinderGeometry(r * 0.42, r * 0.42, 0.03, 5), 0xf7c84a, 0, 0, s * 0.036, c), ZAT.logam).rotation.x = Math.PI / 2; } return c;
    });
    return (t) => koin.forEach((c, i) => { c.rotation.y = t * 1.5 + i; });
  },
  sehat: (p) => {
    const g = kelompok(p, 1.4, 0, -1, -0.35);
    for (const x of [-0.42, 0.42]) zat(tabung(0.055, 0.9, 0x8a5c38, x, 0.4, 0, g), ZAT.kayu).rotation.z = -x * 0.5;
    zat(bentuk(new CylinderGeometry(0.76, 0.76, 0.26, 56), 0xb83328, 0, 1.55, 0, g), ZAT.kilap).rotation.x = Math.PI / 2; zat(bentuk(new TorusGeometry(0.74, 0.075, 12, 56), 0xc9a24a, 0, 1.55, 0.13, g), ZAT.logam); zat(bentuk(new CylinderGeometry(0.67, 0.67, 0.02, 56), 0xf7f2e6, 0, 1.55, 0.135, g), ZAT.plester).rotation.x = Math.PI / 2;
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; kotak(k % 3 ? 0.025 : 0.045, k % 3 ? 0.07 : 0.12, 0.012, 0x1c2433, Math.sin(a) * 0.56, 1.55 + Math.cos(a) * 0.56, 0.15, g).rotation.z = -a; }
    kotak(0.055, 0.32, 0.015, 0x1c2433, 0.13, 1.6, 0.165, g).rotation.z = -1.2; zat(bola(0.045, 0xc9a24a, 0, 1.55, 0.18, g), ZAT.logam);
    for (const x of [-0.42, 0.42]) zat(bola(1, 0xd9b25a, x, 2.3, 0, g, true), ZAT.logam).scale.set(0.24, 0.19, 0.24); zat(tabung(0.03, 0.16, 0xb9c1c9, 0, 2.38, 0, g), ZAT.logam); zat(bola(0.07, 0xb9c1c9, 0, 2.48, 0, g), ZAT.logam);
    const j = bagianBergerak(g, 0, 1.55, 0.17); kotak(0.03, 0.5, 0.014, 0x1c2433, 0, 0.22, 0, j);
    pohon(p, -1.6, -0.9, 1.05); pohon(p, -0.5, -1.95, 0.8);
    return (t) => { j.rotation.z = -t * 0.9; };
  },
  jebakan: (p) => {
    const g = kelompok(p, 1.2, 0, -1.15, -0.25), BATU = 0x8b83a8;
    zat(kotak(1.5, 1.25, 0.8, BATU, 0, 0.6, 0, g), ZAT.bata); for (let k = 0; k < 4; k++) zat(kotak(0.2, 0.2, 0.84, BATU, -0.45 + k * 0.3, 1.32, 0, g), ZAT.bata);
    for (const x of [-0.85, 0.85]) { zat(bentuk(new CylinderGeometry(0.36, 0.4, 2.1, 32), 0x7f779c, x, 1, 0, g), ZAT.bataBulat); zat(bentuk(new CylinderGeometry(0.43, 0.36, 0.14, 32), 0x8b83a8, x, 2.08, 0, g), ZAT.batu); zat(bentuk(new ConeGeometry(0.52, 0.9, 32), 0x8e2f4a, x, 2.58, 0, g), ZAT.genteng); zat(tabung(0.015, 0.4, 0x6d5a48, x, 3.18, 0, g), ZAT.kayu); zat(kotak(0.24, 0.13, 0.012, 0xe0a92a, x + 0.13, 3.3, 0, g), ZAT.kain); zat(kotak(0.1, 0.26, 0.05, 0x14101f, x, 1.55, 0.36, g), ZAT.polos); }
    zat(kotak(0.44, 0.6, 0.05, 0x5a3d26, 0, 0.3, 0.4, g), ZAT.kayu); zat(bentuk(new CylinderGeometry(0.22, 0.22, 0.05, 24, 1, false, -Math.PI / 2, Math.PI), 0x5a3d26, 0, 0.6, 0.4, g), ZAT.kayu).rotation.x = Math.PI / 2; for (const y of [0.18, 0.48]) zat(kotak(0.44, 0.04, 0.06, 0x3c3f48, 0, y, 0.405, g), ZAT.logam);
    batu(0.3, 0x7d768f, -1.9, 0.08, -0.9, p); pohon(p, -1.2, -1.75, 0.78);
    const q = [kotakTanya(p, -1.75, 1.5, -0.5, 0.52), kotakTanya(p, -1.0, 2.75, -1.3, 0.4)];
    return (t) => q.forEach((o, i) => { o.rotation.y = t * 1.2 + i; });
  }
};
const RUMPUT: Record<Tempat, [number, number]> = { rumah: [0x4f8f32, 0x9ed05a], teman: [0x4f8f32, 0xa4d45c], rahasia: [0x2f7d5c, 0x7cc79a], belanja: [0xa8863a, 0xe6cd7a], sehat: [0x55983a, 0xaedb62], jebakan: [0x6d5a94, 0xb9a3df] };
/** Tempat yang tidak ditumbuhi rumput: x, z, jari-jari */
const KOSONG: Record<Tempat, [number, number, number][]> = {
  rumah: [[1.45, -0.9, 0.78], [-1.6, -0.8, 0.16]], teman: [[1.5, -0.7, 0.78], [-1.5, -1, 0.78], [0.1, -1.9, 0.14]], rahasia: [[1.35, -1, 0.72], [-0.75, -1.75, 0.35]],
  belanja: [[1.35, -1, 0.95]], sehat: [[1.4, -1, 0.2]], jebakan: [[1.2, -1.15, 1.1]]
};

function rumput(jenis: Tempat, banyak: number, waktu: { value: number }, bayangan: boolean): InstancedMesh {
  const g = new BufferGeometry(), w = banyak > 1200 ? 0.017 : 0.026;
  g.setAttribute('position', new BufferAttribute(new Float32Array([-w, 0, 0, w, 0, 0, -w * 0.8, 0.45, 0.03, w * 0.8, 0.45, 0.03, 0, 1, 0.14]), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(Array.from({ length: 5 }, () => [0, 0.96, 0.28]).flat()), 3)); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  const m = new MeshLambertMaterial({ side: DoubleSide }), [tua, muda] = RUMPUT[jenis].map((c) => new Color(c));
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = waktu;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying float vTg;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vTg = position.y; { vec3 q = instanceMatrix[3].xyz; float a = sin(uT * 1.6 + q.x * 1.3 + q.z * 0.9) + 0.5 * sin(uT * 3.1 + q.x * 4.0); transformed.x += a * 0.28 * position.y * position.y; }`);
    // sisi belakang helai memakai arah cahaya yang sama dengan sisi depan
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTg;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(0.42, 1.12, vTg);').replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;', 'float faceDirection = 1.0;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n#ifdef DOUBLE_SIDED\nnormal = normalize(vNormal);\n#endif');
  };
  const jala = new InstancedMesh(g, m, banyak), M = new Matrix4(), Q = new Quaternion(), c = new Color(), atas = new Vector3(0, 1, 0); let n = 0;
  for (let i = 0; n < banyak && i < banyak * 3; i++) {
    const a = i * 2.39996 + hash(i, 1, 1), r = 2.6 * Math.sqrt((i % banyak) / banyak + hash(i, 2, 1) * 0.004), x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (r > tepi(a, jenis.length) - 0.1 || KOSONG[jenis].some(([p, q, s]) => Math.hypot(x - p, z - q) < s)) continue;
    const lebatnya = derau(x * 1.6 + 9, 2, z * 1.6 + 9), injak = Math.min(1, 0.35 + Math.hypot(x + 0.1, z - 0.62) * 0.75), t = (0.1 + 0.17 * lebatnya + 0.07 * hash(i, 3, 1)) * injak;
    Q.setFromAxisAngle(atas, hash(i, 4, 1) * 6.28); M.compose(new Vector3(x, -0.015 - (r / 2.7) ** 8 * 0.12, z), Q, new Vector3(1, t, 1)); jala.setMatrixAt(n, M);
    jala.setColorAt(n, c.copy(tua).lerp(muda, 0.15 + lebatnya * 0.6 + hash(i, 5, 1) * 0.25)); n++;
  }
  jala.count = n; jala.receiveShadow = bayangan; return jala;
}
function bunga(g: Object3D, x: number, z: number, s: number, warna: number): void {
  const b = kelompok(g, x, 0, z, x * 5); b.scale.setScalar(s); b.rotation.z = Math.sin(x * 7) * 0.18; zat(tabung(0.012, 0.3, 0x4c8a34, 0, 0.13, 0, b), ZAT.daun);
  const k = kelompok(b, 0, 0.29, 0); k.rotation.x = 0.5; for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2, m = zat(bola(1, warna, Math.cos(a) * 0.062, 0, Math.sin(a) * 0.062, k), ZAT.kain); m.scale.set(0.055, 0.012, 0.028); m.rotation.y = -a; } zat(bola(1, 0xe9a81f, 0, 0.008, 0, k), ZAT.kain).scale.set(0.033, 0.022, 0.033);
}

let pohonUntuk: boolean | null = null;
export function buatPulau(jenis: Tempat, indah: boolean, waktu: { value: number }): Pulau3D {
  const g = new Group(), b = jenis.length + jenis.charCodeAt(0) * 0.1, bt = jenis.length; lebat = indah ? 1 : 0.34; BESAR_DAUN = indah ? 1 : 1.55; if (pohonUntuk !== indah) { pohonUntuk = indah; pohonJadi = null; }
  const tua = new Color(RUMPUT[jenis][0]).lerp(new Color(RUMPUT[jenis][1]), 0.22).getHex(), A = indah ? 72 : 44;
  // permukaan rumput sampai bibir yang menggantung tidak rata
  zat(bentuk(kisi(A, 16, (a, v) => {
    const R = tepi(a, bt); if (v <= 0.75) { const r = (v / 0.75) * R; return [Math.cos(a) * r, -0.02 - (r / R) ** 8 * 0.12, Math.sin(a) * r]; }
    const u = (v - 0.75) / 0.25, juntai = 0.2 + 0.42 * derau(Math.cos(a) * 7 + b, Math.sin(a) * 7, 4) ** 1.6; return [Math.cos(a) * (R + Math.sin(u * Math.PI) * 0.06 - u * 0.12), -0.14 - u * juntai, Math.sin(a) * (R + Math.sin(u * Math.PI) * 0.06 - u * 0.12)];
  }), tua, 0, 0, 0, g), ZAT.tanah);
  zat(bentuk(kisi(A, indah ? 30 : 16, (a, v) => {
    const y = -0.12 - v * 3.75, R = tepi(a, bt) - 0.14, r = R * (1 - v) ** 0.62 * (0.94 - v * 0.12), k = 0.72 + gunung(Math.cos(a) * 1.5 + b, y * 0.85, Math.sin(a) * 1.5) * 0.52; return [Math.cos(a) * r * k + Math.sin(v * 3 + b) * 0.16 * v, y + (derau(Math.cos(a) * 3, v * 5, Math.sin(a) * 3) - 0.5) * 0.12, Math.sin(a) * r * k];
  }), 0x8a6a4e, 0, 0, 0, g), ZAT.batu);
  for (const [x, y, z, s] of [[-1.9, -3, 0.4, 0.3], [1.6, -3.7, -0.3, 0.22], [-1.1, -4, -0.2, 0.13]]) batu(s, 0x8a6a4e, x, y, z, g, x);
  for (let k = 0; k < 9; k++) { const a = k * 2.4 + jenis.length, r = 1.5 + (k % 3) * 0.38, z = Math.sin(a) * r; if (z > -1.1) bunga(g, Math.cos(a) * r, z, 0.85 + (k % 4) * 0.12, [0xffffff, 0xf28fb0, 0xffe27a][k % 3]); }
  const gerak = HIAS[jenis](g);
  const r = rumput(jenis, indah ? 2200 : 620, waktu, indah);
  g.add(r); return { akar: g, gerak: gerak ?? (() => {}) };
}
