// Bulu kucing: beberapa lapis kulit tipis yang makin ke luar makin jarang, satu draw call per bagian badan.
// Hemat: cahaya dihitung di titik sudut, dan lapis terluar digambar lebih dulu supaya lapis di bawahnya tidak dihitung ulang.
import { BoxGeometry, BufferAttribute, Color, DataTexture, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter, LinearMipmapLinearFilter, Mesh, RepeatWrapping, RGBAFormat, ShaderMaterial, Vector3, type BufferGeometry, type Texture } from 'three';
import { hash } from './adonan';

/** R: tinggi helai, G: terang gelap tiap helai */
export function teksturHelai(n = 128, sel = 29): DataTexture {
  const d = new Uint8Array(n * n * 4), k = sel / n, benih = Float32Array.from({ length: sel * sel * 4 }, (_, i) => hash(Math.floor(i / 4) % sel, Math.floor(i / 4 / sel), (i % 4) + 1));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x * k, v = y * k, i = Math.floor(u), j = Math.floor(v); let t = 0, w = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const q = (((j + b + sel) % sel) * sel + ((i + a + sel) % sel)) * 4, dx = i + a + 0.15 + benih[q] * 0.7 - u, dy = j + b + 0.15 + benih[q + 1] * 0.7 - v, h = (0.5 + 0.5 * benih[q + 2]) * (1 - (dx * dx + dy * dy) / 0.52);
      if (h > t) { t = h; w = benih[q + 3]; }
    }
    const o = (y * n + x) * 4; d[o] = t * 255; d[o + 1] = w * 255; d[o + 3] = 255;
  }
  const t = new DataTexture(d, n, n, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

/** Bola dari kubus supaya bulu di puncak kepala tidak mengerucut. f mengubah arah menjadi titik di permukaan. */
export function bolaKubus(sisi: number, f: (d: Vector3) => Vector3, panjang: (p: Vector3, n: Vector3) => number = () => 1): BufferGeometry {
  const g = new BoxGeometry(2, 2, 2, sisi, sisi, sisi), p = g.attributes.position, n = g.attributes.normal, l = new Float32Array(p.count * 2), d = new Vector3(), a = new Vector3(), b = new Vector3(), t = new Vector3(), s = (x: number) => Math.tan((x * Math.PI) / 4);
  for (let i = 0; i < p.count; i++) {
    d.set(s(p.getX(i)), s(p.getY(i)), s(p.getZ(i))).normalize();
    a.set(0, 1, 0); if (Math.abs(d.y) > 0.9) a.set(1, 0, 0); a.cross(d).normalize(); b.crossVectors(d, a);
    const pusat = f(d), da = f(t.copy(d).addScaledVector(a, 0.02).normalize()).sub(pusat), db = f(t.copy(d).addScaledVector(b, 0.02).normalize()).sub(pusat);
    const m = da.cross(db).normalize(); if (m.dot(d) < 0) m.negate();
    p.setXYZ(i, pusat.x, pusat.y, pusat.z); n.setXYZ(i, m.x, m.y, m.z); l[i * 2] = panjang(pusat, m);
  }
  g.setAttribute('pjg', new BufferAttribute(l, 2)); return g; // pjg.x: panjang bulu, pjg.y: letak sepanjang ekor
}

export const BAGIAN = { KEPALA: 0, BADAN: 1, LENGAN: 2, EKOR: 3, TELINGA: 4, KAKI: 5 } as const;
export type Bagian = keyof typeof BAGIAN;
export interface UniformBulu { uT: { value: number }; uGaya: { value: Vector3 }; uBaju: { value: number }; uHelai: { value: Texture } }

const W = (h: number) => { const c = new Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
const TITIK = `
attribute float aU; attribute vec2 pjg; uniform float uPjg, uUlang, uT; uniform vec3 uGaya; uniform int uBagian;
varying float vU, vPjg, vS, vTepi; varying vec3 vP, vNo, vCahaya; varying vec2 vUb;
void main() {
  vU = aU; vP = position; vNo = normal; vUb = uv * uUlang; vPjg = pjg.x; vS = pjg.y;
  float l = uPjg * pjg.x; vec3 q = position + normal * l * aU + (uGaya + vec3(sin(uT * 1.9 + position.y * 4.0) * 0.08, -0.5, 0.0)) * l * aU * aU;
  if (uBagian == 3) q += vec3(sin(uT * 1.5 - vS * 2.6) * 0.34, cos(uT * 1.1 - vS * 2.0) * 0.07, 0.0) * vS * vS;
  vec4 w = modelMatrix * vec4(q, 1.0); vec3 n = normalize(mat3(modelMatrix) * normal);
  vCahaya = mix(vec3(0.27, 0.27, 0.2), vec3(0.62, 0.68, 0.76), n.y * 0.5 + 0.5) + vec3(1.42, 1.16, 0.84) * clamp((dot(n, vec3(-0.345, 0.759, 0.552)) + 0.22) / 1.22, 0.0, 1.0);
  vTepi = pow(1.0 - clamp(dot(n, normalize(cameraPosition - w.xyz)), 0.0, 1.0), 3.0) * aU;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const WARNA = `
uniform sampler2D uHelai; uniform float uBaju; uniform int uBagian;
varying float vU, vPjg, vS, vTepi; varying vec3 vP, vNo, vCahaya; varying vec2 vUb;
float belang(float x) { return smoothstep(0.42, 0.66, abs(fract(x) - 0.5) * 2.0); }
void main() {
  vec2 h = texture2D(uHelai, vUb, -0.7).rg; if (h.r < vU) discard;
  if (uBaju > 0.5 && ((uBagian == 1 && vU > 0.25 && vP.y > -0.70) || (uBagian == 2 && vU > 0.2 && vP.y > -0.34))) discard;
  vec3 p = vP; float r = h.g - 0.5, g = 0.0, u = 0.0, muda = 0.0, gelap = 1.0, ax = abs(p.x);
  if (uBagian == 0) { // huruf M di dahi, garis di pipi, moncong dan dagu putih
    g = belang(p.x * (4.3 - p.z * 0.9) + 0.5 + r * 0.05) * smoothstep(0.26, 0.42, p.y - ax * 0.25) * step(ax, 0.58);
    g = max(g, belang((p.y + ax * 0.55 - p.z * 0.25) * 8.4) * smoothstep(0.60, 0.74, ax) * smoothstep(0.75, 0.3, p.y));
    g = max(g, belang(p.y * 8.0) * smoothstep(-0.1, -0.45, p.z) * smoothstep(-0.5, 0.0, p.y));
    u = smoothstep(1.12, 0.82, length(vec2(p.x / 0.44, (p.y + 0.34) / 0.31)) + r * 0.18) * smoothstep(0.1, 0.35, p.z);
    u = max(u, smoothstep(0.17, 0.05, ax + r * 0.05) * smoothstep(0.42, 0.05, p.y) * step(0.3, p.z) * 0.9);
    u = max(u, smoothstep(0.42, 0.30, length(vec2(ax - 0.36, (p.y - 0.08) * 1.05))) * step(0.2, p.z) * 0.55);
  } else if (uBagian == 1) {
    g = belang((p.y + p.x * p.z * 0.16) * 5.6) * smoothstep(0.35, -0.25, p.z);
    g = max(g, belang((p.y - ax * 0.25) * 5.6) * smoothstep(0.46, 0.66, ax));
    gelap = mix(0.5, 1.0, smoothstep(0.86, 0.42, p.y));
    u = smoothstep(1.10, 0.84, length(vec2(p.x / 0.50, (p.y + 0.04) / 0.84)) + r * 0.16) * smoothstep(0.05, 0.3, p.z);
  } else if (uBagian == 2) { u = smoothstep(-0.50, -0.60, p.y + r * 0.06); g = belang(p.y * 6.6 + 0.1) * (1.0 - u); }
  else if (uBagian == 3) { u = smoothstep(0.84, 0.92, vS + r * 0.03); g = belang(vS * 7.0) * (1.0 - u); }
  else if (uBagian == 4) { g = smoothstep(0.30, 0.52, p.y) * 0.8; muda = smoothstep(0.15, 0.55, vNo.z) * smoothstep(0.94, 0.62, ax / (0.30 * (1.0 - p.y / 0.62) + 0.02)) * smoothstep(0.56, 0.40, p.y); }
  else u = 1.0;
  vec3 c = mix(${W(0xf28a1e)}, ${W(0xffa53d)}, clamp(vNo.y * 0.4 + 0.4, 0.0, 1.0));
  c = mix(c, ${W(0xb84a08)}, clamp(g, 0.0, 1.0) * 0.86); c = mix(c, ${W(0xfff2df)}, clamp(u, 0.0, 1.0)); c = mix(c, ${W(0xf2a093)}, muda);
  c *= mix(1.0, mix(0.42, 1.12, vU), min(1.0, vPjg * 1.4)) * gelap * (0.82 + h.g * 0.36);
  gl_FragColor = vec4(c * (vCahaya + vec3(1.0, 0.86, 0.66) * vTepi * 0.75), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function buatBulu(g0: BufferGeometry, bagian: Bagian, lapis: number, panjang: number, ulang: number, U: UniformBulu): Mesh {
  const g = new InstancedBufferGeometry(); g.index = g0.index; for (const k of ['position', 'normal', 'uv', 'pjg']) g.setAttribute(k, g0.getAttribute(k));
  g.setAttribute('aU', new InstancedBufferAttribute(Float32Array.from({ length: lapis }, (_, i) => 1 - i / (lapis - 1)), 1)); g.instanceCount = lapis;
  const m = new ShaderMaterial({ vertexShader: TITIK, fragmentShader: WARNA, uniforms: { ...U, uPjg: { value: panjang }, uUlang: { value: ulang * 2 }, uBagian: { value: BAGIAN[bagian] } } });
  const j = new Mesh(g, m); j.frustumCulled = false; return j;
}
