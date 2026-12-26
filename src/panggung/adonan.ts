// Alat merakit benda 3D: banyak bentuk kecil "dipanggang" jadi satu mesh berwarna supaya hemat draw call.
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, Material, Mesh, MeshBasicMaterial, Matrix4, Object3D, SphereGeometry } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const POLOS = new MeshBasicMaterial();
export const hash = (x: number, y: number, z: number): number => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };

/** Menggeser titik sudut supaya bentuknya tidak kaku */
export function goyang<T extends BufferGeometry>(g: T, k: number): T {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const a = [p.getX(i), p.getY(i), p.getZ(i)], q = a.map((v) => Math.round(v * 50) / 50 + 0);
    p.setXYZ(i, a[0] + (hash(q[0], q[1], q[2]) - 0.5) * k, a[1] + (hash(q[1], q[2], q[0]) - 0.5) * k * 0.6, a[2] + (hash(q[2], q[0], q[1]) - 0.5) * k);
  }
  g.computeVertexNormals();
  return g;
}

const G = {
  bola: new SphereGeometry(1, 16, 12), bolaHalus: new SphereGeometry(1, 28, 20), batu: new IcosahedronGeometry(1, 1), kotak: new BoxGeometry(1, 1, 1),
  tabung: new CylinderGeometry(1, 1, 1, 16), kerucut: new ConeGeometry(1, 1, 14), atap: new ConeGeometry(1, 1, 4)
};
/** Bagian yang bergerak sendiri: tidak ikut dipanggang bersama induknya */
export function bagianBergerak(induk: Object3D, x = 0, y = 0, z = 0): Group { const g = kelompok(induk, x, y, z); g.userData.bergerak = true; return g; }
export function kelompok(induk: Object3D, x = 0, y = 0, z = 0, putarY = 0): Group { const g = new Group(); g.position.set(x, y, z); g.rotation.y = putarY; induk.add(g); return g; }
export function bentuk(geo: BufferGeometry, warna: number, x: number, y: number, z: number, induk: Object3D, faset = false): Mesh {
  const m = new Mesh(geo, POLOS); m.position.set(x, y, z); m.userData = { warna, faset }; induk.add(m); return m;
}
export const bola = (r: number, c: number, x: number, y: number, z: number, i: Object3D, halus = false) => { const o = bentuk(halus ? G.bolaHalus : G.bola, c, x, y, z, i); o.scale.setScalar(r); return o; };
export const batu = (r: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.batu, c, x, y, z, i, true); o.scale.setScalar(r); return o; };
export const kotak = (a: number, b: number, d: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.kotak, c, x, y, z, i); o.scale.set(a, b, d); return o; };
export const tabung = (r: number, h: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.tabung, c, x, y, z, i); o.scale.set(r, h, r); return o; };
export const kerucut = (r: number, h: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.kerucut, c, x, y, z, i); o.scale.set(r, h, r); return o; };
export const atap = (r: number, h: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.atap, c, x, y, z, i, true); o.scale.set(r, h, r * 0.95); o.rotation.y = Math.PI / 4; return o; };

/** Menggabungkan semua bentuk di dalam akar menjadi satu mesh. Kelompok yang bergerak dipanggang sendiri-sendiri. */
export function panggang(akar: Object3D, bahan: Material, bayangan: boolean): void {
  akar.updateWorldMatrix(true, true);
  const balik = new Matrix4().copy(akar.matrixWorld).invert(), geo: BufferGeometry[] = [], buang: Mesh[] = [], warna = new Color();
  const telusuri = (o: Object3D) => {
    for (const a of [...o.children]) {
      if (a.userData.bergerak) { panggang(a, bahan, bayangan); continue; }
      if (a instanceof Mesh && a.userData.warna !== undefined) {
        const g = (a.geometry as BufferGeometry).index ? (a.geometry as BufferGeometry).toNonIndexed() : (a.geometry as BufferGeometry).clone();
        g.deleteAttribute('uv');
        g.applyMatrix4(new Matrix4().multiplyMatrices(balik, a.matrixWorld));
        if (a.userData.faset) g.computeVertexNormals();
        warna.set(a.userData.warna as number);
        const n = g.attributes.position.count, c = new Float32Array(n * 3);
        const di = a.userData.warnaDi as ((x: number, y: number, z: number) => number) | undefined, asal = di && ((a.geometry as BufferGeometry).index ? (a.geometry as BufferGeometry).toNonIndexed() : (a.geometry as BufferGeometry)).attributes.position;
        for (let i = 0; i < n; i++) {
          if (di && asal && i % 3 === 0) { const r = (k: 'getX' | 'getY' | 'getZ') => (asal[k](i) + asal[k](i + 1) + asal[k](i + 2)) / 3; warna.set(di(r('getX'), r('getY'), r('getZ'))); }
          c.set([warna.r, warna.g, warna.b], i * 3);
        }
        g.setAttribute('color', new BufferAttribute(c, 3));
        geo.push(g); buang.push(a);
      }
      telusuri(a);
    }
  };
  telusuri(akar);
  buang.forEach((m) => m.removeFromParent());
  if (!geo.length) return;
  const m = new Mesh(mergeGeometries(geo), bahan);
  geo.forEach((g) => g.dispose());
  m.castShadow = m.receiveShadow = bayangan;
  akar.add(m);
}
