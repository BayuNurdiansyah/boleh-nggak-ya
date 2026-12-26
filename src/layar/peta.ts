import type { Aplikasi } from '../aplikasi';
import { PULAU } from '../data/pulau';
import { tigaBintang } from '../gambar/ikon';
import { terbuka } from '../inti/permainan';
import { panggung } from '../panggung';
import { masuk, satu, semua } from './alat';

export function layarPeta(a: Aplikasi): void {
  const label = PULAU.map((p) => {
    const buka = terbuka(p.id, a.data), n = a.data.bintang[p.id] ?? 0;
    return `<button class="label${buka ? '' : ' kunci'}" data-pulau="${p.id}"${buka ? '' : ' aria-disabled="true"'}><b>${p.nama}${buka ? `<span class="b3" role="img" aria-label="${n} dari 3 bintang">${tigaBintang(n)}</span>` : '<small>Terkunci</small>'}</b></button>`;
  }).join('');
  satu('#isi')!.innerHTML = `<section class="peta"><h2>Pilih pulau</h2>${label}</section>`;
  taruhLabel();
  masuk('.label b', { scale: 0, duration: 0.6, stagger: 0.08, delay: 0.5, ease: 'back.out(2)' });
}
/** Menempelkan label ke pulau di panggung, dipanggil tiap bingkai */
export function taruhLabel(): void {
  const s = panggung.skalaPeta, lebar = Math.max(118, s * 6), tinggi = Math.max(80, s * 5.4);
  semua<HTMLButtonElement>('.label').forEach((e) => {
    const p = panggung.label(e.dataset.pulau as never); if (!p) return;
    const x = Math.max(4, Math.min(panggung.lebar - lebar - 4, p.x - lebar / 2));
    e.style.width = lebar + 'px'; e.style.height = tinggi + 'px';
    e.style.transform = `translate(${x.toFixed(1)}px,${(p.y - tinggi + 34).toFixed(1)}px)`;
  });
}
