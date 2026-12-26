// Debu saat mendarat dan bintang kecil saat terbang. Semua partikel digambar dalam satu draw call.
import { Color, IcosahedronGeometry, InstancedMesh, Matrix4, MeshBasicMaterial, type Scene } from 'three';
const N = 36;
interface Butir { x: number; y: number; z: number; vx: number; vy: number; vz: number; umur: number; lama: number; besar: number; berat: number }

export class Partikel {
  private butir: Butir[] = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, umur: 1, lama: 1, besar: 0, berat: 0 }));
  private jala = new InstancedMesh(new IcosahedronGeometry(1, 1), new MeshBasicMaterial({ color: 0xffffff, fog: false }), N);
  private kini = 0; private mat = new Matrix4(); private warna = new Color();
  constructor(s: Scene) { this.jala.frustumCulled = false; for (let i = 0; i < N; i++) { this.jala.setColorAt(i, this.warna.set(0xffffff)); } this.gambar(0); s.add(this.jala); }

  private lepas(b: Butir, warna: number): void {
    this.butir[this.kini] = b; this.jala.setColorAt(this.kini, this.warna.set(warna)); this.jala.instanceColor!.needsUpdate = true; this.kini = (this.kini + 1) % N;
  }
  debu(x: number, y: number, z: number, kuat: number): void {
    const n = Math.round(6 + kuat * 6);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, v = (1.5 + Math.random()) * (0.6 + kuat * 0.6);
      this.lepas({ x: x + Math.cos(a) * 0.5, y: y + 0.1, z: z + Math.sin(a) * 0.4, vx: Math.cos(a) * v, vy: 0.7 + Math.random() * 0.8, vz: Math.sin(a) * v * 0.7, umur: 0, lama: 0.45 + Math.random() * 0.25, besar: 0.13 + Math.random() * 0.1, berat: 1.5 }, i % 3 ? 0xffffff : 0xe3f7d2);
    }
  }
  jejak(x: number, y: number, z: number): void {
    const r = () => Math.random() - 0.5;
    this.lepas({ x: x + r() * 0.9, y: y + r() * 0.9, z: z - 0.4, vx: r(), vy: r(), vz: 0, umur: 0, lama: 0.6 + Math.random() * 0.3, besar: 0.08 + Math.random() * 0.08, berat: 2 }, [0xffd23f, 0xffffff, 0xff8fb0][Math.floor(Math.random() * 3)]);
  }
  gambar(dt: number): void {
    this.butir.forEach((b, i) => {
      b.umur += dt; const u = b.umur / b.lama;
      if (u >= 1) { this.jala.setMatrixAt(i, this.mat.makeScale(0, 0, 0)); return; }
      const rem = Math.exp(-3 * dt); b.vx *= rem; b.vz *= rem; b.vy -= b.berat * dt;
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
      const s = b.besar * Math.min(1, u * 8) * (1 - u * u); this.jala.setMatrixAt(i, this.mat.makeScale(s, s, s).setPosition(b.x, b.y, b.z));
    });
    this.jala.instanceMatrix.needsUpdate = true;
  }
}
