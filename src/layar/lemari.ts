import type { Aplikasi } from '../aplikasi';
import { t } from '../bahasa';
import { BARANG, SEMUA_BARANG, terbukaBarang } from '../data/lemari';
import { ikonBarang } from '../gambar/barang';
import { bintang } from '../gambar/ikon';
import { totalBintang } from '../inti/permainan';
import { masuk, satu } from './alat';

const isi = (a: Aplikasi): string => {
  const n = totalBintang(a.data);
  return SEMUA_BARANG.map((b) => {
    const buka = terbukaBarang(b, n), pakai = a.data.dandanan[BARANG[b].jenis] === b;
    return `<button class="barang${buka ? '' : ' kunci'}" data-barang="${b}" aria-pressed="${pakai}"${buka ? '' : ' aria-disabled="true"'}>${ikonBarang(b)}<span>${t.lemari.barang[b]}</span>${buka ? '' : `<small>${bintang(true)}${t.lemari.butuh(BARANG[b].butuh)}</small>`}</button>`;
  }).join('');
};
export function layarLemari(a: Aplikasi): void {
  satu('#isi')!.innerHTML = `<section class="lemari"><div class="kartu"><div class="judul"><h2>${t.lemari.judul}</h2><button class="btn kuning" data-aksi="peta">${t.lemari.selesai}</button></div><p>${t.lemari.ajakan}</p><div class="rak">${isi(a)}</div></div></section>`;
  masuk('.lemari .kartu', { y: 80, opacity: 0, duration: 0.5, ease: 'back.out(1.5)' });
}
export function segarkanLemari(a: Aplikasi): void { const r = satu('.rak'); if (r) r.innerHTML = isi(a); }
