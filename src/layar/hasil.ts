import type { Aplikasi } from '../aplikasi';
import { isiSoal, kataJawaban, t } from '../bahasa';
import { BINTANG_MAKS, PULAU_AKHIR } from '../data/pulau';
import type { IdSoal } from '../data/soal';
import { ikonBarang } from '../gambar/barang';
import { tigaBintang } from '../gambar/ikon';
import { bintangSesi, pulauBerikut, totalBintang } from '../inti/permainan';
import { aman, masuk, satu } from './alat';

export const ulasan = (id: IdSoal): string => `<li><b>${isiSoal(id).tanya} ${kataJawaban(id)}.</b>${isiSoal(id).alasan}</li>`;

export function layarHasil(a: Aplikasi): void {
  const s = a.sesi!, p = s.pulau, nama = t.pulau[p].nama, b = bintangSesi(s), benar = s.hasil.filter(Boolean).length, salah = s.urutan.filter((_, i) => s.hasil[i] === false), lanjut = pulauBerikut(p, a.data);
  const utama = b && p === PULAU_AKHIR ? `<button class="btn kuning" data-aksi="sertifikat">${t.hasil.sertifikat}</button>`
    : b && lanjut ? `<button class="btn kuning" data-pulau="${lanjut.id}">${t.hasil.ke(t.pulau[lanjut.id].nama)}</button>` : `<button class="btn kuning" data-pulau="${p}">${t.hasil.mainLagi}</button>`;
  const hadiah = a.hadiah.length ? `<div class="hadiah"><span class="gambar">${a.hadiah.slice(0, 3).map(ikonBarang).join('')}</span><span><small>${t.hasil.hadiah}</small>${a.hadiah.map((h) => t.lemari.barang[h]).join(', ')}</span><button class="btn" data-aksi="lemari">${t.hasil.coba}</button></div>` : '';
  satu('#isi')!.innerHTML = `<section class="arena"><div class="kartu akhir"><div class="bintang" role="img" aria-label="${t.kepala.bintang(b, 3)}">${tigaBintang(b)}</div>
    <h2>${t.hasil.judul[b]}</h2><p>${t.hasil.skor(benar, s.hasil.length, nama)}</p>${hadiah}
    <p class="aturan"><small>${t.hasil.aturan(nama)}</small>${t.pulau[p].aturan}</p>${salah.length ? `<ul class="ulasan">${salah.map(ulasan).join('')}</ul>` : ''}
    <div class="dua">${utama}<button class="btn pucat" data-aksi="peta">${t.hasil.peta}</button></div></div></section>`;
  masuk('.kartu', { y: 120, scale: 0.8, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' });
  masuk('.akhir .bintang svg', { scale: 0, rotation: -220, duration: 0.7, stagger: 0.28, delay: 0.3, ease: 'back.out(2.4)' });
  masuk('.hadiah', { scale: 0.6, opacity: 0, duration: 0.6, delay: 1.1, ease: 'back.out(2)' });
}

export function layarSertifikat(a: Aplikasi): void {
  const n = a.data.bintang[PULAU_AKHIR] ?? 0, c = t.sertifikat, tgl = new Date().toLocaleDateString([`${t.kode}-ID`, 'id-ID'], { day: 'numeric', month: 'long', year: 'numeric' });
  satu('#isi')!.innerHTML = `<section class="arena"><div><div class="sertifikat"><div><h2>${c.judul}</h2><p>${c.untuk}</p><output id="namaSertifikat" for="nama">${aman(a.data.nama.trim() || c.cadangan)}</output>
    <p>${c.karena}</p><div class="bintang" role="img" aria-label="${t.kepala.bintang(n, 3)}">${tigaBintang(n)}</div><p><b>${t.kepala.bintang(totalBintang(a.data), BINTANG_MAKS)}</b>, ${tgl}</p></div></div>
    <div class="isian"><label for="nama">${c.isi}</label><input id="nama" maxlength="18" autocomplete="off" value="${aman(a.data.nama)}" placeholder="NagaBiru"><small>${c.ingat}</small></div></div></section>`;
  masuk('.sertifikat', { rotationY: 90, scale: 0.6, opacity: 0, duration: 1, ease: 'back.out(1.3)' });
}
