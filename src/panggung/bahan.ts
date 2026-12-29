// Bahan dan cahaya. Satu bahan untuk semua benda: jenis permukaannya (rumput, batu, kayu, logam, kain) ditentukan angka "zat" di tiap titik sudut.
import { BackSide, BufferAttribute, Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PMREMGenerator, RepeatWrapping, RGBAFormat, Scene, SphereGeometry, type Texture, type WebGLRenderer } from 'three';
import { hash } from './adonan';

export const ZAT = { polos: 0, tanah: 1, batu: 2, kayu: 3, daun: 4, logam: 5, plester: 6, genteng: 7, bata: 8, bataBulat: 9, kain: 10, kilap: 11, kaca: 12, lurik: 13, lurikLengan: 14, kaus: 15, batik: 16, anyaman: 17, beludru: 18 } as const;

/** Tekstur derau yang bisa diulang tanpa sambungan */
export function buatDerau(n = 128): DataTexture {
  const d = new Uint8Array(n * n * 4);
  const nilai = (x: number, y: number, f: number, s: number) => {
    const u = (x / n) * f, v = (y / n) * f, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b), h = (k: number, l: number) => hash(((k % f) + f) % f, ((l % f) + f) % f, s);
    return (h(i, j) * (1 - p) + h(i + 1, j) * p) * (1 - q) + (h(i, j + 1) * (1 - p) + h(i + 1, j + 1) * p) * q;
  };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = (y * n + x) * 4;
    d[k] = 255 * (nilai(x, y, 4, 1) * 0.55 + nilai(x, y, 8, 2) * 0.28 + nilai(x, y, 16, 3) * 0.17);
    d[k + 1] = 255 * (nilai(x, y, 16, 4) * 0.5 + nilai(x, y, 32, 5) * 0.3 + nilai(x, y, 64, 6) * 0.2);
    d[k + 2] = 255 * hash(x, y, 7);
    d[k + 3] = 255 * (1 - Math.abs(nilai(x, y, 5, 8) * 2 - 1)); // garis retakan
  }
  const t = new DataTexture(d, n, n, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

/** Langit kecil untuk pantulan cahaya di mata, logam, dan kaca */
export function buatPantulan(R: WebGLRenderer): Texture {
  const s = new Scene(), g = new SphereGeometry(10, 32, 24), p = g.attributes.position, c = new Float32Array(p.count * 3), w = new Color(), a = new Color(0x3f9fe0), b = new Color(0xeaf5ff), d = new Color(0x6d9a4c);
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10; if (y > 0) w.copy(b).lerp(a, Math.min(1, y * 1.5)); else w.copy(b).lerp(d, Math.min(1, -y * 5)); c.set([w.r, w.g, w.b], i * 3); }
  g.setAttribute('color', new BufferAttribute(c, 3)); s.add(new Mesh(g, new MeshBasicMaterial({ vertexColors: true, side: BackSide })));
  const m = new Mesh(new SphereGeometry(1.5, 12, 10), new MeshBasicMaterial({ color: new Color(1, 0.94, 0.82).multiplyScalar(26) })); m.position.set(-4, 7, 5); s.add(m);
  const P = new PMREMGenerator(R), t = P.fromScene(s, 0.03).texture; P.dispose();
  s.traverse((o) => { if (o instanceof Mesh) { o.geometry.dispose(); (o.material as MeshBasicMaterial).dispose(); } });
  return t;
}

const TRI = (indah: boolean) => `
uniform sampler2D uDerau;
${indah ? `vec4 tri(vec3 p, vec3 n) { vec3 w = abs(n); w *= w; w *= w; w /= (w.x + w.y + w.z + 1e-4); return texture2D(uDerau, p.zy) * w.x + texture2D(uDerau, p.xz) * w.y + texture2D(uDerau, p.xy) * w.z; }` : `
vec4 tri(vec3 p, vec3 n) { vec3 w = abs(n); return texture2D(uDerau, w.y > max(w.x, w.z) ? p.xz : w.x > w.z ? p.zy : p.xy); }`}`;

