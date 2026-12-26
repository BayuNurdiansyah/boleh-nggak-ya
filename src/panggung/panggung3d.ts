// Panggung 3D (Three.js). Diunduh terpisah, hanya di perangkat yang sanggup.
import { CanvasTexture, CircleGeometry, DirectionalLight, Fog, Group, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, PCFSoftShadowMap, PerspectiveCamera, Scene, Vector3, WebGLRenderer, type BufferGeometry, type Material } from 'three';
import { bola, hash, panggang } from './adonan';
import type { Gerak, Panggung } from './gerak';
import { letak, SUDUT, TEMPAT, type Tempat } from './kamera';
import { Momo } from './momo3d';
import { Partikel } from './partikel';
import { Pegas } from './pegas';
import { buatPulau } from './pulau3d';

const N_AWAN = 9;

/** terlaluBerat dipanggil sekali kalau perangkat ternyata tidak sanggup */
export function buatPanggung3D(wadah: HTMLElement, g: Gerak, indah: boolean, terlaluBerat: () => void, pantau: boolean): Panggung {
  const kanvas = document.createElement('canvas');
  const R = new WebGLRenderer({ canvas: kanvas, alpha: true, antialias: indah || devicePixelRatio < 2, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, indah ? 2 : 1.35));
  R.shadowMap.enabled = indah; R.shadowMap.type = PCFSoftShadowMap;
  const S = new Scene(), K = new PerspectiveCamera(SUDUT, 1, 1, 140);
  S.fog = new Fog(0xbfe9fb, 34, 100);
  S.add(new HemisphereLight(0xffffff, 0xa8c8b0, 2.35));
  const M = new DirectionalLight(0xfff1d6, 2.75); S.add(M, M.target);
  if (indah) { M.castShadow = true; M.shadow.mapSize.set(1024, 1024); Object.assign(M.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 40 }); M.shadow.radius = 4; M.shadow.bias = -0.002; }

  const bahan = new MeshLambertMaterial({ vertexColors: true });
  const pulau = TEMPAT.map((t) => { const p = buatPulau(t); panggang(p.akar, bahan, indah); S.add(p.akar); return { ...p, t }; });

  // awan: satu bentuk, digambar sembilan kali
  const contoh = new Group();
  for (const [x, y, s] of [[0, 0, 1], [1.05, -0.12, 0.75], [-1.05, -0.15, 0.7], [0.45, 0.4, 0.7], [-0.5, 0.32, 0.62]]) bola(1, 0xffffff, x, y, 0, contoh).scale.set(s, s * 0.72, s * 0.7);
  panggang(contoh, bahan, false);
  const awan = new InstancedMesh((contoh.children[0] as Mesh).geometry as BufferGeometry, new MeshLambertMaterial({ vertexColors: true, emissive: 0x86aec8, emissiveIntensity: 0.55 }), N_AWAN);
  awan.frustumCulled = false; S.add(awan);
  const letakAwan = Array.from({ length: N_AWAN }, (_, k) => ({ x: (hash(k, 1, 2) - 0.5) * 44, y: (hash(k, 3, 4) - 0.5) * 26, z: -8 - hash(k, 5, 6) * 12, s: 0.8 + hash(k, 7, 8), v: 0.25 + hash(k, 9, 1) * 0.35 }));
  const mat = new Matrix4();

  const momo = new Momo(bahan, indah ? 15 : 7, indah); S.add(momo.akar);
  const partikel = new Partikel(S), ambles = TEMPAT.map(() => new Pegas(0, 70, 6.5)); // pulau turun sedikit saat Momo mendarat
  let tinggiDulu = 0, puncak = 0, jejak = 0;
  let bayangan: Mesh | null = null;
  if (!indah) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d')!, gr = k.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(15,50,30,.5)'); gr.addColorStop(1, 'rgba(15,50,30,0)'); k.fillStyle = gr; k.fillRect(0, 0, 64, 64);
    bayangan = new Mesh(new CircleGeometry(1.35, 20), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })); bayangan.rotation.x = -Math.PI / 2; S.add(bayangan);
  }

  let jeda = false, mati = false, id = 0, dulu = performance.now(), hitung = 0, lama = 0;
  const v = new Vector3(), CEPAT = 12, HEMAT = 1000 / 31;
  let jarakBingkai = CEPAT; // mengikuti layar sampai 90 Hz, layar 120 Hz ke atas digambar selang-seling

  function kamera(): void {
    const k = g.kam, { w, h } = g.u;
    K.position.set(k.x, k.y + k.naik, k.z + k.d); K.lookAt(k.x, k.y, k.z);
    K.setViewOffset(w, h, (0.5 - k.fx) * w, (0.5 - k.fy) * h, w, h); K.updateMatrixWorld();
  }
  function bingkai(kini: number): void {
    id = requestAnimationFrame(bingkai);
    const beda = kini - dulu;
    if (jeda || document.hidden) { dulu = kini; return; }
    if (beda < jarakBingkai - 2) return;
    dulu = kini;
    // setelah pemanasan, 60 bingkai pertama dipakai menilai kelancaran
    if (pantau && ++hitung > 25 && hitung <= 85) {
      lama += beda;
      if (hitung === 85) {
        const rata = lama / 60, batas = indah ? 28 : jarakBingkai === CEPAT ? 25 : 52;
        if (rata > batas && !indah && jarakBingkai === CEPAT) { jarakBingkai = HEMAT; R.setPixelRatio(1); R.setSize(g.u.w, g.u.h, false); hitung = lama = 0; }
        else if (rata > batas) { terlaluBerat(); return; }
      }
    }
    const t = kini / 1000, dt = Math.min(0.05, beda / 1000), ayun = (i: number) => (g.tanpaGerak ? 0 : Math.sin(t * 0.8 + i * 1.7) * 0.16 + ambles[i].x);
    const di = TEMPAT.indexOf(g.mode === 'peta' ? 'rumah' : g.tempat), tinggi = g.tubuh.lompat;
    if (!g.tanpaGerak) {
      puncak = Math.max(puncak, tinggi);
      if (tinggi < 0.02 && tinggiDulu >= 0.02 && puncak > 0.3) { const kuat = Math.min(1, puncak / 3); partikel.debu(g.pos.x, g.pos.y + ambles[di].x, g.pos.z, kuat); ambles[di].v -= 1.2 + kuat * 2.2; puncak = 0; }
      if (tinggi > 1.3 && (jejak += dt) > 0.035) { jejak = 0; partikel.jejak(g.pos.x, g.pos.y + tinggi + 1.2, g.pos.z + g.tubuh.maju); }
      ambles.forEach((a) => a.maju(0, dt)); partikel.gambar(dt);
    }
    tinggiDulu = tinggi;
    pulau.forEach((p, i) => { p.akar.position.y = letak(p.t, g.u)[1] + ayun(i); if (!g.tanpaGerak) p.gerak(t); });
    letakAwan.forEach((a, i) => { if (!g.tanpaGerak && (a.x += a.v * dt) > 26) a.x = -26; awan.setMatrixAt(i, mat.makeScale(a.s, a.s, a.s).setPosition(a.x, a.y, a.z)); });
    awan.instanceMatrix.needsUpdate = true;
    const melayang = ayun(di);
    momo.gambar(g, t, dt, melayang);
    if (bayangan) { const k = 1 / (1 + g.tubuh.lompat * 0.6); bayangan.position.set(g.pos.x, g.pos.y + melayang + 0.03, g.pos.z); bayangan.scale.setScalar(k); bayangan.visible = g.tubuh.lompat < 1.5; }
    M.position.set(g.pos.x - 5, g.pos.y + 11, g.pos.z + 8); M.target.position.set(g.pos.x, g.pos.y, g.pos.z);
    kamera(); R.render(S, K);
  }
  const lirik = (e: PointerEvent) => momo.lihat((e.clientX / g.u.w - g.kam.fx) * 2, (e.clientY / g.u.h - g.kam.fy) * 2);
  const hilang = (e: Event) => { e.preventDefault(); if (!mati) terlaluBerat(); };
  addEventListener('pointermove', lirik, { passive: true });
  kanvas.addEventListener('webglcontextlost', hilang);

  const P: Panggung = {
    label(t: Tempat) { const [x, , z] = letak(t, g.u), p = pulau.find((q) => q.t === t)!; v.set(x, p.akar.position.y - 1.5, z).project(K); return { x: ((v.x + 1) / 2) * g.u.w, y: ((1 - v.y) / 2) * g.u.h }; },
    ukur() { R.setSize(g.u.w, g.u.h, false); K.aspect = g.u.w / g.u.h; pulau.forEach((p) => p.akar.position.set(...letak(p.t, g.u))); kamera(); },
    jeda(x) { jeda = x; },
    buang() {
      mati = true; cancelAnimationFrame(id); removeEventListener('pointermove', lirik); kanvas.remove();
      S.traverse((o) => { if (o instanceof Mesh) { o.geometry.dispose(); ([] as Material[]).concat(o.material).forEach((m) => m.dispose()); } });
      R.dispose(); R.forceContextLoss();
    }
  };
  P.ukur(); wadah.append(kanvas);
  R.compile(S, K);
  if (import.meta.env.DEV) Object.assign(window, { __info: () => ({ ...R.info.render }), __gerak: g });
  id = requestAnimationFrame(bingkai);
  return P;
}
