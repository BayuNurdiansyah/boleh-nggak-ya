const T = '#17304f';
const s = (isi: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${isi}</svg>`;
export const hati = (penuh: boolean) => s(`<path d="M12 21C3 14 1 10 1 7a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 3-2 7-11 14z" fill="${penuh ? '#d3312f' : '#17304f'}" fill-opacity="${penuh ? 1 : 0.33}" stroke="#fff" stroke-width="1.8"/>`);
export const bintang = (penuh: boolean) => s(`<path d="m12 1.5 3.2 6.8 7.3.9-5.4 5 1.4 7.3-6.5-3.6-6.5 3.6 1.4-7.3-5.4-5 7.3-.9z" fill="${penuh ? '#ffc21a' : '#dfe6ee'}" stroke="${penuh ? '#d98a00' : '#b9c5d3'}" stroke-width="1.3" stroke-linejoin="round"/>`);
export const tigaBintang = (n: number) => [1, 2, 3].map((i) => bintang(i <= n)).join('');
export const CENTANG = s('<path d="m4 13 5 5L20 6" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
export const SILANG = s('<path d="m5 5 14 14M19 5 5 19" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>');
export const KEMBALI = s(`<path d="M14 5 7 12l7 7" stroke="${T}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
export const bunyi = (nyala: boolean) => s(`<path d="M3 9v6h4l6 5V4L7 9z" fill="${T}"/>${nyala ? `<path d="M16 9q3 3 0 6M18.5 6q6 6 0 12" stroke="${T}" stroke-width="2" fill="none" stroke-linecap="round"/>` : '<path d="m16 9 6 6m0-6-6 6" stroke="#d3312f" stroke-width="2.5" stroke-linecap="round"/>'}`);
