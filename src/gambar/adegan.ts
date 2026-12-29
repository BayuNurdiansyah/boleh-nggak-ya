// Gambar soal, dirakit dari satu tokoh di kiri dan satu benda di kanan (SVG 400 x 168).
import { isiSoal, t } from '../bahasa';
import { soal, type IdSoal } from '../data/soal';

const T = '#17304f';
type Wajah = 'biasa' | 'sedih' | 'kesal';
const wajah: Record<Wajah, string> = { biasa: `<g fill="${T}"><circle cx="-10" cy="4" r="3.6"/><circle cx="10" cy="4" r="3.6"/></g><path d="M-8 14q8 8 16 0" stroke="${T}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  sedih: `<g fill="${T}"><circle cx="-10" cy="4" r="3.6"/><circle cx="10" cy="4" r="3.6"/></g><path d="M-8 18q8-8 16 0" stroke="${T}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path class="air" d="M-15 9q-5 8 0 10 5-2 0-10z" fill="#2ba8e8"/>`,
  kesal: `<path d="M-17-4l11 4M17-4L6 0" stroke="${T}" stroke-width="3.5" stroke-linecap="round"/><g fill="${T}"><circle cx="-10" cy="6" r="3.6"/><circle cx="10" cy="6" r="3.6"/></g><path d="M-8 17h16" stroke="${T}" stroke-width="3.5" stroke-linecap="round"/>` };