/** indah: pantulan langit dan benjolan permukaan dihitung per piksel. Selain itu cahaya sederhana, dengan kilau logam dan kaca yang ditiru. */
export function buatBahan(derau: Texture, waktu: { value: number }, indah: boolean): MeshStandardMaterial | MeshLambertMaterial {
  const m = indah ? new MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, envMapIntensity: 0.55 }) : new MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (s) => {
    s.uniforms.uDerau = { value: derau }; s.uniforms.uT = waktu;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float zat; uniform float uT; varying float vZat; varying vec3 vL; varying vec3 vNL;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vZat = zat; vL = position; vNL = normal;
        if (abs(zat - 4.0) < 0.5) transformed += vec3(sin(uT * 1.7 + position.x * 3.0 + position.y * 2.0), 0.0, cos(uT * 1.3 + position.z * 3.0)) * 0.018 * max(0.0, position.y - 0.5);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vZat; varying vec3 vL; varying vec3 vNL; float gTinggi = 0.0; float gRata = 0.0; float gLogam = 0.0;${TRI(indah)}
      float garis(float x, float l) { return smoothstep(0.0, l, x) * (1.0 - smoothstep(1.0 - l, 1.0, x)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      {
        int z = int(vZat + 0.5); vec3 n = normalize(vNL), p = vL, c = diffuseColor.rgb; vec4 a = tri(p * 0.23, n), b = tri(p * 1.1, n); gRata = 0.82; float t = b.g;
        if (z == 1) { c *= 0.62 + a.r * 0.55 + (b.g - 0.5) * 0.5; c = mix(c, c * vec3(1.25, 1.1, 0.55), smoothstep(0.55, 0.8, a.g) * 0.5); gRata = 1.0; t = b.g * 1.6; }
        else if (z == 2) { float s = sin(p.y * 7.0 + a.r * 9.0) * 0.5 + 0.5; c *= mix(0.62, 1.18, s) * (0.7 + b.g * 0.6); c = mix(c, vec3(dot(c, vec3(0.33))) * vec3(1.05, 1.0, 0.95), a.g * 0.55); float r = smoothstep(0.90, 1.0, tri(p * 0.42, n).a); c *= 1.0 - r * 0.45; t = b.g * 1.8 + s * 0.6 - r * 1.6; gRata = 0.95; }
        else if (z == 3) { vec4 k = tri(p * vec3(2.6, 0.16, 2.6), n); c *= 0.62 + k.g * 0.75; t = k.g * 1.4; gRata = 0.78; }
        else if (z == 4) { c *= 0.75 + b.b * 0.5; gRata = 0.6; t = 0.0; }
        else if (z == 5) { gRata = 0.24 + b.g * 0.16; gLogam = 0.88; t = b.g * 0.25; }
        else if (z == 6) { c *= 0.88 + a.g * 0.2 - smoothstep(0.5, 0.0, p.y) * 0.16 * a.r; t = b.g * 0.35; gRata = 0.95; }
        else if (z == 7) { float y = p.y * 9.5, br = floor(y), x = (abs(n.x) > abs(n.z) ? p.z : p.x) * 6.5 + mod(br, 2.0) * 0.5, f = fract(y), g = fract(x); float h = 1.0 - f; c *= (0.72 + texture2D(uDerau, vec2(floor(x), br) * 0.137).b * 0.42) * (0.55 + 0.45 * smoothstep(0.0, 0.22, f)) * (0.75 + 0.25 * garis(g, 0.12)); t = h * 1.6 + sin(g * 3.1416) * 1.4 + b.g * 0.4; gRata = 0.75; }
        else if (z == 8 || z == 9) { float x = z == 8 ? dot(p, normalize(vec3(n.z, 0.0, -n.x) + 1e-4)) * 3.4 : atan(n.x, n.z) * 1.6, y = p.y * 6.4, br = floor(y); x += mod(br, 2.0) * 0.5; float d = garis(fract(x), 0.07) * garis(fract(y), 0.13) * step(abs(n.y), 0.7); c *= (0.8 + texture2D(uDerau, vec2(floor(x), br) * 0.093).b * 0.36) * (0.8 + b.g * 0.4); c = mix(c * 0.55, c, d); t = d * 1.5 + b.g * 0.8; gRata = 0.93; }
        else if (z == 11) { gRata = 0.34 + b.g * 0.12; t = 0.0; }
        else if (z == 12) { gRata = 0.05; gLogam = 0.55; t = 0.0; }
        else if (z == 18) { c *= 0.86 + b.g * 0.28; gRata = 1.0; t = b.g * 0.7; }
        else if (z >= 10) {
          float s = atan(p.x, p.z / 0.92), w = sin(p.y * 260.0) * sin(s * 230.0) * 0.5 + 0.5; gRata = 0.92; t = b.g * 0.5 + w * 0.12;
          if (z == 13 || z == 14) { float k = s * (z == 13 ? 9.0 : 2.6), f = fract(k); c = vec3(0.055, 0.024, 0.012); c = mix(c, vec3(0.17, 0.075, 0.03), step(0.32, f) * step(f, 0.78)); c = mix(c, vec3(0.72, 0.53, 0.26), step(0.5, f) * step(f, 0.565) + step(0.9, f) * step(f, 0.94)); }
          else if (z == 15) { float f = fract(p.y / 0.3 + 0.12); c = mix(vec3(0.72, 0.035, 0.04), vec3(0.93, 0.9, 0.85), smoothstep(0.5, 0.52, f) * (1.0 - smoothstep(0.96, 0.98, f))); }
          else if (z == 16) { vec2 q = vec2(s * 3.82, acos(clamp(normalize(p).y, -1.0, 1.0)) * 4.6), f = fract(q) - 0.5; vec2 e = vec2(abs(f.x) + abs(f.y), abs(f.x) - abs(f.y)); float k = smoothstep(0.34, 0.30, length(vec2(e.x - 0.40, e.y) * vec2(1.0, 2.0))); float ti = smoothstep(0.07, 0.05, length(f)) + smoothstep(0.05, 0.03, abs(length(vec2(e.x - 0.40, e.y) * vec2(1.0, 2.0)) - 0.17)); c = mix(vec3(0.06, 0.02, 0.01), vec3(0.62, 0.36, 0.10), k); c = mix(c, vec3(0.06, 0.02, 0.01), min(1.0, ti) * k); }
          else if (z == 17) { float r = length(p.xz), u = fract(s * 9.55), v = fract(r * 11.0 + step(0.5, u) * 0.5); c *= 0.62 + 0.5 * sin(v * 3.1416) + (b.g - 0.5) * 0.3; t = sin(v * 3.1416) * 1.2; }
          c *= 0.9 + b.g * 0.2;
        }
        diffuseColor.rgb = c; gTinggi = t;
      }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRata;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gLogam;');
    if (!indah) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      if (gRata < 0.5) {
        vec3 lh = normalize(vViewPosition), pt = reflect(-lh, normal); float at = smoothstep(-0.25, 0.55, pt.y), ki = pow(max(0.0, dot(pt, vec3(-0.36, 0.75, 0.55))), 28.0), fr = 0.04 + 0.5 * pow(1.0 - saturate(dot(normal, lh)), 4.0);
        vec3 langit = mix(vec3(0.16, 0.2, 0.1), vec3(0.62, 0.82, 1.05), at) + vec3(2.6, 2.3, 1.8) * ki;
        outgoingLight = mix(outgoingLight + langit * fr, diffuseColor.rgb * (langit * 1.35 + 0.12), gLogam);
      }
      #include <opaque_fragment>`);
    if (indah) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 q = -vViewPosition, dx = dFdx(q), dy = dFdy(q), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1), e = 0.028; vec3 g = sign(det) * (dFdx(gTinggi) * e * r1 + dFdy(gTinggi) * e * r2); normal = normalize(abs(det) * normal - g); }`);
  };
  m.customProgramCacheKey = () => 'dunia' + indah;
  return m;
}
