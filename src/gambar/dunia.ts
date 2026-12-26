// Pulau dan Momo versi SVG untuk panggung 2D. 60 piksel = 1 satuan dunia, titik (0,0) = permukaan tengah pulau.
import type { Tempat } from '../panggung/kamera';
import { lapisBarang } from './barang';

const T = '#17304f';
const pohon = (x: number, s = 1) => `<g transform="translate(${x} 0) scale(${s})"><path d="M0 4v-50" stroke="#8a5230" stroke-width="13"/><circle cy="-70" r="36" fill="#43ad42"/><circle cx="-14" cy="-84" r="22" fill="#6fd05a"/></g>`;
const rumah = (x: number, w: string) => `<g transform="translate(${x} 0)"><path d="M-30-50h60V4h-60z" fill="#fff0d2"/><path d="M-42-46 0-90l42 44z" fill="${w}"/><path d="M-9 4v-28H9V4z" fill="#8a5230"/><path d="M14-38h11v11H14z" fill="#4cc3f0"/></g>`;
const koin = (x: number, y: number, r: number) => `<g class="koin"><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc928"/><circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="#f2a900"/></g>`;
const tanya = (x: number, y: number, s: number) => `<g transform="translate(${x} ${y}) rotate(-8)"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="6" fill="#ffd23f"/><text y="${s * 0.32}" font-size="${s * 0.86}" font-weight="800" text-anchor="middle" fill="${T}">?</text></g>`;
const HIAS: Record<Tempat, string> = {
  rumah: pohon(-98, 1.1) + rumah(98, '#e4573d'),
  teman: rumah(-96, '#ffb52e') + rumah(96, '#3f8fe6') + `<path d="M-140 4v-122M140 4v-122" stroke="#8a5230" stroke-width="6"/><path d="M-140-116Q0-76 140-116" stroke="${T}" stroke-width="2" fill="none"/>` + [-110, -66, -22, 22, 66, 110].map((x, i) => `<path d="M${x - 9} ${-96 - (x * x) / 700}h18l-9 20z" fill="${['#e4573d', '#ffd23f', '#3f8fe6', '#43ad42'][i % 4]}"/>`).join(''),
  rahasia: pohon(-100) + '<g transform="translate(88 0)"><path d="M-26-66v-14a26 26 0 0 1 52 0v14" stroke="#c9d3de" stroke-width="13" fill="none"/><rect x="-46" y="-70" width="92" height="74" rx="9" fill="#ff9d24"/><circle cy="-38" r="9" fill="#17304f"/><path d="M0-36v20" stroke="#17304f" stroke-width="8"/></g>',
  belanja: koin(-96, -92, 24) + koin(-62, -132, 17) + '<g transform="translate(86 0)"><path d="M-46 4v-104M46 4v-104" stroke="#fff0d2" stroke-width="6"/><path d="M-52-40H52V4H-52z" fill="#c98a4b"/><path d="M-60-112H60v26H-60z" fill="#fff"/><path d="M-60-112h20v26h-20zM-20-112H0v26h-20zM20-112h20v26H20z" fill="#e4573d"/></g>',
  sehat: pohon(-104, 1.1) + pohon(-46, 0.75) + `<g transform="translate(88 -92)"><path d="M0 40v56" stroke="#8a5230" stroke-width="11"/><circle cx="-30" cy="-44" r="12" fill="#ffd23f"/><circle cx="30" cy="-44" r="12" fill="#ffd23f"/><circle r="48" fill="#e4573d"/><circle r="38" fill="#fff"/><path d="M0-24V0l16 8" stroke="${T}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
  jebakan: tanya(-96, -78, 40) + tanya(-52, -140, 28) + '<g transform="translate(74 0)"><path d="M-46 4v-74h14v-12h14v12h12v-12H8v12h12v-12h14v12h12V4z" fill="#9a8be0"/><path d="M-72 4v-122h42V4zM30 4v-122h42V4z" fill="#8576d6"/><path d="M-80-114-51-164l29 50zM22-114l29-50 29 50z" fill="#e8436a"/><path d="M-12 4v-30a12 12 0 0 1 24 0V4z" fill="#3a2a6b"/></g>'
};
const RUMPUT: Record<Tempat, [string, string]> = { rumah: ['#6fd05a', '#4fae3f'], teman: ['#78d25a', '#52ae40'], rahasia: ['#59c7a0', '#3aa27e'], belanja: ['#f0cf6a', '#d1aa3f'], sehat: ['#86d66a', '#5cb244'], jebakan: ['#b79be8', '#9176cf'] };

export function pulauSvg(t: Tempat): string {
  const [a, b] = RUMPUT[t];
  return `<svg viewBox="-200 -200 400 480" aria-hidden="true"><path d="M-148 14C-120 90-60 130-14 218q10 14 22 0C52 130 118 92 148 14z" fill="#b5734a"/><path d="M36 14h112C118 92 52 130 8 218q-6 8-12 6C30 150 60 90 36 14z" fill="#935632"/><path d="M-165 0c0 40 60 52 165 52S165 40 165 0z" fill="${b}"/><ellipse rx="165" ry="34" fill="${a}"/>${HIAS[t]}<g fill="#fff"><circle cx="-60" cy="18" r="4"/><circle cx="50" cy="22" r="4"/><circle cx="112" cy="12" r="4"/></g><g fill="#ff8fb0"><circle cx="-112" cy="12" r="4"/><circle cx="8" cy="26" r="4"/></g></svg>`;
}

export const MOMO_SVG = `<svg viewBox="0 0 200 224" aria-hidden="true">
${lapisBarang('jubah')}<path class="td" d="M52 44 40 8l34 20zM148 44l12-36-34 20z" fill="#ffd23f"/><path d="M72 196v14M128 196v14" stroke="#e2650d" stroke-width="26" stroke-linecap="round"/>
<path d="M100 22c56 0 76 44 76 98s-24 86-76 86-76-32-76-86 20-98 76-98z" fill="#ff8a2b"/><path d="M134 32c30 16 42 50 42 88 0 54-24 86-76 86-12 0-22-2-30-5 60-4 88-78 64-169z" fill="#e86f12" opacity=".5"/>
<ellipse class="pr" cx="98" cy="166" rx="42" ry="32" fill="#ffe2b8"/><circle cx="50" cy="116" r="9" fill="#ff5f57" opacity=".55"/><circle cx="150" cy="116" r="9" fill="#ff5f57" opacity=".55"/>
${lapisBarang('kaus', 'lurik')}
<path class="ln l1" d="M34 128Q8 142 20 166" stroke="#e86f12" stroke-width="20" fill="none" stroke-linecap="round"/><path class="ln l2" d="M166 128q26 14 14 38" stroke="#e86f12" stroke-width="20" fill="none" stroke-linecap="round"/>
<g class="mt"><circle cx="78" cy="92" r="20" fill="#fff"/><circle cx="122" cy="92" r="20" fill="#fff"/><circle cx="81" cy="92" r="10" fill="${T}"/><circle cx="125" cy="92" r="10" fill="${T}"/><circle cx="85" cy="88" r="3" fill="#fff"/><circle cx="129" cy="88" r="3" fill="#fff"/></g>
${lapisBarang('bulat', 'hitam')}
<path class="m tanya" d="M84 122q16 14 32 0" stroke="#4a1420" stroke-width="6" fill="none" stroke-linecap="round"/><g class="m senang"><path d="M76 116h48q-4 30-24 30t-24-30z" fill="#4a1420"/><path d="M87 138q13-11 26 0-6 8-13 8t-13-8z" fill="#ff7d8e"/></g>
<g class="m sedih"><path d="M84 132q16-14 32 0" stroke="#4a1420" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 66l22-8M140 66l-22-8" stroke="#8a3a08" stroke-width="6" stroke-linecap="round"/><path class="air" d="M62 108q-7 11 0 14 7-3 0-14z" fill="#35b4ef"/></g>
${lapisBarang('caping', 'blangkon', 'wisuda', 'mahkota')}</svg>`;
