import type { Aplikasi } from '../aplikasi';
import { masuk, satu } from './alat';

const JUDUL = 'Boleh Nggak, Ya?';
export function layarAwal(a: Aplikasi): void {
  const huruf = JUDUL.split(' ').map((k) => `<span>${[...k].map((h) => `<span class="h">${h}</span>`).join('')}</span>`).join(' ');
  satu('#isi')!.innerHTML = `<section class="awal"><h1 aria-label="${JUDUL}"><span aria-hidden="true">${huruf}</span></h1>
    <p>Bantu Momo menjelajahi internet dengan aman. Baca ceritanya, lalu pilih Boleh atau Jangan!</p>
    <div class="baris"><button class="btn kuning besar" data-aksi="mulai">Main</button><button class="btn pucat" data-aksi="bacakan" aria-pressed="${a.data.bacakan}">Dibacakan: ${a.data.bacakan ? 'nyala' : 'mati'}</button></div></section>`;
  masuk('.awal .h', { y: -90, scale: 0.3, opacity: 0, rotation: 25, duration: 0.9, stagger: 0.045, ease: 'elastic.out(1,.55)' });
  masuk('.awal p,.awal .btn', { y: 40, opacity: 0, duration: 0.5, stagger: 0.1, delay: 0.45, ease: 'back.out(1.6)' });
}

const KENALAN = [
  ['Hai, aku Momo!', 'Aku suka main internet. Tapi kadang ada yang mengajakku melakukan hal yang aneh, dan aku jadi bingung.'],
  ['Bantu aku, ya!', 'Kalau aman, pencet Boleh. Kalau berbahaya, pencet Jangan. Hati-hati, nyawaku cuma tiga!']
];
export function layarKenalan(a: Aplikasi): void {
  const [judul, teks] = KENALAN[a.langkah];
  satu('#isi')!.innerHTML = `<section class="kenalan"><div class="ucapan"><h2>${judul}</h2><p>${teks}</p><button class="btn" data-aksi="kenal">${a.langkah + 1 < KENALAN.length ? 'Lanjut' : 'Siap, Momo!'}</button></div></section>`;
  masuk('.ucapan', { scale: 0.6, opacity: 0, duration: 0.55, ease: 'back.out(1.8)' });
  if (a.data.bacakan) a.bacakan(`${judul} ${teks}`);
}
export const JUMLAH_KENALAN = KENALAN.length;
