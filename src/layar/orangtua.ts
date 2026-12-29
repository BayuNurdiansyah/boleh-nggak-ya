// Halaman orang tua, diunduh hanya saat dibuka.
import '../gaya/orangtua.css';
import { gsap } from 'gsap';
import type { Aplikasi } from '../aplikasi';
import { t as kata } from '../bahasa';
import type { IdSoal } from '../data/soal';
import { soalTersulit } from '../inti/permainan';
import type { Grafis } from '../inti/simpanan';
import { panggung, tanpaGerak } from '../panggung';
import { bisaDipasang, pasangAplikasi } from '../pasang';
import { catatan, fokus, satu } from './alat';
import { ulasan } from './hasil';

const TOPIK_AWAL: IdSoal[] = ['r2', 's2', 'b1'];
const GRAFIS: Grafis[] = ['auto', 'indah', 'ringan', '2d'];
const tautan = (u: string, x: string) => `<a href="${u}" rel="noopener">${x}</a>`;
const cek = (id: string, data: string, nyala: boolean, teks: string) => `<li><label><input type="checkbox" id="${id}" ${data} ${nyala ? 'checked' : ''}><span>${teks}</span></label></li>`;

/** Halaman di belakang tidak bisa difokus selama halaman orang tua terbuka */
const belakang = (mati: boolean) => ['#kepala', '#isi'].forEach((s) => satu(s)?.toggleAttribute('inert', mati));

export function bukaOrangtua(a: Aplikasi): void {
  satu('#orangtua')?.remove(); panggung.jeda(true);
  const k = a.data, sulit = soalTersulit(k), d = document.createElement('div');
  d.id = 'orangtua'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', kata.ortu.judul);
  const o = kata.ortu;
  d.innerHTML = `<div class="kop"><button class="pil" data-aksi="tutup">${o.kembali}</button><h2>${o.judul}</h2><p>${o.pembuka}</p></div>
  <section class="obrolan"><h3>${sulit.length ? o.obrolSalah : o.obrolAwal}</h3><ul>${(sulit.length ? sulit : TOPIK_AWAL).map(ulasan).join('')}</ul></section>
  <section class="duo"><div class="cek"><h3>${o.siapJudul}</h3><ul>${o.siap.map((x, i) => cek(`siap${i}`, `data-siap="${i}"`, k.siap.includes(i), x)).join('')}</ul></div>
  <div><h3>${o.kalimatJudul}</h3><ul>${o.kalimat.map(([a1, b1]) => `<li><b>"${a1}"</b>${b1}</li>`).join('')}</ul></div></section>
  <section class="darurat duo"><div><h3>${o.telanjurJudul}</h3><ol>${o.telanjur.map((x) => `<li>${x}</li>`).join('')}</ol></div>
  <div><h3>${o.laporJudul}</h3><ul><li><b>SAPA 129</b>${o.sapa(tautan('tel:129', '129'), tautan('https://wa.me/628111129129', '08111-129-129'))}</li><li><b>AduanKonten.id</b>${o.konten(tautan('https://aduankonten.id', 'aduankonten.id'))}</li><li><b>AduanNomor.id</b>${o.nomor(tautan('https://aduannomor.id', 'aduannomor.id'))}</li></ul><p class="kecil">${o.sumber}</p></div></section>
  <section class="atur"><h3>${o.atur}</h3><ul class="cek">${cek('setBacakan', 'data-setel="bacakan"', k.bacakan, o.bacakan)}${cek('setBuka', 'data-setel="bukaSemua"', k.bukaSemua, o.bukaSemua)}</ul>
  <p class="grafis"><label for="grafis">${o.tampilan}</label><select id="grafis">${GRAFIS.map((v) => `<option value="${v}" ${k.grafis === v ? 'selected' : ''}>${o.grafis[v]}</option>`).join('')}</select></p>
  <p>${o.privasi}</p>
  <div class="baris">${bisaDipasang() ? `<button class="btn" data-aksi="pasang">${o.pasang}</button>` : ''}<button class="btn pucat" data-aksi="hapus">${o.hapus}</button></div></section>`;
  d.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement, n = Number(t.dataset.siap);
    if (t.dataset.siap) a.ubah({ siap: t.checked ? [...a.data.siap, n] : a.data.siap.filter((x) => x !== n) });
    else if (t.dataset.setel) a.ubah({ [t.dataset.setel]: t.checked });
    else if (t.id === 'grafis') { a.ubah({ grafis: t.value as Grafis }); void panggung.mulai(a.data.grafis); }
  });
  d.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-aksi]'); if (!t) return;
    e.stopPropagation();
    if (t.dataset.aksi === 'tutup') tutupOrangtua(a);
    else if (t.dataset.aksi === 'pasang') void pasangAplikasi().then(() => t.remove());
    else if (t.dataset.aksi === 'hapus') {
      if (!t.dataset.yakin) { t.dataset.yakin = '1'; t.textContent = kata.ortu.yakin; return; }
      a.hapusKemajuan(); bukaOrangtua(a); catatan(kata.ortu.terhapus);
    }
  });
  document.body.append(d);
  document.body.classList.add('terkunci'); belakang(true);
  if (!tanpaGerak) gsap.from(d, { yPercent: 100, duration: 0.5, ease: 'power3.out', clearProps: 'transform' });
  fokus('tutup');
}
export function tutupOrangtua(a: Aplikasi): void {
  const d = satu('#orangtua'); if (!d) return;
  document.body.classList.remove('terkunci'); belakang(false); panggung.jeda(false); a.tampil('peta'); fokus('orangtua');
  gsap.to(d, { yPercent: 100, duration: tanpaGerak ? 0 : 0.4, ease: 'power3.in', onComplete: () => d.remove() });
}
