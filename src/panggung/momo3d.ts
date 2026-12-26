// Momo, monster oranye berbulu. Bulunya beberapa lapis badan yang makin besar dan makin jarang, digambar dalam satu draw call.
import { CanvasTexture, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, MeshPhongMaterial, Object3D, RepeatWrapping, Shape, SphereGeometry, TorusGeometry } from 'three';
import { bagianBergerak, bentuk, bola, hash, kerucut, kotak, panggang } from './adonan';
import type { Gerak, Suasana } from './gerak';

function badan(): SphereGeometry {
  const g = new SphereGeometry(1, 36, 28), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 - y * 0.13; p.setXYZ(i, p.getX(i) * k, y * 1.2, p.getZ(i) * k * 0.92); }
  g.computeVertexNormals();
  return g;
}
function teksturBulu(): CanvasTexture {
  const n = 128, c = document.createElement('canvas'); c.width = c.height = n;
  const k = c.getContext('2d')!; k.fillStyle = '#000'; k.fillRect(0, 0, n, n);
  for (let i = 0; i < 900; i++) {
    const a = hash(i, 2, 3) * n, b = hash(i, 5, 7) * n, r = 1.9 + hash(i, 1, 9) * 1.2;
    for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) {
      const x = a + dx, y = b + dy; if (x < -4 || y < -4 || x > n + 4 || y > n + 4) continue;
      const g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(13, 7); return t;
}
function bulu(geo: SphereGeometry, lapis: number): InstancedMesh {
  const bahan = new MeshLambertMaterial({ alphaMap: teksturBulu(), alphaTest: 0.01 });
  bahan.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float batas; varying float vBatas;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBatas = batas;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vBatas;').replace('#include <alphatest_fragment>', 'if (diffuseColor.a < vBatas) discard;');
  };
  const g = geo.clone(), batas = new Float32Array(lapis), m = new InstancedMesh(g, bahan, lapis), pangkal = new Color(0xe05f08), ujung = new Color(0xff8f26);
  for (let i = 0; i < lapis; i++) {
    const u = (i + 1) / lapis, s = 1 + u * 0.085; batas[i] = 0.08 + u * 0.66;
    m.setMatrixAt(i, new Matrix4().makeScale(s, s, s).setPosition(0, 1.45 - u * 0.02, 0)); m.setColorAt(i, pangkal.clone().lerp(ujung, u));
  }
  g.setAttribute('batas', new InstancedBufferAttribute(batas, 1)); m.frustumCulled = false;
  return m;
}

export class Momo {
  readonly akar = new Group();
  private tubuh = new Group();
  private mata: Group[]; private pupil: Group[]; private lengan: Group[]; private alis: Group[]; private air: Group[];
  private mulut: Record<'tanya' | 'senang' | 'sedih', Group>;
  private mahkota: Group;
  private kedip = 2;
  private lirik = { x: 0, y: 0, tx: 0, ty: 0, lama: 0 };

