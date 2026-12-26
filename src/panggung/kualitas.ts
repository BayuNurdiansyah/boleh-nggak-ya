// Memilih tingkat grafis yang cocok untuk perangkat.
import type { Grafis } from '../inti/simpanan';
export type Tingkat = 'indah' | 'ringan' | '2d';

function kartuGrafis(): { ada: boolean; lunak: boolean } {
  try {
    const c = document.createElement('canvas');
    const gl = (c.getContext('webgl2') ?? c.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return { ada: false, lunak: false };
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const nama = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { ada: true, lunak: /swiftshader|llvmpipe|software|basic render/i.test(nama) };
  } catch { return { ada: false, lunak: false }; }
}

export function pilihTingkat(pilihan: Grafis): Tingkat {
  if (pilihan === '2d') return '2d';
  const gpu = kartuGrafis();
  if (!gpu.ada) return '2d';
  if (pilihan !== 'auto') return pilihan;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const ram = nav.deviceMemory ?? 8, inti = navigator.hardwareConcurrency || 4;
  if (gpu.lunak || ram <= 1 || nav.connection?.saveData) return '2d';
  if (ram <= 4 || inti <= 4 || matchMedia('(pointer:coarse)').matches) return 'ringan';
  return 'indah';
}
export const turunkan = (t: Tingkat): Tingkat => (t === 'indah' ? 'ringan' : '2d');
