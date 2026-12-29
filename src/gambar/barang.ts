// Barang lemari versi SVG, digambar di atas Momo 2D (kotak 200 x 224). Dipakai juga sebagai ikon.
import type { IdBarang } from '../data/lemari';

const badan = 'M45 152C62 128 138 128 155 152c12 38 4 60-55 62-59-2-67-24-55-62z';
export const BARANG_SVG: Record<IdBarang, { isi: string; kotak: string }> = {
  caping: { kotak: '20 -22 160 90', isi: '<path d="M26 50Q70 22 100-12q30 34 74 62-74 20-148 0z" fill="#e3bf7a"/><path d="M52 38q48 13 96 0M74 19q26 8 52 0" stroke="#c08f45" stroke-width="4" fill="none"/><circle cx="100" cy="-11" r="5" fill="#8a5a2a"/>' },
  koboi: { kotak: '22 -28 156 96', isi: '<path d="M64 46C60-14 82-28 100-12 118-28 140-14 136 46z" fill="#a5672f"/><path d="M100-10v20" stroke="#7d4a1e" stroke-width="5" stroke-linecap="round"/><path d="M63 28q37 12 74 0l1 18H62z" fill="#d3312f"/><path d="M28 22c8 24 40 22 72 22s64 2 72-22c4 44-34 42-72 42S24 66 28 22z" fill="#b87838"/><path d="M34 40c16 18 116 18 132 0" stroke="#8a5525" stroke-width="3" fill="none" stroke-linecap="round"/>' },
  wisuda: { kotak: '24 -16 152 84', isi: '<path d="M62 30h76v22q-38-12-76 0z" fill="#1d2747"/><path d="M100-12 172 16l-72 28L28 16z" fill="#26335c"/><path d="M100 16l56 6v26" stroke="#ffc928" stroke-width="4" fill="none"/><path d="M151 46h10l3 16h-16z" fill="#ffc928"/><circle cx="100" cy="16" r="5" fill="#ffc928"/>' },
  mahkota: { kotak: '54 -20 92 60', isi: '<path d="M70 30 64-4l19 14L100-14l17 24 19-14-6 34q-30-10-60 0z" fill="#ffc928" stroke="#d98a00" stroke-width="2"/><g fill="#e8436a"><circle cx="82" cy="20" r="3.5"/><circle cx="100" cy="17" r="3.5"/><circle cx="118" cy="20" r="3.5"/></g>' },
  kaus: { kotak: '30 126 140 94', isi: `<path d="${badan}" fill="#e23b3b"/><path d="M43 160q57 22 114 0M41 180q59 22 118 0M52 199q48 14 96 0" stroke="#fff" stroke-width="10" fill="none"/>` },
  kotak: { kotak: '30 126 140 94', isi: `<path d="${badan}" fill="#f2f6ff"/><g stroke="#2f6fd6" stroke-opacity=".6" stroke-width="10" fill="none"><path d="M56 148q-6 26 2 50M78 137q-3 36 1 74M122 137q3 36-1 74M144 148q6 26-2 50"/><path d="M45 158q55 20 110 0M42 180q58 20 116 0M54 201q46 12 92 0"/></g><path d="M100 134v80" stroke="#1f4c9c" stroke-width="3"/><g fill="#fff" stroke="#1f4c9c" stroke-width="2"><circle cx="100" cy="150" r="4"/><circle cx="100" cy="171" r="4"/><circle cx="100" cy="192" r="4"/></g>` },
  jubah: { kotak: '2 112 196 112', isi: '<path d="M56 122h88q28 44 44 92-20-8-34 2-26-10-54 0-28-10-54 0-14-10-34-2 16-48 44-92z" fill="#d3312f"/><path d="M66 134 48 206M134 134l18 72" stroke="#a81f22" stroke-width="5" stroke-linecap="round"/>' },
  bulat: { kotak: '36 52 128 60', isi: `<g fill="#ffffff55" stroke="#2a1a5e" stroke-width="6"><circle cx="68" cy="82" r="24"/><circle cx="132" cy="82" r="24"/><path d="M92 80q8-6 16 0"/></g>` },
  hitam: { kotak: '36 48 128 66', isi: '<path d="M42 64h116" stroke="#141b2e" stroke-width="7"/><path d="M42 64h52q2 40-26 40T42 64zM106 64h52q2 40-26 40t-26-40z" fill="#141b2e"/><path d="m56 74-4 13M120 74l-4 13" stroke="#8fa3c9" stroke-width="4" stroke-linecap="round"/>' }
};
export const ikonBarang = (id: IdBarang): string => `<svg viewBox="${BARANG_SVG[id].kotak}" aria-hidden="true">${BARANG_SVG[id].isi}</svg>`;
export const lapisBarang = (...ids: IdBarang[]): string => ids.map((i) => `<g class="br br-${i}">${BARANG_SVG[i].isi}</g>`).join('');