  constructor(bahan: MeshLambertMaterial, lapisBulu: number, bayangan: boolean) {
    const t = this.tubuh, geo = badan();
    this.akar.add(t);
    bentuk(geo, 0xf0761a, 0, 1.45, 0, t);
    bola(1, 0xffe0b0, 0, 1.08, 0.6, t, true).scale.set(0.6, 0.58, 0.5);
    for (const s of [-1, 1]) {
      kerucut(0.2, 0.62, 0xffd23f, s * 0.5, 2.62, 0, t).rotation.z = -s * 0.38;
      bola(1, 0xe2650d, s * 0.42, 0.14, 0.18, this.akar).scale.set(0.32, 0.17, 0.42);
      const pipi = bola(1, 0xff6b5e, s * 0.74, 1.52, 0.72, t); pipi.scale.set(0.15, 0.1, 0.05); pipi.rotation.y = s * 0.6;
    }
    const kiriKanan = (f: (s: number) => Group) => [-1, 1].map(f);
    this.pupil = [];
    this.mata = kiriKanan((s) => {
      const g = bagianBergerak(t, s * 0.36, 1.86, 0.8); bola(1, 0xffffff, 0, 0, 0, g, true).scale.set(0.29, 0.29, 0.2);
      const p = bagianBergerak(g, 0, 0, 0.19); bola(1, 0x17233d, 0, 0, 0, p, true).scale.set(0.145, 0.145, 0.05); bola(0.045, 0xffffff, 0.05, 0.06, 0.05, p); this.pupil.push(p); return g;
    });
    this.lengan = kiriKanan((s) => { const g = bagianBergerak(t, s * 0.92, 1.6, 0.05); bentuk(new CylinderGeometry(0.17, 0.2, 0.7, 12), 0xf0761a, 0, -0.35, 0, g); bola(0.17, 0xf0761a, 0, 0, 0, g); bola(0.24, 0xff9c3a, 0, -0.74, 0, g); return g; });
    this.alis = kiriKanan((s) => { const g = bagianBergerak(t, s * 0.36, 2.24, 0.84); kotak(0.3, 0.06, 0.05, 0x8a3a08, 0, 0, 0, g); return g; });
    this.air = kiriKanan((s) => { const g = bagianBergerak(t, s * 0.4, 1.6, 1.02); bola(1, 0x35b4ef, 0, 0, 0, g).scale.set(0.06, 0.09, 0.05); return g; });
    const mulut = () => { const g = bagianBergerak(t, 0, 1.62, 1.03); g.rotation.x = 0.08; return g; }, gelap = 0x4a1420, busur = (r: number) => new TorusGeometry(r, 0.035, 8, 18, Math.PI * 0.8);
    const tanya = mulut(); bentuk(busur(0.2), gelap, 0, 0, 0, tanya).rotation.z = Math.PI * 1.1; kotak(0.09, 0.1, 0.03, 0xffffff, 0.03, -0.23, 0.01, tanya);
    const senang = mulut(), b = new Shape(); b.moveTo(-0.27, 0); b.quadraticCurveTo(0, 0.06, 0.27, 0); b.bezierCurveTo(0.25, -0.42, -0.25, -0.42, -0.27, 0);
    bentuk(new ExtrudeGeometry(b, { depth: 0.04, bevelEnabled: false, curveSegments: 14 }), gelap, 0, -0.02, -0.02, senang); bola(1, 0xff7d8e, 0, -0.24, 0.02, senang).scale.set(0.13, 0.07, 0.04);
    const sedih = mulut(); bentuk(busur(0.17), gelap, 0, -0.3, 0, sedih).rotation.z = Math.PI * 0.1;
    this.mulut = { tanya, senang, sedih };
    const m = (this.mahkota = bagianBergerak(t, 0, 2.68, 0)); bentuk(new CylinderGeometry(0.36, 0.32, 0.22, 18, 1, true), 0xffc928, 0, 0.1, 0, m);
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; kerucut(0.1, 0.26, 0xffc928, Math.cos(a) * 0.34, 0.32, Math.sin(a) * 0.34, m); bola(0.045, 0xe8436a, Math.cos(a) * 0.37, 0.1, Math.sin(a) * 0.37, m); }
    panggang(this.akar, bahan, bayangan);
    m.traverse((o) => { if (o instanceof Mesh) { o.material = bahan.clone(); (o.material as MeshLambertMaterial).side = DoubleSide; } });
    const kilap = new MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: 0x777777 });
    this.mata.forEach((g) => g.traverse((o) => { if (o instanceof Mesh) { o.material = kilap; o.castShadow = false; } }));
    if (lapisBulu) t.add(bulu(geo, lapisBulu));
  }

  lihat(x: number, y: number): void { Object.assign(this.lirik, { tx: Math.max(-1, Math.min(1, x)), ty: Math.max(-1, Math.min(1, y)), lama: 3 }); }

  gambar(g: Gerak, t: number, dt: number, melayang: number): void {
    const b = g.tubuh, diam = g.tanpaGerak, nafas = diam ? 0 : Math.sin(t * 2.4), L = this.lirik, s: Suasana = g.suasana;
    if ((L.lama -= dt) < 0 && !diam) { L.tx = Math.sin(t * 0.7) * 0.6; L.ty = Math.sin(t * 0.43) * 0.25; }
    const h = 1 - Math.pow(0.002, dt); L.x += (L.tx - L.x) * h; L.y += (L.ty - L.y) * h;
    this.akar.position.set(g.pos.x, g.pos.y + melayang + b.lompat, g.pos.z); this.akar.rotation.y = b.putar + L.x * 0.28;
    const gepeng = b.gepeng * (1 + nafas * 0.018); this.tubuh.scale.set(1 / Math.sqrt(gepeng), gepeng, 1 / Math.sqrt(gepeng));
    this.tubuh.rotation.set(b.sedih * 0.16, 0, diam ? 0 : Math.sin(t * (b.senang > 0.5 ? 6 : 1.2)) * (0.025 + b.senang * 0.06));
    this.lengan[0].rotation.z = -0.32 - b.senang * (2.35 + Math.sin(t * 13) * 0.28) + b.sedih * 0.18 - nafas * 0.05;
    this.lengan[1].rotation.z = 0.32 + b.senang * (2.35 + Math.sin(t * 13 + 1) * 0.28) - b.sedih * 0.18 + nafas * 0.05 + (s === 'sapa' ? 2.1 + (diam ? 0 : Math.sin(t * 8) * 0.35) : 0);
    this.pupil.forEach((p) => { p.position.x = L.x * 0.1; p.position.y = -L.y * 0.1 - b.sedih * 0.06; });
    if ((this.kedip -= dt) < 0) this.kedip = 2 + Math.random() * 3;
    const buka = this.kedip < 0.16 && !diam ? Math.abs(this.kedip - 0.08) / 0.08 : 1;
    this.mata.forEach((m) => { m.scale.y = Math.max(0.08, buka * (1 - b.senang * 0.12)); });
    this.alis.forEach((a, i) => { a.visible = b.sedih > 0.15; a.rotation.z = (i ? -1 : 1) * b.sedih * 0.5; });
    this.air.forEach((a, i) => { a.visible = b.sedih > 0.6; a.position.y = 1.62 - ((t * 0.8 + i * 0.5) % 1) * 0.7; });
    const aktif = s === 'sapa' ? 'senang' : s;
    for (const [k, m] of Object.entries(this.mulut) as [string, Object3D][]) m.visible = k === aktif;
    this.mahkota.visible = g.mahkota;
  }
}
