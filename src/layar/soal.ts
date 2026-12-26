import type { Aplikasi } from '../aplikasi';
import { soal } from '../data/soal';
import { gambarSoal } from '../gambar/adegan';
import { CENTANG, SILANG } from '../gambar/ikon';
import { soalSekarang, sudahDijawab } from '../inti/permainan';
import { masuk, satu } from './alat';

const DENGAR = '<button class="pil dengar" data-aksi="dengar" aria-label="Bacakan ceritanya">Dengar</button>';

export function layarSoal(a: Aplikasi): void {
  const s = a.sesi!, id = soalSekarang(s), q = soal(id);
  if (sudahDijawab(s)) {
    const benar = s.hasil[s.no], isi = `<div class="tanya"><h2>${q.tanya}</h2>${DENGAR}</div><div class="balasan ${benar ? '' : 'keliru'}"><b>${benar ? 'Benar!' : 'Ups, belum tepat.'} Jawabannya ${q.jawaban === 'boleh' ? 'Boleh' : 'Jangan'}.</b><p>${q.alasan}</p></div><button class="btn" data-aksi="lanjut">Lanjut</button>`;
    const teks = satu('.kartu .teks'); if (teks) teks.innerHTML = isi;
    masuk('.balasan', { scale: 0.7, opacity: 0, duration: 0.5, ease: 'back.out(2.2)' });
    masuk('.teks>.btn', { y: 26, opacity: 0, duration: 0.35, delay: 0.18, ease: 'back.out(2)' });
    return;
  }
  satu('#isi')!.innerHTML = `<section class="arena"><div class="kartu">${gambarSoal(id)}<div class="teks"><p>${q.cerita}</p><div class="tanya"><h2 tabindex="-1">${q.tanya}</h2>${DENGAR}</div>
    <div class="pilih"><button class="btn hijau" data-aksi="boleh">${CENTANG}Boleh</button><button class="btn merah" data-aksi="jangan">${SILANG}Jangan</button></div></div></div></section>`;
  masuk('.kartu', { x: 160, rotationY: -38, rotation: 5, opacity: 0, duration: 0.65, ease: 'back.out(1.4)' });
  masuk('.pilih .btn', { scale: 0, duration: 0.5, stagger: 0.1, delay: 0.3, ease: 'back.out(2.2)' });
}
export function teksBacaan(a: Aplikasi): string {
  const s = a.sesi!, q = soal(soalSekarang(s));
  return sudahDijawab(s) ? `Jawabannya ${q.jawaban}. ${q.alasan}` : `${q.cerita} ${q.tanya} Boleh, atau jangan?`;
}
