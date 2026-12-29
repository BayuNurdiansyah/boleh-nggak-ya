// Alat merakit benda 3D: banyak bentuk kecil "dipanggang" jadi satu mesh berwarna supaya hemat draw call.
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Group, Material, Matrix3, Matrix4, Mesh, MeshBasicMaterial, Object3D, SphereGeometry, Vector3 } from 'three';

const POLOS = new MeshBasicMaterial();
/** Angka acak tetap dari tiga bilangan bulat, 0 sampai 1 */
export function hash(x: number, y: number, z: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245); h = Math.imul(h ^ (h >>> 16), 2246822519); return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
}

const G = {
  bola: new SphereGeometry(1, 16, 12), bolaHalus: new SphereGeometry(1, 28, 20), kotak: new BoxGeometry(1, 1, 1),
  tabung: new CylinderGeometry(1, 1, 1, 16), kerucut: new ConeGeometry(1, 1, 14)
};
/** Bagian yang bergerak sendiri: tidak ikut dipanggang bersama induknya */
export function bagianBergerak(induk: Object3D, x = 0, y = 0, z = 0): Group { const g = kelompok(induk, x, y, z); g.userData.bergerak = true; return g; }
export function kelompok(induk: Object3D, x = 0, y = 0, z = 0, putarY = 0): Group { const g = new Group(); g.position.set(x, y, z); g.rotation.y = putarY; induk.add(g); return g; }
export function bentuk(geo: BufferGeometry, warna: number, x: number, y: number, z: number, induk: Object3D): Mesh {
  const m = new Mesh(geo, POLOS); m.position.set(x, y, z); m.userData = { warna }; induk.add(m); return m;
}
/** Menentukan jenis permukaan, lihat ZAT di bahan.ts */
export const zat = <T extends Mesh>(m: T, z: number): T => { m.userData.zat = z; return m; };
export const bola = (r: number, c: number, x: number, y: number, z: number, i: Object3D, halus = false) => { const o = bentuk(halus ? G.bolaHalus : G.bola, c, x, y, z, i); o.scale.setScalar(r); return o; };
export const kotak = (a: number, b: number, d: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.kotak, c, x, y, z, i); o.scale.set(a, b, d); return o; };
export const tabung = (r: number, h: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.tabung, c, x, y, z, i); o.scale.set(r, h, r); return o; };
export const kerucut = (r: number, h: number, c: number, x: number, y: number, z: number, i: Object3D) => { const o = bentuk(G.kerucut, c, x, y, z, i); o.scale.set(r, h, r); return o; };

/** Menggabungkan bentuk-bentuk menjadi satu geometri ringkas: titik dipakai bersama, warna dan arah cahaya cukup 8 bit */
export function gabung(daftar: { m: Mesh; mat: Matrix4 }[]): BufferGeometry {
  let nT = 0, nI = 0; for (const { m } of daftar) { const g = m.geometry as BufferGeometry, n = g.attributes.position.count; nT += n; nI += g.index ? g.index.count : n; }
  const P = new Float32Array(nT * 3), N = new Int8Array(nT * 4), C = new Uint8Array(nT * 4), Z = new Uint8Array(nT * 4), I = nT > 65535 ? new Uint32Array(nI) : new Uint16Array(nI), warna = new Color(), v = new Vector3(), nm = new Matrix3(); let t = 0, k = 0;
  for (const { m, mat } of daftar) {
    const g = m.geometry as BufferGeometry, pos = g.attributes.position, nor = g.attributes.normal, col = g.getAttribute('color') as BufferAttribute | undefined, za = g.getAttribute('zat') as BufferAttribute | undefined, n = pos.count, d = m.userData as { warna: number; zat?: number };
    nm.getNormalMatrix(mat); warna.set(d.warna);
    for (let i = 0; i < n; i++) {
      const q = t + i;
      v.fromBufferAttribute(pos, i).applyMatrix4(mat); P[q * 3] = v.x; P[q * 3 + 1] = v.y; P[q * 3 + 2] = v.z;
      v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize(); N[q * 4] = v.x * 127; N[q * 4 + 1] = v.y * 127; N[q * 4 + 2] = v.z * 127;
      C[q * 4] = (col ? col.getX(i) : warna.r) * 255; C[q * 4 + 1] = (col ? col.getY(i) : warna.g) * 255; C[q * 4 + 2] = (col ? col.getZ(i) : warna.b) * 255; C[q * 4 + 3] = 255;
      Z[q * 4] = za ? za.getX(i) : d.zat ?? 0;
    }
    if (g.index) { const x = g.index; for (let i = 0; i < x.count; i++) I[k++] = t + x.getX(i); } else for (let i = 0; i < n; i++) I[k++] = t + i;
    t += n;
  }
  const g = new BufferGeometry(); g.setIndex(new BufferAttribute(I, 1)); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 4, true)); g.setAttribute('color', new BufferAttribute(C, 4, true)); g.setAttribute('zat', new BufferAttribute(Z, 4)); return g;
}

/** Menggabungkan semua bentuk di dalam akar menjadi satu mesh. Kelompok yang bergerak dipanggang sendiri-sendiri. */
export function panggang(akar: Object3D, bahan: Material, bayangan: boolean): void {
  akar.updateWorldMatrix(true, true);
  const balik = new Matrix4().copy(akar.matrixWorld).invert(), daftar: { m: Mesh; mat: Matrix4 }[] = [];
  const telusuri = (o: Object3D) => {
    for (const a of [...o.children]) {
      if (a.userData.bergerak) { panggang(a, bahan, bayangan); continue; }
      if (a instanceof Mesh && a.userData.warna !== undefined) daftar.push({ m: a, mat: new Matrix4().multiplyMatrices(balik, a.matrixWorld) });
      telusuri(a);
    }
  };
  telusuri(akar);
  if (!daftar.length) return;
  const m = new Mesh(gabung(daftar), bahan);
  daftar.forEach((d) => d.m.removeFromParent());
  m.castShadow = m.receiveShadow = bayangan;
  akar.add(m);
}
