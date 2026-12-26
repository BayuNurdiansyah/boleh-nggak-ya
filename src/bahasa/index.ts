// Bahasa yang sedang dipakai. Bahasa Jawa diunduh hanya saat dipilih.
import { soal, type IdSoal } from '../data/soal';
import { id, type Kamus } from './id';
import type { IsiSoal } from './jv';

export type KodeBahasa = 'id' | 'jv';
export const BAHASA: [KodeBahasa, string][] = [['id', 'Indonesia'], ['jv', 'Jawa']];

/** Kamus aktif. Nilainya berganti sendiri di semua modul yang mengimpornya. */
export let t: Kamus = id;
let isi: Record<IdSoal, IsiSoal> | null = null;

export async function setBahasa(b: KodeBahasa): Promise<void> {
  if (b === 'jv') { const m = await import('./jv'); t = m.jv; isi = m.SOAL_JV; } else { t = id; isi = null; }
  if (typeof document !== 'undefined') { document.documentElement.lang = b; document.title = t.judul; }
}
export function isiSoal(i: IdSoal): IsiSoal {
  const s = soal(i), j = isi?.[i];
  return { cerita: j?.cerita ?? s.cerita, tanya: j?.tanya ?? s.tanya, alasan: j?.alasan ?? s.alasan, balon: j?.balon ?? s.gambar.balon };
}
/** Tulisan tombol untuk jawaban yang benar */
export const kataJawaban = (i: IdSoal): string => (soal(i).jawaban === 'boleh' ? t.boleh : t.jangan);
