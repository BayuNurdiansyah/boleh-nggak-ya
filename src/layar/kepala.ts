import type { Aplikasi } from '../aplikasi';
import { BAHASA, t } from '../bahasa';
import { BINTANG_MAKS } from '../data/pulau';
import { bintang, bunyi, hati, KEMBALI } from '../gambar/ikon';
import { NYAWA, totalBintang } from '../inti/permainan';
import { satu } from './alat';

export function gambarKepala(a: Aplikasi): void {
  const k = t.kepala, n = totalBintang(a.data), s = a.sesi;
  const suara = `<button class="bulat" data-aksi="bunyi" aria-label="${k.suara(a.data.bunyi)}">${bunyi(a.data.bunyi)}</button>`;
  const peta = `<button class="bulat" data-aksi="peta" aria-label="${k.kePeta}">${KEMBALI}</button>`, sela = '<span class="sela"></span>';
  const koleksi = `<span class="pil" role="img" aria-label="${k.bintang(n, BINTANG_MAKS)}">${bintang(true)}${n}/${BINTANG_MAKS}</span>`;
  let isi = peta + sela + suara;
  if (a.layar === 'awal') isi = `<div class="bahasa" role="group" aria-label="${t.awal.bahasa}">${BAHASA.map(([b, nama]) => `<button data-aksi="bahasa" data-bahasa="${b}" lang="${b}" aria-pressed="${b === a.data.bahasa}">${nama}</button>`).join('')}</div>${sela}${suara}`;
  else if (a.layar === 'kenalan') isi = sela + suara;
  else if (a.layar === 'peta') isi = `<button class="pil" data-aksi="orangtua">${k.orangtua}</button>${sela}${koleksi}${suara}`;
  else if (a.layar === 'lemari') isi = peta + sela + koleksi + suara;
  else if (a.layar === 'soal' && s) {
    const nyawa = Array.from({ length: NYAWA }, (_, i) => hati(i < s.nyawa)).join('');
    const jalan = s.urutan.map((_, i) => `<i class="${i < s.hasil.length ? (s.hasil[i] ? 'benar' : 'salah') : i === s.no ? 'kini' : ''}"></i>`).join('');
    isi = `${peta}<span class="nyawa" role="img" aria-label="${k.nyawa(s.nyawa, NYAWA)}">${nyawa}</span><span class="jalan" role="img" aria-label="${k.soal(s.no + 1, s.urutan.length)}">${jalan}</span>${suara}`;
  } else if (a.layar === 'kelas') {
    const penuh = document.fullscreenEnabled ? `<button class="pil" data-aksi="layarpenuh">${t.kelas.layarPenuh}</button>` : '';
    isi = `<button class="bulat" data-aksi="keawal" aria-label="${t.kembali}">${KEMBALI}</button><span class="pil">${a.kelas?.judul() ?? t.kelas.judul}</span>${sela}${penuh}${suara}`;
  }
  satu('#kepala')!.innerHTML = isi;
}
