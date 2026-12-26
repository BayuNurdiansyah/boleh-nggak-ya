// Bahasa yang sedang dipakai. Selain bahasa Indonesia, kamusnya diunduh hanya saat dipilih.
import { soal, type IdSoal } from '../data/soal';
import { id, type IsiSoal, type Kamus } from './id';

type Terjemahan = { kamus: Kamus; soal: Record<IdSoal, IsiSoal> };
const TERJEMAHAN = {
  jv: async (): Promise<Terjemahan> => { const m = await import('./jv'); return { kamus: m.jv, soal: m.SOAL_JV }; },
  en: async (): Promise<Terjemahan> => { const m = await import('./en'); return { kamus: m.en, soal: m.SOAL_EN }; }
};
export type KodeBahasa = 'id' | keyof typeof TERJEMAHAN;
export const BAHASA: [KodeBahasa, string][] = [['id', 'Indonesia'], ['jv', 'Jawa'], ['en', 'English']];
export const adaBahasa = (x: unknown): x is KodeBahasa => BAHASA.some(([b]) => b === x);

/** Kamus aktif. Nilainya berganti sendiri di semua modul yang mengimpornya. */
export let t: Kamus = id;
let isi: Record<IdSoal, IsiSoal> | null = null;

export async function setBahasa(b: KodeBahasa): Promise<void> {
  if (b === 'id') { t = id; isi = null; } else { const m = await TERJEMAHAN[b](); t = m.kamus; isi = m.soal; }
  if (typeof document !== 'undefined') { document.documentElement.lang = b; document.title = t.judul; }
}
export function isiSoal(i: IdSoal): IsiSoal {
  const s = soal(i), j = isi?.[i];
  return { cerita: j?.cerita ?? s.cerita, tanya: j?.tanya ?? s.tanya, alasan: j?.alasan ?? s.alasan, balon: j?.balon ?? s.gambar.balon };
}
/** Tulisan tombol untuk jawaban yang benar */
export const kataJawaban = (i: IdSoal): string => (soal(i).jawaban === 'boleh' ? t.boleh : t.jangan);
