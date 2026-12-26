// Barang lemari versi SVG, digambar di atas Momo 2D (kotak 200 x 224). Dipakai juga sebagai ikon.
import type { IdBarang } from '../data/lemari';

const badan = 'M27 122C52 150 148 150 173 122c4 40-10 84-73 84S23 162 27 122z';
export const BARANG_SVG: Record<IdBarang, { isi: string; kotak: string }> = {
  caping: { kotak: '20 -22 160 90', isi: '<path d="M26 50Q70 22 100-12q30 34 74 62-74 20-148 0z" fill="#e3bf7a"/><path d="M52 38q48 13 96 0M74 19q26 8 52 0" stroke="#c08f45" stroke-width="4" fill="none"/><circle cx="100" cy="-11" r="5" fill="#8a5a2a"/>' },
  blangkon: { kotak: '40 -4 120 68', isi: '<circle cx="152" cy="42" r="10" fill="#4a2a18"/><path d="M50 50c0-34 22-48 50-48s50 14 50 48q-50-14-100 0z" fill="#4a2a18"/><g fill="#d9a441"><circle cx="72" cy="28" r="4"/><circle cx="90" cy="16" r="4"/><circle cx="110" cy="16" r="4"/><circle cx="128" cy="28" r="4"/><circle cx="82" cy="36" r="4"/><circle cx="118" cy="36" r="4"/></g><path d="M50 50q50-16 100 0" stroke="#2b170d" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M95 24h10v18H95z" fill="#d9a441"/>' },
  wisuda: { kotak: '24 -16 152 84', isi: '<path d="M62 30h76v22q-38-12-76 0z" fill="#1d2747"/><path d="M100-12 172 16l-72 28L28 16z" fill="#26335c"/><path d="M100 16l56 6v26" stroke="#ffc928" stroke-width="4" fill="none"/><path d="M151 46h10l3 16h-16z" fill="#ffc928"/><circle cx="100" cy="16" r="5" fill="#ffc928"/>' },
  mahkota: { kotak: '54 -20 92 60', isi: '<path d="M70 30 64-4l19 14L100-14l17 24 19-14-6 34q-30-10-60 0z" fill="#ffc928" stroke="#d98a00" stroke-width="2"/><g fill="#e8436a"><circle cx="82" cy="20" r="3.5"/><circle cx="100" cy="17" r="3.5"/><circle cx="118" cy="20" r="3.5"/></g>' },
  kaus: { kotak: '14 104 172 112', isi: `<path d="${badan}" fill="#e23b3b"/><path d="M27 146q73 32 146 0M32 170q68 30 136 0M50 192q50 18 100 0" stroke="#fff" stroke-width="10" fill="none"/>` },
  lurik: { kotak: '14 104 172 112', isi: `<path d="${badan}" fill="#5a3a22"/><path d="M40 134q-3 32 8 56M58 140q-2 34 6 60M76 143v62M124 143v62M142 140q2 34-6 60M160 134q3 32-8 56" stroke="#e0c48a" stroke-width="4" fill="none"/><path d="M100 144v62" stroke="#2b1b12" stroke-width="3"/><g fill="#ffd77a"><circle cx="100" cy="156" r="4"/><circle cx="100" cy="174" r="4"/><circle cx="100" cy="192" r="4"/></g>` },
  jubah: { kotak: '-8 54 216 168', isi: '<path d="M38 70h124q20 70 38 136-26-10-44 2-28-12-56 0-28-12-56 0-18-12-44-2Q18 140 38 70z" fill="#d3312f"/><path d="M60 80 44 200M140 80l16 120" stroke="#a81f22" stroke-width="5" stroke-linecap="round"/>' },
  bulat: { kotak: '44 62 112 60', isi: `<g fill="#ffffff55" stroke="#2a1a5e" stroke-width="6"><circle cx="78" cy="92" r="23"/><circle cx="122" cy="92" r="23"/></g>` },
  hitam: { kotak: '44 62 112 60', isi: '<path d="M52 80h96" stroke="#141b2e" stroke-width="7"/><path d="M52 80h46q2 34-22 34T52 80zM102 80h46q0 34-24 34t-22-34z" fill="#141b2e"/><path d="m64 88-4 12M114 88l-4 12" stroke="#8fa3c9" stroke-width="4" stroke-linecap="round"/>' }
};
export const ikonBarang = (id: IdBarang): string => `<svg viewBox="${BARANG_SVG[id].kotak}" aria-hidden="true">${BARANG_SVG[id].isi}</svg>`;
export const lapisBarang = (...ids: IdBarang[]): string => ids.map((i) => `<g class="br br-${i}">${BARANG_SVG[i].isi}</g>`).join('');
