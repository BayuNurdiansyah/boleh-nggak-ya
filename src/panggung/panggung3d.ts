// Panggung 3D (Three.js). Diunduh terpisah, hanya di perangkat yang sanggup.
import { ACESFilmicToneMapping, CanvasTexture, CircleGeometry, DirectionalLight, DoubleSide, Fog, HemisphereLight, InstancedMesh, Material, Matrix4, Mesh, MeshBasicMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, Texture, Vector3, WebGLRenderer } from 'three';
import { hash, panggang } from './adonan';
import { buatBahan, buatDerau, buatPantulan } from './bahan';
import type { Gerak, Panggung } from './gerak';
import { letak, SUDUT, TEMPAT, type Tempat } from './kamera';
import { Momo } from './momo3d';
import { Partikel } from './partikel';
import { Pegas } from './pegas';
import { buatPulau, type Pulau3D } from './pulau3d';

const N_AWAN = 9;
/** Awan lembut dari ratusan gumpalan tembus pandang, bagian bawahnya kebiruan */
function teksturAwan(): CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const k = c.getContext('2d')!;
  const gumpal = Array.from({ length: 260 }, (_, i) => { const u = hash(i, 1, 9) * 2 - 1, puncak = (1 - u * u) * (0.55 + 0.45 * Math.sin(u * 5 + 1.3) ** 2), v = hash(i, 2, 9) * puncak; return { x: 256 + u * 185, y: 178 - v * 118, r: 20 + (1 - Math.abs(u)) * 26 * (0.5 + hash(i, 3, 9)), v }; }).sort((a, b) => a.v - b.v);
  for (const { x, y, r, v } of gumpal) { const t = Math.min(1, v * 1.5), w = `${Math.round(196 + 59 * t)},${Math.round(214 + 41 * t)},${Math.round(232 + 23 * t)}`, g = k.createRadialGradient(x - r * 0.15, y - r * 0.25, 0, x, y, r); g.addColorStop(0, `rgba(${w},.5)`); g.addColorStop(0.6, `rgba(${w},.26)`); g.addColorStop(1, `rgba(${w},0)`); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

/** Memberi kesempatan browser menggambar, supaya layar tidak membeku selama dunia disusun */
const napas = () => new Promise<void>((ok) => { setTimeout(ok, 0); });

/** terlaluBerat dipanggil sekali kalau perangkat ternyata tidak sanggup */
export async function buatPanggung3D(wadah: HTMLElement, g: Gerak, indah: boolean, terlaluBerat: () => void, pantau: boolean): Promise<Panggung> {
  const kanvas = document.createElement('canvas');
  const R = new WebGLRenderer({ canvas: kanvas, alpha: true, antialias: indah || devicePixelRatio < 2, powerPreference: 'high-performance' });
  const RASIO = Math.min(devicePixelRatio || 1, indah ? 1.75 : 1.25); let skala = 1;
  R.setPixelRatio(RASIO);
  R.shadowMap.enabled = indah; R.shadowMap.type = PCFSoftShadowMap;
  const S = new Scene(), K = new PerspectiveCamera(SUDUT, 1, 1, 140);
  R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  S.fog = new Fog(0xbfe3f7, 36, 118);
  const waktu = { value: 0 }, derau = buatDerau();
  if (indah) S.environment = buatPantulan(R);
  S.add(new HemisphereLight(0xcfe8ff, 0x7d8f5a, indah ? 1.15 : 2.5));
  const M = new DirectionalLight(0xffe9c8, 4.1); S.add(M, M.target);
  R.shadowMap.autoUpdate = false;
  if (indah) { M.castShadow = true; M.shadow.mapSize.set(1536, 1536); Object.assign(M.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5, near: 1, far: 40 }); M.shadow.radius = 5; M.shadow.bias = -0.0006; M.shadow.normalBias = 0.03; }

  const bahan = buatBahan(derau, waktu, indah);
  const pulau: (Pulau3D & { t: Tempat })[] = [];
  for (const t of TEMPAT) { await napas(); const p = buatPulau(t, indah, waktu); panggang(p.akar, bahan, indah); S.add(p.akar); pulau.push({ ...p, t }); }
  await napas();

  // awan: satu gambar lembut, dipasang di belakang pulau
  const awan = new InstancedMesh(new PlaneGeometry(4, 2), new MeshBasicMaterial({ map: teksturAwan(), side: DoubleSide, transparent: true, depthWrite: false, fog: false, toneMapped: false }), N_AWAN);
  awan.frustumCulled = false; awan.renderOrder = -1; S.add(awan);
  const letakAwan = Array.from({ length: N_AWAN }, (_, k) => ({ x: (hash(k, 1, 2) - 0.5) * 48, y: (hash(k, 3, 4) - 0.5) * 28, z: -20 + (k / N_AWAN) * 12, s: 1 + hash(k, 7, 8) * 1.3, v: 0.2 + hash(k, 9, 1) * 0.3, balik: k % 2 ? 1 : -1 }));
  const mat = new Matrix4();

  const momo = new Momo(bahan, indah, waktu); S.add(momo.akar);
  const partikel = new Partikel(S), ambles = TEMPAT.map(() => new Pegas(0, 70, 6.5)), besar = TEMPAT.map((t) => (g.mode === 'awal' && t !== 'rumah' ? 0 : 1)); // pulau turun sedikit saat Momo mendarat
  let tinggiDulu = 0, puncak = 0, jejak = 0;
  let bayangan: Mesh | null = null;
  if (!indah) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d')!, gr = k.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(15,50,30,.5)'); gr.addColorStop(1, 'rgba(15,50,30,0)'); k.fillStyle = gr; k.fillRect(0, 0, 64, 64);
    bayangan = new Mesh(new CircleGeometry(1.35, 20), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })); bayangan.rotation.x = -Math.PI / 2; S.add(bayangan);
  }

  let jeda = false, mati = false, id = 0, dulu = performance.now(), panas = 0, lambat = 0, genap = false;
  const waktuBingkai: number[] = [];
  const v = new Vector3(), JARAK = 12; // mengikuti layar sampai 90 Hz, layar 120 Hz ke atas digambar selang-seling

  function kamera(): void {
    const k = g.kam, { w, h } = g.u;
    K.position.set(k.x, k.y + k.naik, k.z + k.d); K.lookAt(k.x, k.y, k.z);
    K.setViewOffset(w, h, (0.5 - k.fx) * w, (0.5 - k.fy) * h, w, h); K.updateMatrixWorld();
  }
  /**
   * Terus memantau kelancaran. Kalau tersendat, ketajaman dikurangi sedikit demi sedikit tanpa menyusun ulang dunia.
   * Kalau sampai batas terendah tidak ada bedanya, penyebabnya bukan kartu grafis (misalnya program lain sedang sibuk),
   * jadi ketajaman dikembalikan. true: panggung diganti ke tingkat di bawahnya.
   */
  const TERENDAH = indah ? 0.75 : 0.65; let semula = 0, bukanGrafis = false, lancar = 0, naik = 0;
  const tajam = (n: number) => { skala = n; R.setPixelRatio(RASIO * n); R.setSize(g.u.w, g.u.h, false); };
  function nilai(): boolean {
    const tengah = [...waktuBingkai].sort((a, b) => a - b)[Math.floor(waktuBingkai.length / 2)];
    if (tengah < 22) {
      lambat = 0; semula = 0;
      if (skala < 1 && naik < 2 && ++lancar >= 8) { lancar = 0; naik++; tajam(Math.min(1, skala + 0.25)); }
      return false;
    }
    lancar = 0;
    if (++lambat < 2 && tengah < 60) return false;
    lambat = 0;
    if (skala > TERENDAH && !bukanGrafis) { semula ||= tengah; tajam(skala - (RASIO * skala > 1.01 ? 0.25 : 0.15)); return false; }
    if (indah) { terlaluBerat(); return true; }
    if (semula && tengah > semula * 0.8 && !bukanGrafis) { bukanGrafis = true; tajam(1); return false; }
    if (tengah > (bukanGrafis ? 90 : 38)) { terlaluBerat(); return true; }
    return false;
  }
  function bingkai(kini: number): void {
    id = requestAnimationFrame(bingkai);
    const beda = kini - dulu;
    if (jeda || document.hidden) { dulu = kini; return; }
    if (beda < JARAK - 2) return;
    dulu = kini;
    if (pantau && (panas += beda) > 900 && beda < 400) { waktuBingkai.push(beda); if (waktuBingkai.length >= 45) { if (nilai()) return; waktuBingkai.length = 0; } }
    const t = kini / 1000; waktu.value = g.tanpaGerak ? 0 : t % 3600; const dt = Math.min(0.05, beda / 1000);
    const ayun = (i: number) => (g.tanpaGerak ? 0 : Math.sin(t * 0.8 + i * 1.7) * 0.16 + ambles[i].x);
    const di = TEMPAT.indexOf(g.mode === 'peta' ? 'rumah' : g.tempat), tinggi = g.tubuh.lompat;
    if (!g.tanpaGerak) {
      puncak = Math.max(puncak, tinggi);
      if (tinggi < 0.02 && tinggiDulu >= 0.02 && puncak > 0.3) { const kuat = Math.min(1, puncak / 3); partikel.debu(g.pos.x, g.pos.y + ambles[di].x, g.pos.z, kuat); ambles[di].v -= 1.2 + kuat * 2.2; puncak = 0; }
      if (tinggi > 1.3 && (jejak += dt) > 0.035) { jejak = 0; partikel.jejak(g.pos.x, g.pos.y + tinggi + 1.2, g.pos.z + g.tubuh.maju); }
      ambles.forEach((a) => a.maju(0, dt)); partikel.gambar(dt);
    }
    tinggiDulu = tinggi;
    // di halaman awal hanya pulau rumah yang terlihat, supaya judulnya tidak tertabrak pulau lain di layar lebar
    pulau.forEach((p, i) => { const mau = g.mode === 'awal' && p.t !== 'rumah' ? 0 : 1; besar[i] += (mau - besar[i]) * Math.min(1, g.tanpaGerak ? 1 : dt * 7); p.akar.visible = besar[i] > 0.02; p.akar.scale.setScalar(Math.max(0.02, besar[i])); p.akar.position.y = letak(p.t, g.u)[1] + ayun(i); if (!g.tanpaGerak) p.gerak(t); });
    letakAwan.forEach((a, i) => { if (!g.tanpaGerak && (a.x += a.v * dt) > 26) a.x = -26; awan.setMatrixAt(i, mat.makeScale(a.s * a.balik, a.s, 1).setPosition(a.x, a.y, a.z)); });
    awan.instanceMatrix.needsUpdate = true;
    const melayang = ayun(di);
    momo.gambar(g, t, dt, melayang);
    if (bayangan) { const k = 1 / (1 + g.tubuh.lompat * 0.6); bayangan.position.set(g.pos.x, g.pos.y + melayang + 0.03, g.pos.z); bayangan.scale.setScalar(k); bayangan.visible = g.tubuh.lompat < 1.5; }
    M.position.set(g.pos.x - 5, g.pos.y + 11, g.pos.z + 8); M.target.position.set(g.pos.x, g.pos.y, g.pos.z);
    if (indah && (genap = !genap)) R.shadowMap.needsUpdate = true; // bayangan cukup diperbarui selang-seling
    kamera(); if (!import.meta.env.DEV || !(window as unknown as { __beku?: boolean }).__beku) R.render(S, K); // __beku: menahan gambar saat pengujian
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
      S.traverse((o) => { if (o instanceof Mesh) { o.geometry.dispose(); ([] as Material[]).concat(o.material).forEach((m) => { (m as MeshBasicMaterial).map?.dispose(); m.dispose(); }); } });
      derau.dispose(); (S.environment as Texture | null)?.dispose();
      R.dispose(); R.forceContextLoss();
    }
  };
  await napas(); P.ukur();
  if (R.extensions.has('KHR_parallel_shader_compile')) await R.compileAsync(S, K).catch(() => { /* disusun saat pertama digambar */ }); else R.compile(S, K);
  P.ukur(); wadah.append(kanvas); dulu = performance.now();
  if (import.meta.env.DEV) Object.assign(window, { __info: () => ({ ...R.info.render }), __gerak: g });
  id = requestAnimationFrame(bingkai);
  return P;
}