const orang = (x: number, y: number, k: string, r: string, b: string, s = 1, m: Wajah = 'biasa') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-38 74c0-34 14-44 38-44s38 10 38 44z" fill="${b}"/><circle r="30" fill="${k}"/><path d="M-31 2c-4-28 12-38 31-38s35 10 31 38c-6-14-12-18-24-20-10 6-26 6-38 20z" fill="${r}"/>${wajah[m]}</g>`;
const anak = (x: number, y: number, s: number, m?: Wajah) => orang(x, y, '#dba274', '#3a2418', '#2b7bd6', s, m);
const hijab = (x: number, y: number, s: number) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 74c4-30 4-50 6-76a40 40 0 0 1 80 0c2 26 2 46 6 76z" fill="#c2478f"/><circle cy="4" r="28" fill="#e2ad80"/><path d="M-29 0a29 29 0 0 1 58 0q-29-16-58 0z" fill="#a93478"/>${wajah.biasa}</g>`;
const KIRI = {
  anak: () => anak(118, 88, 1.15), sedih: () => anak(118, 88, 1.15, 'sedih'), kesal: () => anak(118, 88, 1.15, 'kesal'),
  dua: () => anak(78, 90, 1.05) + orang(160, 90, '#b97d50', '#17120f', '#1b8a3c', 1.05),
  ibu: () => hijab(82, 88, 1.15) + anak(166, 108, .92),
  ayah: () => orang(82, 84, '#c98f62', '#17120f', '#7a5a2e', 1.2) + `<path d="M66 102q16-9 32 0-8 5-16 1-8 4-16-1z" fill="#17120f"/>` + anak(166, 108, .92),
  asing: () => `<g transform="translate(118 92) scale(1.12)"><path d="M-40 74c0-34 14-46 40-46s40 12 40 46z" fill="#5f4a96"/><circle r="33" fill="#7a63b8"/><text y="15" font-size="44" font-weight="800" text-anchor="middle" fill="#fff">?</text></g>`
};
const tulis = (y: number, s: number, isi: string, f = T, x = 0) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}">${isi}</text>`;
const hp = (isi: string, f = '#e9f7ff') => `<rect x="-43" y="-70" width="86" height="140" rx="13" fill="${T}"/><rect x="-36" y="-59" width="72" height="116" rx="5" fill="${f}"/>${isi}`;
const koin1 = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e59a00"/><circle cx="${x}" cy="${y - 3}" r="${r}" fill="#ffd23f"/><circle cx="${x}" cy="${y - 3}" r="${r * .6}" fill="none" stroke="#e59a00" stroke-width="3"/>`;
const btn = (y: number, w: number, t: string, f: string) => `<rect x="${-w / 2}" y="${y}" width="${w}" height="26" rx="10" fill="${f}"/>${tulis(y + 18, 15, t, '#fff')}`;
const saklar = (y: number, n: boolean) => `<rect x="-28" y="${y}" width="24" height="7" rx="3" fill="#9fcbe2"/><rect x="6" y="${y - 5}" width="24" height="15" rx="7.500" fill="${n ? '#1b8a3c' : '#b9c5d3'}"/><circle cx="${n ? 22 : 14}" cy="${y + 2.5}" r="5.500" fill="#fff"/>`;
const BENDA = {
  stik: () => `<path d="M-60-22C-46-42-22-30 0-30s46-12 60 8c14 22 22 66 6 74-20 8-28-22-44-22h-44c-16 0-24 30-44 22-16-8-8-52 6-74z" fill="#fff"/><path d="M-36-12v26M-49 1h26" stroke="${T}" stroke-width="9" stroke-linecap="round"/><circle cx="30" cy="8" r="7" fill="#d3312f"/><circle cx="46" cy="-8" r="7" fill="#1b8a3c"/>`,
  blokir: () => `<circle r="54" fill="#d3312f"/><circle r="34" fill="none" stroke="#fff" stroke-width="11"/><path d="m-24-24 48 48" stroke="#fff" stroke-width="11"/>`,
  taman: () => `<path d="M28 70V8" stroke="#874c28" stroke-width="16"/><circle cx="28" cy="-20" r="46" fill="#2f9a3f"/><circle cx="12" cy="-32" r="24" fill="#4cb944"/><path d="M-66 34h70M-66 50h70M-56 34v36M-6 34v36" stroke="#874c28" stroke-width="8" stroke-linecap="round"/>`,
  chat: () => `<path d="M-64-52h88a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14h-62l-20 18V2h-6a14 14 0 0 1-14-14v-26a14 14 0 0 1 14-14z" fill="#fff"/><path d="M-8 18h64a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14H-8a14 14 0 0 1-14-14V32A14 14 0 0 1-8 18z" fill="#2b7bd6"/><g fill="${T}"><circle cx="-44" cy="-25" r="6"/><circle cx="-20" cy="-25" r="6"/><circle cx="4" cy="-25" r="6"/></g><path d="M-6 41h58" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
  hati: () => `<path d="M0 58C-48 22-60 2-60-16a32 32 0 0 1 60-16 32 32 0 0 1 60 16c0 18-12 38-60 74z" fill="#e8436a"/><path d="M-42-20q2-16 18-18" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`,
  video: () => hp(`<circle cy="-18" r="20" fill="#7a63b8"/>${tulis(-9, 26, '?', '#fff')}<circle cx="-17" cy="36" r="12" fill="#1b8a3c"/><circle cx="17" cy="36" r="12" fill="#d3312f"/>`),
  sekolah: () => `<path d="M-66-8H66v76H-66z" fill="#fff"/><path d="M-30-30H30v98h-60z" fill="#ffe2b8"/><path d="M-42-26 0-62l42 36z" fill="#d3312f"/><path d="M-12 68V34h24v34z" fill="#874c28"/><circle cy="-4" r="13" fill="#fff" stroke="${T}" stroke-width="4"/><path d="M0-11v7h6" stroke="${T}" stroke-width="3" fill="none"/><path d="M-56 10h16v18h-16zM40 10h16v18H40z" fill="#2ba8e8"/>`,
  nama: () => `<rect x="-88" y="-34" width="172" height="66" rx="18" fill="#fff" stroke="${T}" stroke-width="5"/>${tulis(11, 31, 'NagaBiru')}`,
  gembok: () => `<rect x="-52" y="-14" width="104" height="82" rx="16" fill="#ff8a2b"/><path d="M-30-12v-20a30 30 0 0 1 60 0v20" stroke="${T}" stroke-width="13" fill="none"/><circle cy="20" r="11" fill="${T}"/><path d="M0 22v24" stroke="${T}" stroke-width="10" stroke-linecap="round"/>`,
  rumah: () => `<path d="M-56-8H56v76H-56z" fill="#fff"/><path d="M-76 0 0-64 76 0z" fill="#d3312f"/><path d="M-16 68V26h32v42z" fill="#a8663a"/><path d="M-46 8h20v20h-20zM26 8h20v20H26z" fill="#2ba8e8"/>`,
  foto: () => hp(`<rect x="-30" y="-52" width="60" height="74" rx="6" fill="#ffd23f"/>${anak(0, -14, .62)}<circle cy="40" r="9" fill="#d3312f"/>`),
  pin: () => `<path d="M-70 40-24 22l48 18 46-18v34L24 70l-48-16-46 16z" fill="#bfe3a8"/><path d="M-24 22v32M24 40v30" stroke="#1b8a3c" stroke-width="3"/><path d="M0 44C-30 8-34-6-34-20a34 34 0 0 1 68 0C34-6 30 8 0 44z" fill="#d3312f"/><circle cy="-20" r="14" fill="#fff"/>`,
  catatan: () => `<rect x="-46" y="-60" width="96" height="124" rx="10" fill="#c2478f"/><rect x="-34" y="-60" width="84" height="124" rx="8" fill="#fff"/><path d="M-20-36h54M-20-14h54M-20 8h30" stroke="#b9c5d3" stroke-width="7" stroke-linecap="round"/><circle cx="26" cy="34" r="12" fill="none" stroke="#e59a00" stroke-width="7"/><path d="M16 42-8 60M0 54l6 8" stroke="#e59a00" stroke-width="7" stroke-linecap="round"/>`,
  baju: () => `<path d="M-46-42h92l34 26-20 26-16-10v68h-88V0l-16 10-20-26z" fill="#1b8a3c"/><path d="m-30-40 9-22 14 18L0-66l7 22 14-18 9 22z" fill="#4cb944"/><circle cy="14" r="19" fill="#ffd23f"/>${tulis(22, 22, 'N')}`,
  tautan: () => hp(`${koin1(0, -26, 19)}${btn(6, 60, 'KLIK!', '#d3312f')}<path d="m18 26 6 26 6-9 10-2z" fill="${T}"/>`),
  koin: () => `<ellipse cx="0" cy="56" rx="60" ry="11" fill="#0002"/><path d="M-50-8c0-24 24-34 50-34s50 10 50 34c0 40-14 64-50 64s-50-24-50-64z" fill="#ff8fa8"/><circle cx="42" cy="2" r="13" fill="#e8607f"/><path d="M-14-36h28" stroke="${T}" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="-12" r="4" fill="${T}"/><path d="M-28 54v10M28 54v10" stroke="#e8607f" stroke-width="13" stroke-linecap="round"/>${koin1(0, -54, 15)}`,
  iklan: () => hp(`${tulis(-32, 14.5, t.gambar.menang, '#d3312f')}<path d="m0-26 7 15 16 2-12 11 3 16L0 10l-14 8 3-16-12-11 16-2z" fill="#ffd23f"/><rect x="-28" y="26" width="56" height="20" rx="6" fill="#fff" stroke="${T}" stroke-width="3"/>`, '#ffe9a6'),
  bayar: () => hp(`${tulis(-24, 14, 'Rp150.000')}${koin1(0, -2, 13)}${btn(22, 56, 'BELI', '#d3312f')}`),
  kartu: () => `<g transform="rotate(-8)"><rect x="-70" y="-44" width="140" height="88" rx="12" fill="#2b7bd6"/><path d="M-70-24H70v18H-70z" fill="${T}"/><rect x="-54" y="8" width="24" height="18" rx="4" fill="#ffd23f"/><path d="M-16 16h66M-54 34h40" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`,
  toko: () => `<path d="M-52-16H52l8 82H-60z" fill="#1b8a3c"/><path d="M-26-10v-16a26 26 0 0 1 52 0v16" stroke="${T}" stroke-width="9" fill="none"/><path d="M0 4v32m-15-13L0 38l15-15" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  jam: () => `<path d="M-36-46-60-64M36-46l24-18" stroke="${T}" stroke-width="11" stroke-linecap="round"/><circle cy="4" r="60" fill="${T}"/><circle cy="4" r="47" fill="#fff"/><path d="M0-28V4l20 13" stroke="#d3312f" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  umur: () => `<g transform="translate(-26)">${hp(`<path d="M-26-34v-12h12M26-34v-12H14M-26 24v12h12M26 24v12H14" stroke="#d3312f" stroke-width="5" fill="none"/>${orang(0, -8, '#cf9767', '#17120f', '#ff8a2b', .55)}`)}</g><circle cx="54" cy="8" r="32" fill="#fff" stroke="#d3312f" stroke-width="8"/>${tulis(17, 25, '16+', T, 54)}`,
  bulan: () => `<rect x="-74" y="-66" width="148" height="134" rx="18" fill="#26315f"/><path d="M10-44a42 42 0 1 0 30 62A36 36 0 0 1 10-44z" fill="#ffd23f"/><g fill="#fff"><circle cx="44" cy="-34" r="4"/><circle cx="54" cy="-8" r="3"/><circle cx="-52" cy="-44" r="3"/></g>${tulis(58, 20, '23.00', '#fff', 34)}`,
  seram: () => `<rect x="-74" y="-54" width="148" height="100" rx="12" fill="${T}"/><rect x="-64" y="-44" width="128" height="80" rx="6" fill="#4a2f6b"/><path d="M-26 32V-6a26 26 0 0 1 52 0v38l-13-9-13 9-13-9z" fill="#fff"/><circle cx="-9" cy="-4" r="5" fill="${T}"/><circle cx="9" cy="-4" r="5" fill="${T}"/><ellipse cy="12" rx="6" ry="7" fill="${T}"/><path d="M-26 62h52" stroke="${T}" stroke-width="12" stroke-linecap="round"/>`,
  jalan: () => `<path d="M-90 40H90v30H-90z" fill="#5a6675"/><path d="M-70 44h16v24h-16zM-40 44h16v24h-16zM-10 44H6v24h-16zM20 44h16v24H20zM50 44h16v24H50z" fill="#fff"/><path d="M-54 24c0-14 8-18 20-20l14-22h46l18 22c16 2 22 8 22 20v14H-54z" fill="#d3312f"/><path d="M-10-10h18v14h-28zM16-10h8l12 14H16z" fill="#cfeefc"/><circle cx="-24" cy="38" r="13" fill="${T}"/><circle cx="36" cy="38" r="13" fill="${T}"/><circle cx="60" cy="22" r="5" fill="#ffd23f"/>`,
  izin: () => hp(`${tulis(-34, 15, t.gambar.izin)}${saklar(-16, true)}${saklar(6, true)}${saklar(28, false)}`),
  makan: () => `<ellipse cy="26" rx="70" ry="30" fill="#b9c5d3"/><ellipse cy="20" rx="70" ry="30" fill="#fff"/><path d="M-36 14c0-34 72-34 72 0 0 14-72 14-72 0z" fill="#ffe9a6"/><circle cx="-26" cy="20" r="11" fill="#1b8a3c"/><ellipse cx="24" cy="20" rx="17" ry="10" fill="#c9702b"/><path d="M-14-34q-8-10 0-18t0-16M14-34q-8-10 0-18t0-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  kode: () => hp(`${tulis(-32, 14, t.gambar.kode)}<rect x="-32" y="-20" width="64" height="30" rx="7" fill="#fff" stroke="#d3312f" stroke-width="3"/>${tulis(2, 19, '48 21')}${tulis(38, 24, '!', '#d3312f')}`),
  dok: () => `<rect x="-68" y="-50" width="136" height="104" rx="8" fill="#fff"/><path d="M-68-42a8 8 0 0 1 8-8H60a8 8 0 0 1 8 8v16H-68z" fill="#2b7bd6"/>${tulis(-32, 13, t.gambar.kk, '#fff')}<path d="M-52-6H52M-52 14H52M-52 34H10M-18-14v54M20-14v54" stroke="#b9c5d3" stroke-width="5"/>`,
  tugas: () => `<path d="M0-38C-20-54-50-54-72-46v96c22-8 52-8 72 8 20-16 50-16 72-8v-96c-22-8-52-8-72 8z" fill="#fff"/><path d="M0-38v96" stroke="#b9c5d3" stroke-width="5"/><path d="M-56-22q20-5 40 2M-56 0q20-5 40 2M-56 22q20-5 40 2" stroke="#9fcbe2" stroke-width="6" fill="none" stroke-linecap="round"/><path d="m22 0 12 14L58-16" stroke="#1b8a3c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
};

export type NamaKiri = keyof typeof KIRI;
export type NamaKanan = keyof typeof BENDA;

const LATAR: Record<string, string> = { t: '#ffd98a', r: '#c9b8f2', b: '#ffe08a', s: '#bfe7c9', j: '#ffc2b0' };

export function gambarSoal(id: IdSoal): string {
  const { kiri, kanan } = soal(id).gambar, { balon } = isiSoal(id);
  const lebar = balon ? balon.length * 11.5 + 30 : 0;
  const x = Math.min(196, 392 - lebar);
  const teks = balon
    ? `<path d="M${x + 14} 34l-14 20 32-16z" fill="#fff"/><rect x="${x}" y="4" width="${lebar}" height="36" rx="16" fill="#fff"/><text x="${x + lebar / 2}" y="29" font-size="20" font-weight="800" text-anchor="middle" fill="${T}">${balon}</text>`
    : '';
  // tiap bagian yang bergerak punya svg sendiri, supaya digeser kartu grafis dan tidak dilukis ulang tiap bingkai
  const lembar = (kelas: string, isi: string) => `<svg class="${kelas}" viewBox="0 0 400 168">${isi}</svg>`;
  return `<div class="gbr" aria-hidden="true">${lembar('latar', `<rect x="-900" y="-300" width="2200" height="800" fill="${LATAR[id[0]] ?? '#ffe08a'}"/>`)}${lembar('tokoh', KIRI[kiri]())}${lembar('benda', `<g transform="translate(296 ${balon ? 100 : 90}) scale(${balon ? 0.9 : 1.02})">${BENDA[kanan]()}</g>`)}${teks && lembar('balon', teks)}</div>`;
}
