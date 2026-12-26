import type { Aplikasi } from '../aplikasi';
import { BINTANG_MAKS, PULAU_AKHIR, pulau } from '../data/pulau';
import { soal } from '../data/soal';
import { tigaBintang } from '../gambar/ikon';
import { bintangSesi, pulauBerikut, totalBintang } from '../inti/permainan';
import { aman, masuk, satu } from './alat';

export const ulasan = (id: Parameters<typeof soal>[0]): string => { const q = soal(id); return `<li><b>${q.tanya} ${q.jawaban === 'boleh' ? 'Boleh.' : 'Jangan.'}</b>${q.alasan}</li>`; };

export function layarHasil(a: Aplikasi): void {
  const s = a.sesi!, p = pulau(s.pulau), b = bintangSesi(s), benar = s.hasil.filter(Boolean).length, salah = s.urutan.filter((_, i) => s.hasil[i] === false), lanjut = pulauBerikut(p.id, a.data);
  const utama = b && p.id === PULAU_AKHIR ? '<button class="btn kuning" data-aksi="sertifikat">Ambil sertifikat</button>'
    : b && lanjut ? `<button class="btn kuning" data-pulau="${lanjut.id}">Ke ${lanjut.nama}</button>` : `<button class="btn kuning" data-pulau="${p.id}">Main lagi</button>`;
  satu('#isi')!.innerHTML = `<section class="arena"><div class="kartu akhir"><div class="bintang" role="img" aria-label="${b} dari 3 bintang">${tigaBintang(b)}</div>
    <h2>${['Ayo coba sekali lagi!', 'Bagus, kamu berhasil!', 'Hebat, hampir sempurna!', 'Sempurna! Kamu jagoan!'][b]}</h2><p>${benar} benar dari ${s.hasil.length} soal di ${p.nama}.</p>
    <p class="aturan"><small>Aturan dari ${p.nama}</small>${p.aturan}</p>${salah.length ? `<ul class="ulasan">${salah.map(ulasan).join('')}</ul>` : ''}
    <div class="dua">${utama}<button class="btn pucat" data-aksi="peta">Lihat peta</button></div></div></section>`;
  masuk('.kartu', { y: 120, scale: 0.8, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' });
  masuk('.akhir .bintang svg', { scale: 0, rotation: -220, duration: 0.7, stagger: 0.28, delay: 0.3, ease: 'back.out(2.4)' });
}

export const NAMA_CADANGAN = 'Jagoan Internet';
export function layarSertifikat(a: Aplikasi): void {
  const n = a.data.bintang[PULAU_AKHIR] ?? 0, tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  satu('#isi')!.innerHTML = `<section class="arena"><div><div class="sertifikat"><div><h2>Sertifikat Penjelajah Internet Aman</h2><p>diberikan kepada</p><output id="namaSertifikat" for="nama">${aman(a.data.nama.trim() || NAMA_CADANGAN)}</output>
    <p>karena sudah belajar mana yang boleh dan mana yang jangan di internet.</p><div class="bintang" role="img" aria-label="${n} dari 3 bintang">${tigaBintang(n)}</div><p><b>${totalBintang(a.data)} dari ${BINTANG_MAKS} bintang</b>, ${tgl}</p></div></div>
    <div class="isian"><label for="nama">Tulis nama samaranmu</label><input id="nama" maxlength="18" autocomplete="off" value="${aman(a.data.nama)}" placeholder="NagaBiru"><small>Ingat, jangan pakai nama asli. Tulisan ini hanya tersimpan di perangkatmu.</small></div></div></section>`;
  masuk('.sertifikat', { rotationY: 90, scale: 0.6, opacity: 0, duration: 1, ease: 'back.out(1.3)' });
}
