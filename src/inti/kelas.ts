// Aturan Mode Kelas: satu layar, satu sampai empat tim, tanpa nyawa. Tidak menyentuh kemajuan anak.
import { PULAU, pulau, type IdPulau } from '../data/pulau';
import { soal, type IdSoal, type Jawaban } from '../data/soal';
import { kocok, type Acak } from './acak';

export interface AturanKelas { tim: number; sumber: IdPulau | 'campur'; jumlah: number }
export interface SesiKelas {
  aturan: AturanKelas; urutan: IdSoal[]; no: number;
  pilihan: (Jawaban | null)[]; terbuka: boolean; skor: number[];
  /** berapa tim yang salah di tiap soal yang sudah dibuka */
  salah: Partial<Record<IdSoal, number>>;
}

/** Soal dibagi serata mungkin antara Boleh dan Jangan */
export function pilihSoalKelas({ sumber, jumlah }: AturanKelas, acak: Acak = Math.random): IdSoal[] {
  const kolam = kocok(sumber === 'campur' ? PULAU.flatMap((p) => p.soal) : pulau(sumber).soal, acak);
  const boleh = kolam.filter((i) => soal(i).jawaban === 'boleh'), jangan = kolam.filter((i) => soal(i).jawaban === 'jangan'), n = Math.min(jumlah, kolam.length), b = Math.min(boleh.length, Math.floor(n / 2));
  const a = [...boleh.slice(0, b), ...jangan.slice(0, n - b)];
  return kocok([...a, ...kolam.filter((i) => !a.includes(i)).slice(0, n - a.length)], acak);
}
export const buatKelas = (aturan: AturanKelas, acak?: Acak): SesiKelas => ({ aturan, urutan: pilihSoalKelas(aturan, acak), no: 0, pilihan: Array<Jawaban | null>(aturan.tim).fill(null), terbuka: false, skor: Array<number>(aturan.tim).fill(0), salah: {} });
export const soalKelas = (k: SesiKelas): IdSoal => k.urutan[k.no];
export const siapBuka = (k: SesiKelas): boolean => !k.terbuka && k.pilihan.every((p) => p !== null);
export const kelasSelesai = (k: SesiKelas): boolean => k.terbuka && k.no + 1 >= k.urutan.length;

export const pilihTim = (k: SesiKelas, tim: number, j: Jawaban): SesiKelas => (k.terbuka || tim < 0 || tim >= k.aturan.tim ? k : { ...k, pilihan: k.pilihan.map((p, i) => (i === tim ? j : p)) });
export function bukaJawaban(k: SesiKelas): SesiKelas {
  if (!siapBuka(k)) return k;
  const id = soalKelas(k), benar = k.pilihan.map((p) => p === soal(id).jawaban), n = benar.filter((b) => !b).length;
  return { ...k, terbuka: true, skor: k.skor.map((s, i) => s + (benar[i] ? 1 : 0)), salah: n ? { ...k.salah, [id]: n } : k.salah };
}
export const soalBerikut = (k: SesiKelas): SesiKelas => (k.terbuka && !kelasSelesai(k) ? { ...k, no: k.no + 1, terbuka: false, pilihan: k.pilihan.map(() => null) } : k);
/** Indeks tim dengan skor tertinggi, bisa lebih dari satu */
export const juara = (k: SesiKelas): number[] => { const m = Math.max(...k.skor); return k.skor.flatMap((s, i) => (s === m ? [i] : [])); };
