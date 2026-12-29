// Bulu kucing: beberapa puluh lapis kulit tipis yang makin ke luar makin jarang, digambar dalam satu draw call per bagian badan.
import { BufferAttribute, BufferGeometry, BoxGeometry, Color, DataTexture, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, MeshStandardMaterial, RepeatWrapping, RGBAFormat, Vector3, type Texture } from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { hash } from './adonan';

/** R: tinggi helai, G: terang gelap tiap helai */
export function teksturHelai(n = 256, sel = 58): DataTexture {
  const d = new Uint8Array(n * n * 4), k = sel / n, benih = Float32Array.from({ length: sel * sel * 4 }, (_, i) => hash(Math.floor(i / 4) % sel, Math.floor(i / 4 / sel), (i % 4) + 1));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x * k, v = y * k, i = Math.floor(u), j = Math.floor(v); let t = 0, w = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const q = (((j + b + sel) % sel) * sel + ((i + a + sel) % sel)) * 4, dx = i + a + 0.15 + benih[q] * 0.7 - u, dy = j + b + 0.15 + benih[q + 1] * 0.7 - v, h = (0.5 + 0.5 * benih[q + 2]) * (1 - (dx * dx + dy * dy) / 0.52);
      if (h > t) { t = h; w = benih[q + 3]; }
    }
    d.set([t * 255, w * 255, 0, 255], (y * n + x) * 4);
  }
  const t = new DataTexture(d, n, n, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

/** Bola dari kubus supaya bulu di puncak kepala tidak mengerucut. f mengubah arah menjadi titik di permukaan. */
export function bolaKubus(sisi: number, f: (d: Vector3) => Vector3, panjang: (p: Vector3, n: Vector3) => number = () => 1): BufferGeometry {
  const g = new BoxGeometry(2, 2, 2, sisi, sisi, sisi), p = g.attributes.position, n = g.attributes.normal, l = new Float32Array(p.count), d = new Vector3(), a = new Vector3(), b = new Vector3(), t = new Vector3(), s = (x: number) => Math.tan((x * Math.PI) / 4);
  for (let i = 0; i < p.count; i++) {
    d.set(s(p.getX(i)), s(p.getY(i)), s(p.getZ(i))).normalize();
    a.set(0, 1, 0); if (Math.abs(d.y) > 0.9) a.set(1, 0, 0); a.cross(d).normalize(); b.crossVectors(d, a);
    const pusat = f(d.clone()), da = f(t.copy(d).addScaledVector(a, 0.02).normalize().clone()).sub(pusat), db = f(t.copy(d).addScaledVector(b, 0.02).normalize().clone()).sub(pusat);
    const m = da.cross(db).normalize(); if (m.dot(d) < 0) m.negate();
    p.setXYZ(i, pusat.x, pusat.y, pusat.z); n.setXYZ(i, m.x, m.y, m.z); l[i] = panjang(pusat, m);
  }
  g.setAttribute('pjg', new BufferAttribute(l, 1)); return g;
}

export type Bagian = 'KEPALA' | 'BADAN' | 'LENGAN' | 'EKOR' | 'TELINGA' | 'KAKI';
export interface UniformBulu { uT: { value: number }; uGaya: { value: Vector3 }; uBaju: { value: number }; uHelai: { value: Texture } }

const W = (h: number) => { const c = new Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
const CORAK: Record<Bagian, string> = {
  // huruf M di dahi, garis di pipi, moncong dan dagu putih
  KEPALA: `float ax = abs(p.x); g = belang(p.x * (4.3 - p.z * 0.9) + 0.5 + r * 0.05) * smoothstep(0.26, 0.42, p.y - ax * 0.25) * step(ax, 0.58);
    g = max(g, belang((p.y + ax * 0.55 - p.z * 0.25) * 8.4) * smoothstep(0.60, 0.74, ax) * smoothstep(0.75, 0.3, p.y));
    g = max(g, belang(p.y * 8.0) * smoothstep(-0.1, -0.45, p.z) * smoothstep(-0.5, 0.0, p.y));
    float mo = length(vec2(p.x / 0.44, (p.y + 0.34) / 0.31)); u = smoothstep(1.12, 0.82, mo + r * 0.18) * smoothstep(0.1, 0.35, p.z);
    u = max(u, smoothstep(0.17, 0.05, ax + r * 0.05) * smoothstep(0.42, 0.05, p.y) * step(0.3, p.z) * 0.9);
    u = max(u, smoothstep(0.42, 0.30, length(vec2(ax - 0.36, (p.y - 0.08) * 1.05))) * step(0.2, p.z) * 0.55);`,
  BADAN: `g = belang((p.y + sin(atan(p.x, p.z) * 3.0) * 0.05) * 5.6) * smoothstep(0.35, -0.25, p.z);
    g = max(g, belang((p.y - abs(p.x) * 0.25) * 5.6) * smoothstep(0.46, 0.66, abs(p.x)));
    gelapkan = mix(0.5, 1.0, smoothstep(0.86, 0.42, p.y));
    u = smoothstep(1.10, 0.84, length(vec2(p.x / 0.50, (p.y + 0.04) / 0.84)) + r * 0.16) * smoothstep(0.05, 0.3, p.z);`,
  LENGAN: 'g = belang(p.y * 6.6 + 0.1); u = smoothstep(-0.50, -0.60, p.y + r * 0.06); g *= 1.0 - u;',
  EKOR: 'g = belang(vS * 7.0); u = smoothstep(0.84, 0.92, vS + r * 0.03); g *= 1.0 - u;',
  TELINGA: 'g = smoothstep(0.30, 0.52, p.y) * 0.8; float dl = smoothstep(0.15, 0.55, vNo.z) * smoothstep(0.94, 0.62, abs(p.x) / (0.30 * (1.0 - p.y / 0.62) + 0.02)) * smoothstep(0.56, 0.40, p.y); mudaan = dl;',
  KAKI: 'u = 1.0;'
};

export function buatBulu(g0: BufferGeometry, bagian: Bagian, lapis: number, panjang: number, ulang: number, U: UniformBulu): InstancedMesh {
  const g = g0.clone(), nilai = new Float32Array(lapis), m = new MeshStandardMaterial({ roughness: 0.78, metalness: 0, envMapIntensity: 0.5, transparent: true });
  m.defines = { ...m.defines, [bagian]: 1 };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, { uPjg: { value: panjang }, uUlang: { value: ulang } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute float aU; attribute float pjg; uniform float uPjg, uUlang, uT; uniform vec3 uGaya; varying float vU, vPjg; varying vec3 vP, vNo; varying vec2 vUb;
      #ifdef EKOR
        attribute float sepanjang; varying float vS;
      #endif`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vU = aU; vP = position; vNo = normal; vUb = uv * uUlang; vPjg = pjg;
      { float l = uPjg * pjg; transformed += normal * l * aU + (uGaya + vec3(sin(uT * 1.9 + position.y * 4.0) * 0.08, -0.5, 0.0)) * l * aU * aU; }
      #ifdef EKOR
        vS = sepanjang; transformed += vec3(sin(uT * 1.5 - sepanjang * 2.6) * 0.34, cos(uT * 1.1 - sepanjang * 2.0) * 0.07, 0.0) * sepanjang * sepanjang;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uHelai; uniform float uBaju; varying float vU, vPjg; varying vec3 vP, vNo; varying vec2 vUb;
      #ifdef EKOR
        varying float vS;
      #endif
      float belang(float x) { float f = abs(fract(x) - 0.5) * 2.0; return smoothstep(0.42, 0.66, f); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      {
        vec4 h = texture2D(uHelai, vUb, -0.7); float lembut = 0.05 + fwidth(h.r) * 0.35, a = vU < 0.001 ? 1.0 : smoothstep(vU - lembut, vU + lembut, h.r); if (a < 0.06) discard;
        #ifdef BADAN
          if (uBaju > 0.5 && vU > 0.25 && vP.y > -0.70) discard;
        #endif
        #ifdef LENGAN
          if (uBaju > 0.5 && vU > 0.2 && vP.y > -0.34) discard;
        #endif
        vec3 p = vP; float r = h.g - 0.5, g = 0.0, u = 0.0, mudaan = 0.0, gelapkan = 1.0;
        ${CORAK[bagian]}
        vec3 c = mix(${W(0xf28a1e)}, ${W(0xffa53d)}, clamp(vNo.y * 0.4 + 0.4, 0.0, 1.0));
        c = mix(c, ${W(0xb84a08)}, clamp(g, 0.0, 1.0) * 0.86); c = mix(c, ${W(0xfff2df)}, clamp(u, 0.0, 1.0)); c = mix(c, ${W(0xf2a093)}, mudaan);
        float dalam = mix(1.0, mix(0.42, 1.12, vU), min(1.0, vPjg * 1.4));
        diffuseColor.rgb = c * dalam * gelapkan * (0.82 + h.g * 0.36); diffuseColor.a = a;
      }`)
      .replace('#include <opaque_fragment>', `{ float tepi = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0); outgoingLight += diffuseColor.rgb * vec3(1.0, 0.86, 0.66) * tepi * 0.75 * vU; }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'bulu' + bagian;
  const jala = new InstancedMesh(g, m, lapis), satu = new Matrix4();
  for (let i = 0; i < lapis; i++) { nilai[i] = i / (lapis - 1); jala.setMatrixAt(i, satu); }
  g.setAttribute('aU', new InstancedBufferAttribute(nilai, 1)); jala.frustumCulled = false; return jala;
}
/** Kulit dasar untuk bayangan, dengan titik sudut yang disatukan */
export const kulit = (g: BufferGeometry) => { const k = g.clone(); k.deleteAttribute('pjg'); k.deleteAttribute('uv'); if (k.getAttribute('sepanjang')) k.deleteAttribute('sepanjang'); return mergeVertices(k); };
