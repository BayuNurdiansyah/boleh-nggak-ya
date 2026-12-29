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

const O = '#f59331', B = '#c9590f', P = '#fff4e4';
const cermin = (x: string) => `${x}<g transform="matrix(-1 0 0 1 200 0)">${x}</g>`;
export const MOMO_SVG = `<svg viewBox="0 0 200 224" aria-hidden="true">
${lapisBarang('jubah')}<g fill="none" stroke-linecap="round" stroke-width="19"><path d="M146 196c48 8 52-36 38-66" stroke="${O}"/><path d="M187 148q0-9-4-18" stroke="${P}"/><path d="M176 189l6 9M187 168l10 4" stroke="${B}" stroke-width="6"/></g>
${cermin(`<ellipse cx="74" cy="211" rx="23" ry="12" fill="${P}"/><path d="M68 205v8M80 205v8" stroke="#d9b79a" stroke-width="3" stroke-linecap="round"/>`)}
<path d="M100 118c42 0 58 36 58 64 0 24-22 33-58 33s-58-9-58-33c0-28 16-64 58-64z" fill="${O}"/>${cermin(`<path d="M44 168q9-3 16 2M42 184q10-3 17 2M50 200q8-3 14 1" stroke="${B}" stroke-width="6" stroke-linecap="round" fill="none"/>`)}<ellipse class="pr" cx="100" cy="174" rx="33" ry="38" fill="${P}"/>
${lapisBarang('kaus', 'lurik')}
${['l1', 'l2'].map((k, i) => `<g class="ln ${k}"><g${i ? ' transform="matrix(-1 0 0 1 200 0)"' : ''} fill="none" stroke-linecap="round" stroke-width="20"><path d="M54 144Q36 156 37 176" stroke="${O}"/><path d="M37 172v5" stroke="${P}" stroke-width="22"/><path d="M38 152l12 8" stroke="${B}" stroke-width="5"/></g></g>`).join('')}
<g class="td">${cermin(`<path d="M34 72C28 44 30 20 36 8q4-5 9-1 20 14 38 30z" fill="${O}"/><path d="M42 54c-3-14-3-24 0-34q14 8 24 18z" fill="#f3a99c"/>`)}</g>
<path d="M100 26c48 0 76 26 76 60 0 32-32 51-76 51S24 118 24 86c0-34 28-60 76-60z" fill="${O}"/>
<path d="M100 28v22M82 30l3 17M118 30l-3 17" stroke="${B}" stroke-width="7" stroke-linecap="round"/>${cermin(`<path d="M27 78q11 0 17 5M26 94q11-2 17 2M33 111q9-4 15-1" stroke="${B}" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="68" cy="82" rx="24" ry="23" fill="${P}" opacity=".75"/>`)}
<ellipse cx="100" cy="112" rx="33" ry="22" fill="${P}"/><path d="M92 97q8-4 16 0-1 8-8 10-7-2-8-10z" fill="#ec8a80"/>${cermin('<path d="M72 106Q46 98 20 100M72 111q-26 0-48 8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>')}
<g class="mt">${['68', '132'].map((x) => `<circle cx="${x}" cy="82" r="18" fill="#4a2614"/><circle cx="${x}" cy="82" r="16.5" fill="#a9cf4c"/><ellipse cx="${x}" cy="82" rx="10" ry="12" fill="#0f1720"/><circle cx="${Number(x) - 4}" cy="76" r="4" fill="#fff"/>`).join('')}</g>
${lapisBarang('bulat', 'hitam')}
<path class="m tanya" d="M100 107v5q-7 9-14 2M100 112q7 9 14 2" stroke="#4a1f18" stroke-width="3.5" fill="none" stroke-linecap="round"/><g class="m senang"><path d="M82 112q9 4 18-1 9 5 18 1-2 22-18 22t-18-22z" fill="#4a1f18"/><path d="M90 127q10-7 20 0-4 6-10 6t-10-6z" fill="#f07a80"/></g>
<g class="m sedih"><path d="M88 121q12-11 24 0" stroke="#4a1f18" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 60l22-7M150 60l-22-7" stroke="${B}" stroke-width="6" stroke-linecap="round"/><path class="air" d="M54 100q-7 11 0 14 7-3 0-14z" fill="#6cc8f2"/></g>
${lapisBarang('caping', 'blangkon', 'wisuda', 'mahkota')}</svg>`;
