import type { Aplikasi } from '../aplikasi';
import { t } from '../bahasa';
import { PULAU } from '../data/pulau';
import { tigaBintang } from '../gambar/ikon';
import { terbuka } from '../inti/permainan';
import { panggung } from '../panggung';
import type { Tempat } from '../panggung/kamera';
import { masuk, satu, semua } from './alat';

export function layarPeta(a: Aplikasi): void {
  const label = PULAU.map((p) => {
    const buka = terbuka(p.id, a.data), n = a.data.bintang[p.id] ?? 0;
    return `<button class="label${buka ? '' : ' kunci'}" data-tempat="${p.id}" data-pulau="${p.id}"${buka ? '' : ' aria-disabled="true"'}><b>${t.pulau[p.id].nama}${buka ? `<span class="b3" role="img" aria-label="${t.kepala.bintang(n, 3)}">${tigaBintang(n)}</span>` : `<small>${t.peta.terkunci}</small>`}</b></button>`;
  }).join('');
  satu('#isi')!.innerHTML = `<section class="peta"><h2>${t.peta.pilih}</h2>${label}<button class="label rumah" data-tempat="rumah" data-aksi="lemari"><b>${t.peta.lemari}</b></button></section>`;
  taruhLabel();
  masuk('.label b', { scale: 0, duration: 0.6, stagger: 0.08, delay: 0.5, ease: 'back.out(2)' });
}
/** Menempelkan label ke pulau di panggung, dipanggil tiap bingkai */
export function taruhLabel(): void {
  const s = panggung.skalaPeta, lebar = Math.max(118, s * 6), tinggi = Math.max(80, s * 5.4);
  semua<HTMLButtonElement>('.label').forEach((e) => {
    const p = panggung.label(e.dataset.tempat as Tempat); if (!p) return;
    const x = Math.max(4, Math.min(panggung.lebar - lebar - 4, p.x - lebar / 2));
    e.style.width = lebar + 'px'; e.style.height = tinggi + 'px';
    e.style.transform = `translate(${x.toFixed(1)}px,${(p.y - tinggi + 34).toFixed(1)}px)`;
  });
}
