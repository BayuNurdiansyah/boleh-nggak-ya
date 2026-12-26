import type { Aplikasi } from '../aplikasi';
import { BINTANG_MAKS } from '../data/pulau';
import { bintang, bunyi, hati, KEMBALI } from '../gambar/ikon';
import { NYAWA, totalBintang } from '../inti/permainan';
import { satu } from './alat';

export function gambarKepala(a: Aplikasi): void {
  const suara = `<button class="bulat" data-aksi="bunyi" aria-label="${a.data.bunyi ? 'Matikan' : 'Nyalakan'} efek suara">${bunyi(a.data.bunyi)}</button>`;
  const peta = `<button class="bulat" data-aksi="peta" aria-label="Kembali ke peta">${KEMBALI}</button>`, sela = '<span class="sela"></span>', s = a.sesi;
  let isi = sela + suara;
  if (a.layar === 'peta') isi = `<button class="pil" data-aksi="orangtua">Orang tua</button>${sela}<span class="pil" role="img" aria-label="${totalBintang(a.data)} dari ${BINTANG_MAKS} bintang">${bintang(true)}${totalBintang(a.data)}/${BINTANG_MAKS}</span>${suara}`;
  else if (a.layar === 'soal' && s) {
    const nyawa = Array.from({ length: NYAWA }, (_, i) => hati(i < s.nyawa)).join('');
    const jalan = s.urutan.map((_, i) => `<i class="${i < s.hasil.length ? (s.hasil[i] ? 'benar' : 'salah') : i === s.no ? 'kini' : ''}"></i>`).join('');
    isi = `${peta}<span class="nyawa" role="img" aria-label="Nyawa ${s.nyawa} dari ${NYAWA}">${nyawa}</span><span class="jalan" role="img" aria-label="Soal ${s.no + 1} dari ${s.urutan.length}">${jalan}</span>${suara}`;
  } else if (a.layar === 'hasil' || a.layar === 'sertifikat') isi = peta + sela + suara;
  satu('#kepala')!.innerHTML = isi;
}
