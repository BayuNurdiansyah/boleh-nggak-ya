import type { Aplikasi } from '../aplikasi';
import { t } from '../bahasa';
import { masuk, satu } from './alat';

export function layarAwal(a: Aplikasi): void {
  const huruf = t.judul.split(' ').map((k) => `<span>${[...k].map((h) => `<span class="h">${h}</span>`).join('')}</span>`).join(' ');
  satu('#isi')!.innerHTML = `<section class="awal"><h1 aria-label="${t.judul}"><span aria-hidden="true">${huruf}</span></h1><p>${t.awal.ajakan}</p>
    <div class="baris"><button class="btn kuning besar" data-aksi="mulai">${t.awal.main}</button><button class="btn putih" data-aksi="kelas">${t.awal.kelas}</button><button class="btn pucat" data-aksi="bacakan" aria-pressed="${a.data.bacakan}">${t.awal.dibacakan(a.data.bacakan)}</button></div></section>`;
  masuk('.awal .h', { y: -90, scale: 0.3, opacity: 0, rotation: 25, duration: 0.9, stagger: 0.045, ease: 'elastic.out(1,.55)' });
  masuk('.awal p,.awal .btn', { y: 16, opacity: 0, duration: 0.5, stagger: 0.1, delay: 0.45, ease: 'back.out(1.6)' });
}

export function layarKenalan(a: Aplikasi): void {
  const [judul, teks] = t.kenalan[a.langkah];
  satu('#isi')!.innerHTML = `<section class="kenalan"><div class="ucapan"><h2>${judul}</h2><p>${teks}</p><button class="btn" data-aksi="kenal">${a.langkah + 1 < t.kenalan.length ? t.lanjut : t.siapMomo}</button></div></section>`;
  masuk('.ucapan', { scale: 0.6, opacity: 0, duration: 0.55, ease: 'back.out(1.8)' });
  if (a.data.bacakan) a.bacakan(`${judul} ${teks}`);
}
