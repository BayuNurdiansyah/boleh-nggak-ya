// Momo, kucing oren. Kepala, badan, lengan, dan ekornya berbulu, matanya bola mata sungguhan dengan kelopak.
import { BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, InstancedMesh, Mesh, MeshStandardMaterial, Object3D, Shape, SphereGeometry, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3, type MeshStandardMaterial as Bahan } from 'three';
import { bagianBergerak, bentuk, bola, panggang, zat } from './adonan';
import { ZAT } from './bahan';
import { bolaKubus, buatBulu, kulit, teksturHelai, type Bagian, type UniformBulu } from './bulu';
import { Busana } from './busana3d';
import type { Gerak, Suasana } from './gerak';
import { jepit, Pegas } from './pegas';

export const LEHER = 1.93, PINGGANG = 0.98;
/** Bentuk badan: perut lebih lebar daripada bahu */
export function bentukBadan(d: Vector3, besar = 0): Vector3 { const k = 1 - d.y * 0.2; return new Vector3(d.x * (0.8 * k + besar), d.y * (0.92 + besar), d.z * (0.72 * k + besar)); }
/** Bentuk kepala: pipi tembam, puncak agak datar */
function bentukKepala(d: Vector3): Vector3 {
  const pipi = Math.exp(-(((d.y + 0.3) / 0.42) ** 2)) * d.x * d.x * 0.13;
  return new Vector3(d.x * (0.94 + pipi), d.y * (d.y > 0 ? 0.74 : 0.7), d.z * (d.z > 0 ? 0.78 : 0.76));
}
const lembah = (x: number, a: number, b: number) => { const t = jepit((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** Bulu di sekitar mata dan moncong pendek, di pipi panjang */
function buluKepala(p: Vector3): number {
  if (p.z < 0.15) return 1 + lembah(Math.abs(p.x), 0.6, 0.95) * 0.5;
  const mata = lembah(Math.hypot(Math.abs(p.x) - 0.36, p.y - 0.08), 0.2, 0.42), moncong = lembah(Math.hypot(p.x / 1.25, p.y + 0.3), 0.2, 0.42);
  return 0.14 + 0.86 * Math.min(mata, moncong) + lembah(Math.abs(p.x), 0.6, 0.95) * 0.75;
}
function lengan(d: Vector3): Vector3 { const t = d.y, r = 0.185 * Math.sqrt(Math.max(0, 1 - Math.abs(t) ** 3.4)) * (1 + lembah(-t, 0.35, 0.8) * 0.3), h = Math.hypot(d.x, d.z) || 1; return new Vector3((d.x / h) * r, -0.33 + 0.5 * t, (d.z / h) * r); }
function telinga(d: Vector3): Vector3 { const v = jepit((d.y + 1) / 2, 0, 1), k = (1 - v) ** 0.72 * (1 - (1 - v) ** 9), cekung = d.z > 0 ? 0.35 : 1; return new Vector3(d.x * 0.36 * (k + 0.04) * 1.25, v * 0.62, d.z * 0.17 * k * cekung); }

function ekor(): BufferGeometry {
  const jalan = new CatmullRomCurve3([[0, 0, 0], [0.12, -0.1, -0.42], [0.62, 0.05, -0.66], [1.02, 0.5, -0.52], [1.0, 1.05, -0.4], [0.72, 1.42, -0.42]].map((p) => new Vector3(p[0], p[1], p[2])));
  const A = 34, B = 14, P: number[] = [], N: number[] = [], UV: number[] = [], S: number[] = [], L: number[] = [], I: number[] = [], bingkai = jalan.computeFrenetFrames(A, false);
  for (let i = 0; i <= A; i++) {
    const s = i / A, c = jalan.getPointAt(s), r = (0.13 + 0.04 * s) * Math.min(1, Math.sqrt(Math.max(0, 1 - ((s - 0.9) / 0.1) ** 2 * (s > 0.9 ? 1 : 0))) + 0.02);
    for (let j = 0; j <= B; j++) {
      const a = (j / B) * Math.PI * 2, n = bingkai.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(bingkai.binormals[i], Math.sin(a));
      P.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r); if (s > 0.96) n.addScaledVector(bingkai.tangents[i], (s - 0.96) * 30).normalize(); N.push(n.x, n.y, n.z); UV.push(j / B, s * 2.4); S.push(s); L.push(0.7 + s * 0.5);
      if (i < A && j < B) { const q = i * (B + 1) + j; I.push(q, q + 1, q + B + 1, q + 1, q + B + 2, q + B + 1); }
    }
  }
  const g = new BufferGeometry(); g.setIndex(I);
  for (const [k, v, n] of [['position', P, 3], ['normal', N, 3], ['uv', UV, 2], ['sepanjang', S, 1], ['pjg', L, 1]] as const) g.setAttribute(k, new BufferAttribute(new Float32Array(v), n));
  return g;
}
/** Bola mata: selaput pelangi hijau kekuningan dengan pupil besar */
function teksturMata(): CanvasTexture {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const k = c.getContext('2d')!, m = n / 2;
  k.fillStyle = '#fbf6ee'; k.fillRect(0, 0, n, n);
  const w = k.createRadialGradient(m, m, 20, m, m, 88); w.addColorStop(0, '#e9d64a'); w.addColorStop(0.55, '#9cc244'); w.addColorStop(0.9, '#4f8a35'); w.addColorStop(1, '#1f3a1c');
  k.fillStyle = w; k.beginPath(); k.arc(m, m, 88, 0, 7); k.fill();
  for (let i = 0; i < 170; i++) { const a = (i / 170) * Math.PI * 2, r1 = 50 + ((i * 37) % 17), r2 = 68 + ((i * 53) % 17); k.strokeStyle = i % 2 ? 'rgba(255,250,170,.28)' : 'rgba(30,70,20,.25)'; k.lineWidth = 1.5; k.beginPath(); k.moveTo(m + Math.cos(a) * r1, m + Math.sin(a) * r1); k.lineTo(m + Math.cos(a) * r2, m + Math.sin(a) * r2); k.stroke(); }
  k.fillStyle = '#0a0d12'; k.beginPath(); k.ellipse(m, m, 50, 56, 0, 0, 7); k.fill();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}

interface Mata { bola: Group; atas: Group; bawah: Group }

export class Momo {
  readonly akar = new Group();
  private tubuh = new Group();
  private kepala: Group; private mata: Mata[]; private lengan: Group[]; private kaki: Group[]; private air: Group[]; private telinga: Group[]; private kumis: Group;
  private mulut: Record<'tanya' | 'senang' | 'sedih', Group>;
  private busana: Busana; private dipakai = ''; private kedip = 2; private kibas = 3;
  private U: UniformBulu;
  // gerakan susulan: kepala, lengan, badan, dan kaki terlambat sedikit lalu berayun
  private p = { lengan: new Pegas(0, 90, 8), condong: new Pegas(0, 70, 9), angguk: new Pegas(0, 80, 9), kaki: new Pegas(0, 160, 15), gepeng: new Pegas(1, 420, 26), lirikX: new Pegas(0, 60, 13), lirikY: new Pegas(0, 60, 13), kepala: new Pegas(0, 60, 7) };
  private dulu: { x: number; y: number } | null = null;
  private lirik = { tx: 0, ty: 0, lama: 0 };

  constructor(bahan: Bahan, indah: boolean, waktu: { value: number }) {
    const t = this.tubuh, K = (this.kepala = bagianBergerak(t, 0, LEHER, 0.1)), lapis = indah ? 22 : 9, sisi = indah ? 18 : 12, ORANYE = 0xd9700f, PUTIH = 0xfff2df;
    this.U = { uT: waktu, uGaya: { value: new Vector3() }, uBaju: { value: 0 }, uHelai: { value: teksturHelai() } };
    this.akar.add(t); t.userData.bergerak = true;
    const berbulu: [Object3D, BufferGeometry, Bagian, number, number, number][] = [];
    const bulu = (i: Object3D, g: BufferGeometry, b: Bagian, panjang: number, ulang: number, n = lapis) => { berbulu.push([i, g, b, panjang, ulang, n]); };

    const gBadan = bolaKubus(sisi, (d) => bentukBadan(d)); const intiBadan = bagianBergerak(t, 0, PINGGANG, 0); bentuk(kulit(gBadan), ORANYE, 0, 0, 0, intiBadan); bulu(intiBadan, gBadan, 'BADAN', 0.1, 1.5);
    const gKepala = bolaKubus(sisi + 2, bentukKepala, buluKepala); bentuk(kulit(gKepala), ORANYE, 0, 0, 0, K); bulu(K, gKepala, 'KEPALA', 0.105, 1.7);
    const kiriKanan = (f: (s: number) => Group) => [-1, 1].map(f);
    this.telinga = kiriKanan((s) => { const g = bagianBergerak(K, s * 0.56, 0.42, -0.04); g.rotation.set(-0.08, s * 0.22, -s * 0.36); const q = bolaKubus(indah ? 10 : 7, telinga, (_p, n) => (n.z > 0.35 ? 0.3 : 1)); bentuk(kulit(q), ORANYE, 0, 0, 0, g); bulu(g, q, 'TELINGA', 0.055, 0.6, indah ? 12 : 6); return g; });
    this.lengan = kiriKanan((s) => { const g = bagianBergerak(t, s * 0.66, 1.42, 0.08); const q = bolaKubus(indah ? 9 : 7, lengan); bentuk(kulit(q), ORANYE, 0, 0, 0, g); bulu(g, q, 'LENGAN', 0.05, 0.8, indah ? 14 : 7); return g; });
    this.kaki = kiriKanan((s) => { const g = bagianBergerak(this.akar, s * 0.4, 0.15, 0.12), q = bolaKubus(indah ? 9 : 7, (d) => new Vector3(d.x * 0.29, d.y * 0.17, d.z * 0.42 + 0.1)); bentuk(kulit(q), PUTIH, 0, 0, 0, g); bulu(g, q, 'KAKI', 0.035, 0.7, indah ? 8 : 5); for (const x of [-0.1, 0.1]) zat(bola(1, 0xc9a58a, x, 0.03, 0.535, g), ZAT.beludru).scale.set(0.012, 0.075, 0.02); return g; });
    const gEkor = ekor(), pangkal = bagianBergerak(t, 0, 0.42, -0.6); bulu(pangkal, gEkor, 'EKOR', 0.1, 1.3);

    // moncong, hidung, kumis
    const moncong = bagianBergerak(K);
    for (const s of [-1, 1]) zat(bola(1, PUTIH, s * 0.135, -0.27, 0.74, moncong, true), ZAT.beludru).scale.set(0.2, 0.15, 0.15);
    zat(bola(1, PUTIH, 0, -0.42, 0.66, moncong, true), ZAT.beludru).scale.set(0.16, 0.1, 0.13);
    const hidung = new Shape(); hidung.moveTo(0, -0.055); hidung.bezierCurveTo(0.03, -0.05, 0.1, 0.015, 0.085, 0.045); hidung.bezierCurveTo(0.07, 0.065, -0.07, 0.065, -0.085, 0.045); hidung.bezierCurveTo(-0.1, 0.015, -0.03, -0.05, 0, -0.055);
    zat(bentuk(new ExtrudeGeometry(hidung, { depth: 0.03, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.025, bevelSegments: 4, curveSegments: 10 }), 0xe88378, 0, -0.165, 0.845, moncong), ZAT.kilap).rotation.x = -0.22;
    this.kumis = bagianBergerak(K, 0, -0.27, 0.78);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const c = new CatmullRomCurve3([new Vector3(s * 0.24, 0.02 - i * 0.045, 0.07), new Vector3(s * 0.62, 0.13 - i * 0.11, 0.02), new Vector3(s * 1.0, 0.1 - i * 0.2, -0.14)]);
      zat(bentuk(new TubeGeometry(c, 10, 0.0075, 5), 0xffffff, 0, 0, 0, this.kumis), ZAT.kilap);
      for (let k = 0; k < 2; k++) zat(bola(0.012, 0xb98a68, s * (0.13 + k * 0.075), 0.035 - i * 0.045, 0.105 - k * 0.015, this.kumis), ZAT.beludru);
    }

    // mata: bola mata yang berputar, ditutup kelopak atas dan bawah
    const bahanMata = new MeshStandardMaterial({ map: teksturMata(), roughness: 0.06, metalness: 0, envMapIntensity: 1.25 }), kilau = new MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.4 });
    const gMata = new SphereGeometry(0.262, 32, 24), pm = gMata.attributes.position, um = gMata.attributes.uv; for (let i = 0; i < pm.count; i++) um.setXY(i, 0.5 + (pm.getX(i) / 0.262) * 0.5, 0.5 + (pm.getY(i) / 0.262) * 0.5);
    this.mata = [-1, 1].map((s) => {
      const g = bagianBergerak(K, s * 0.355, 0.07, 0.565), b = bagianBergerak(g), atas = bagianBergerak(g), bawah = bagianBergerak(g); g.rotation.y = s * 0.16;
      b.add(new Mesh(gMata, bahanMata)); const c = new Mesh(new SphereGeometry(0.036, 10, 8), kilau); c.position.set(-0.07, 0.1, 0.236); g.add(c); const c2 = new Mesh(new SphereGeometry(0.017, 8, 6), kilau); c2.position.set(0.075, -0.075, 0.244); g.add(c2);
      zat(bentuk(new SphereGeometry(0.284, 26, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xf6b36a, 0, 0, 0, atas), ZAT.beludru);
      zat(bentuk(new SphereGeometry(0.28, 26, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xfbd9ae, 0, 0, 0, bawah), ZAT.beludru);
      return { bola: b, atas, bawah };
    });
    this.air = kiriKanan((s) => { const g = bagianBergerak(K, s * 0.42, -0.2, 0.82); zat(bola(1, 0x6cc8f2, 0, 0, 0, g, true), ZAT.kaca).scale.set(0.05, 0.08, 0.045); return g; });

    const mulut = () => bagianBergerak(K, 0, -0.33, 0.875), gelap = 0x3a1210, busur = (r: number, a = Math.PI) => new TorusGeometry(r, 0.015, 6, 14, a);
    const tanya = mulut(); for (const s of [-1, 1]) bentuk(busur(0.075, Math.PI * 0.85), gelap, s * 0.075, 0.03, 0.005, tanya).rotation.z = Math.PI * 1.08; bentuk(new CylinderGeometry(0.012, 0.012, 0.08, 6), gelap, 0, 0.075, 0.0, tanya);
    const senang = mulut(), b = new Shape(); b.moveTo(-0.17, 0.02); b.quadraticCurveTo(-0.08, -0.035, 0, 0.02); b.quadraticCurveTo(0.08, -0.035, 0.17, 0.02); b.bezierCurveTo(0.17, -0.27, -0.17, -0.27, -0.17, 0.02);
    bentuk(new ExtrudeGeometry(b, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 14 }), gelap, 0, 0, -0.045, senang); zat(bola(1, 0xf07a80, 0, -0.15, 0.0, senang, true), ZAT.kilap).scale.set(0.095, 0.055, 0.035);
    for (const s of [-1, 1]) zat(bentuk(new ConeGeometry(0.02, 0.06, 8), 0xfffaf0, s * 0.09, -0.032, 0.016, senang), ZAT.kilap).rotation.x = Math.PI;
    const sedih = mulut(); bentuk(busur(0.1, Math.PI * 0.8), gelap, 0, -0.06, -0.005, sedih).rotation.z = Math.PI * 0.1; bentuk(new CylinderGeometry(0.012, 0.012, 0.07, 6), gelap, 0, 0.075, 0, sedih);
    this.mulut = { tanya, senang, sedih };

    this.busana = new Busana(t, K, this.lengan);
    panggang(this.akar, bahan, indah);
    this.busana.siapkan(bahan);
    for (const m of [...this.mata.flatMap((x) => [x.atas, x.bawah, x.bola.parent!]), this.kumis, moncong, ...Object.values(this.mulut)]) m.traverse((o) => { if (o instanceof Mesh) o.castShadow = false; });
    for (const [i, g, bg, pjg, ulang, n] of berbulu) { const j: InstancedMesh = buatBulu(g, bg, n, indah ? pjg : pjg * 1.1, ulang * (indah ? 1 : 0.8), this.U); j.receiveShadow = indah; i.add(j); g.dispose(); }
  }

  lihat(x: number, y: number): void { Object.assign(this.lirik, { tx: Math.max(-1, Math.min(1, x)), ty: Math.max(-1, Math.min(1, y)), lama: 3 }); }

  gambar(g: Gerak, t: number, dt: number, melayang: number): void {
    const b = g.tubuh, diam = g.tanpaGerak, L = this.lirik, s: Suasana = g.suasana, p = this.p, ayun = (f: number, a = 0) => (diam ? 0 : Math.sin(t * f + a));
    if ((L.lama -= dt) < 0 && !diam) { L.tx = Math.sin(t * 0.7) * 0.6; L.ty = Math.sin(t * 0.43) * 0.25; }
    const lx = p.lirikX.maju(L.tx, dt), ly = p.lirikY.maju(L.ty, dt);

    // kecepatan Momo menentukan gerakan susulan
    const x = g.pos.x, y = g.pos.y + b.lompat, d = this.dulu ?? { x, y };
    const vx = diam ? 0 : jepit((x - d.x) / Math.max(dt, 0.008), -16, 16), vy = diam ? 0 : jepit((y - d.y) / Math.max(dt, 0.008), -14, 14);
    this.dulu = { x, y };
    const udara = Math.min(1, b.lompat * 2.2);
    const lengan = p.lengan.maju(jepit(-vy * 0.11, -0.35, 1.5), dt), condong = p.condong.maju(-vx * 0.028, dt), angguk = p.angguk.maju(jepit(-vy * 0.022, -0.2, 0.2), dt), tekuk = p.kaki.maju(udara, dt), susul = p.kepala.maju(jepit(vy * 0.03, -0.25, 0.25), dt);
    const gepeng = Math.max(0.55, p.gepeng.maju(b.gepeng + Math.min(0.12, Math.abs(vy) * 0.012), dt)) * (1 + ayun(2.4) * 0.014);
    this.U.uGaya.value.set(jepit(-vx * 0.09, -0.9, 0.9), jepit(-vy * 0.09, -0.7, 0.9), 0);

    this.akar.position.set(x, y + melayang, g.pos.z + b.maju); this.akar.rotation.set(0, b.putar + lx * 0.16, condong);
    this.tubuh.scale.set(1 / Math.sqrt(gepeng), gepeng, 1 / Math.sqrt(gepeng));
    this.tubuh.position.y = 0.1 - 0.1 * gepeng; // bagian bawah badan tetap menempel di kaki saat gepeng
    this.tubuh.rotation.set(b.sedih * 0.1 + angguk, 0, ayun(1.2) * 0.02 * (1 - b.senang) + ayun(5.2) * 0.06 * b.senang);
    this.kepala.rotation.set(b.sedih * 0.24 - ly * -0.13 + susul - b.senang * 0.1, lx * 0.3, ayun(0.9) * 0.05 + (s === 'tanya' ? 0.1 : 0) * (1 - b.senang));
    this.kaki.forEach((k, i) => { const sisi = i ? 1 : -1; k.position.y = 0.15 - tekuk * 0.02; k.rotation.set(tekuk * 0.45, sisi * 0.2, sisi * tekuk * 0.12); });
    const sorak = b.senang * 1.62, lambai = s === 'sapa' ? 1.5 + ayun(7) * 0.32 : 0, maju = -0.12 - b.sedih * 0.35 - b.senang * 0.25, sedih = b.sedih * 0.14, nafas = ayun(2.4) * 0.04;
    this.lengan[0].rotation.set(maju, 0, -0.42 - sorak - ayun(9) * 0.2 * b.senang + sedih - nafas - lengan * (1 - b.senang * 0.75));
    this.lengan[1].rotation.set(maju - (lambai ? 0.25 : 0), 0, 0.42 + sorak + ayun(9, 0.9) * 0.2 * b.senang - sedih + nafas + lambai + lengan * (1 - b.senang * 0.75) * (lambai ? 0.3 : 1));
    // telinga sesekali berkedut, dan turun saat sedih
    if ((this.kibas -= dt) < 0) this.kibas = 2.5 + Math.random() * 4;
    const kedut = this.kibas < 0.25 && !diam ? Math.sin((this.kibas / 0.25) * Math.PI * 3) * 0.16 : 0;
    this.telinga.forEach((e, i) => { const sisi = i ? 1 : -1; e.rotation.set(-0.08 - b.sedih * 0.35, sisi * (0.22 + b.sedih * 0.3), -sisi * (0.36 + b.sedih * 0.5) + (i ? kedut : 0)); });
    if ((this.kedip -= dt) < 0) this.kedip = 2 + Math.random() * 3;
    const tutup = this.kedip < 0.2 && !diam ? 1 - Math.abs(this.kedip - 0.1) / 0.1 : 0;
    const buka = -0.72 + b.sedih * 0.42 + jepit(ly, 0, 1) * 0.1 - udara * 0.12, bawah = 0.95 - b.senang * 0.42;
    this.mata.forEach((m, i) => {
      m.bola.rotation.set(jepit(ly * 0.28 + b.sedih * 0.18, -0.4, 0.4), jepit(lx * 0.34, -0.4, 0.4), 0);
      m.atas.rotation.set(buka + (0.72 - buka) * tutup, 0, (i ? -1 : 1) * b.sedih * 0.32); m.bawah.rotation.x = bawah + (0.72 - bawah) * tutup;
    });
    this.kumis.rotation.set(jepit(vy * 0.03, -0.2, 0.3) + b.sedih * 0.2, 0, ayun(1.7) * 0.02);
    this.air.forEach((a, i) => { a.visible = b.sedih > 0.6; a.position.y = -0.2 - ((t * 0.8 + i * 0.5) % 1) * 0.5; });
    const aktif = s === 'sapa' ? 'senang' : s;
    for (const [k, m] of Object.entries(this.mulut) as [string, Object3D][]) m.visible = k === aktif;
    const pakai = g.dipakai, kunci = pakai.join(); if (kunci !== this.dipakai) { this.dipakai = kunci; this.busana.pakai(pakai); this.U.uBaju.value = pakai.includes('kaus') || pakai.includes('lurik') ? 1 : 0; this.telinga.forEach((e) => { e.visible = !pakai.includes('caping'); }); }
    this.busana.jubah.rotation.x = -0.05 + ayun(1.7) * 0.03 - jepit(vy * 0.05, -0.5, 0.35) + ayun(5) * 0.05 * b.senang;
  }
}
