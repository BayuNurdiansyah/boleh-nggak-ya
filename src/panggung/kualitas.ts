// Memilih tingkat grafis yang cocok untuk perangkat.
import type { Grafis } from '../inti/simpanan';
export type Tingkat = 'indah' | 'ringan' | '2d';

/** Kartu grafis yang sanggup tampilan penuh. Grafis bawaan prosesor (Intel, AMD APU, Mali) memakai yang ringan. */
const KUAT = /nvidia|geforce|quadro|radeon (rx|pro)|apple|adreno \(tm\) [78]\d\d|intel.*arc/i;

function kartuGrafis(): { ada: boolean; lunak: boolean; kuat: boolean } {
  try {
    const c = document.createElement('canvas');
    const gl = (c.getContext('webgl2') ?? c.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return { ada: false, lunak: false, kuat: false };
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const nama = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { ada: true, lunak: /swiftshader|llvmpipe|software|basic render/i.test(nama), kuat: KUAT.test(nama) };
  } catch { return { ada: false, lunak: false, kuat: false }; }
}

// Tingkat yang ternyata terlalu berat diingat seminggu, supaya tidak tersendat lagi tiap kali dibuka
// (angka 2: catatan dari versi lama yang lebih berat tidak dipakai lagi)
const KUNCI = 'boleh-nggak-ya-tingkat-2', SEMINGGU = 6048e5;
export function ingatTingkat(t: Tingkat): void { try { localStorage.setItem(KUNCI, `${t} ${Date.now()}`); } catch { /* mode privat */ } }
function batasTingkat(t: Tingkat): Tingkat {
  try { const [n, w] = (localStorage.getItem(KUNCI) ?? '').split(' '); if (Date.now() - Number(w) < SEMINGGU && (n === '2d' || (n === 'ringan' && t === 'indah'))) return n; } catch { /* mode privat */ }
  return t;
}

export function pilihTingkat(pilihan: Grafis): Tingkat {
  if (pilihan === '2d') return '2d';
  const gpu = kartuGrafis();
  if (!gpu.ada) return '2d';
  if (pilihan !== 'auto') return pilihan;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const ram = nav.deviceMemory ?? 8, inti = navigator.hardwareConcurrency || 4;
  if (gpu.lunak || ram <= 1 || nav.connection?.saveData) return '2d';
  return batasTingkat(gpu.kuat && ram > 4 && inti > 3 ? 'indah' : 'ringan');
}
export const turunkan = (t: Tingkat): Tingkat => (t === 'indah' ? 'ringan' : '2d');
