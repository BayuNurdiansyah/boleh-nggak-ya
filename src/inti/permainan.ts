// Aturan main. Tidak menyentuh layar, suara, atau penyimpanan, jadi mudah diuji.
import { PULAU, PULAU_AKHIR, pulau, type IdPulau, type Pulau } from '../data/pulau';
import { soal, type IdSoal, type Jawaban } from '../data/soal';
import { kocok, type Acak } from './acak';
import type { Kemajuan } from './simpanan';

export const NYAWA = 3;
/** Minimal soal Boleh dan soal Jangan dalam sekali main, supaya tidak bisa asal pencet */
const MIN_TIAP_JAWABAN = 2;
/** Paling banyak soal ulangan yang diselipkan dalam sekali main */
const MAKS_ULANG = 2;

export interface Sesi {
  pulau: IdPulau;
  urutan: IdSoal[];
  no: number;
  nyawa: number;
  /** true = benar, satu nilai per soal yang sudah dijawab */
  hasil: boolean[];
}

export const soalSekarang = (s: Sesi): IdSoal => s.urutan[s.no];
export const sudahDijawab = (s: Sesi): boolean => s.hasil.length > s.no;
export const selesai = (s: Sesi): boolean => sudahDijawab(s) && (s.nyawa === 0 || s.no + 1 >= s.urutan.length);

/** Memilih soal: soal yang terakhir salah didahulukan, sisanya acak dan seimbang */
export function pilihSoal(p: Pulau, ulang: readonly IdSoal[] = [], acak: Acak = Math.random): IdSoal[] {
  const kolam = kocok(p.soal, acak);
  const pilih = kolam.filter((id) => ulang.includes(id)).slice(0, MAKS_ULANG);
  for (const j of ['boleh', 'jangan'] as Jawaban[]) {
    const punya = pilih.filter((id) => soal(id).jawaban === j).length;
    const calon = kolam.filter((id) => soal(id).jawaban === j && !pilih.includes(id));
    pilih.push(...calon.slice(0, Math.max(0, MIN_TIAP_JAWABAN - punya)));
  }
  pilih.push(...kolam.filter((id) => !pilih.includes(id)).slice(0, Math.max(0, p.jumlah - pilih.length)));
  return kocok(pilih, acak);
}

export function buatSesi(id: IdPulau, ulang: readonly IdSoal[] = [], acak: Acak = Math.random): Sesi {
  return { pulau: id, urutan: pilihSoal(pulau(id), ulang, acak), no: 0, nyawa: NYAWA, hasil: [] };
}

export function jawab(s: Sesi, pilihan: Jawaban): Sesi {
  if (sudahDijawab(s) || s.nyawa === 0) return s;
  const benar = soal(soalSekarang(s)).jawaban === pilihan;
  return { ...s, hasil: [...s.hasil, benar], nyawa: benar ? s.nyawa : s.nyawa - 1 };
}

export const maju = (s: Sesi): Sesi => (sudahDijawab(s) && !selesai(s) ? { ...s, no: s.no + 1 } : s);

/** 3 kalau sempurna, turun satu tiap salah, 0 kalau nyawa habis */
export const bintangSesi = (s: Sesi): number => (s.nyawa === 0 ? 0 : 3 - (NYAWA - s.nyawa));

export function terbuka(id: IdPulau, k: Kemajuan): boolean {
  return id !== PULAU_AKHIR || k.bukaSemua || PULAU.every((p) => p.id === PULAU_AKHIR || (k.bintang[p.id] ?? 0) > 0);
}

/** Pulau berikutnya yang belum berbintang, dimulai dari pulau setelah ini */
export function pulauBerikut(id: IdPulau, k: Kemajuan): Pulau | undefined {
  const i = PULAU.findIndex((p) => p.id === id);
  return [...PULAU.slice(i + 1), ...PULAU.slice(0, i)].find((p) => !k.bintang[p.id] && terbuka(p.id, k));
}

export function catatJawaban(k: Kemajuan, id: IdSoal, benar: boolean): Kemajuan {
  const ulang = k.ulang.filter((x) => x !== id);
  return benar ? { ...k, ulang } : { ...k, ulang: [...ulang, id], salah: { ...k.salah, [id]: (k.salah[id] ?? 0) + 1 } };
}

export function catatHasil(k: Kemajuan, s: Sesi): Kemajuan {
  const b = bintangSesi(s);
  return b > (k.bintang[s.pulau] ?? 0) ? { ...k, bintang: { ...k.bintang, [s.pulau]: b } } : k;
}

export const totalBintang = (k: Kemajuan): number => PULAU.reduce((n, p) => n + (k.bintang[p.id] ?? 0), 0);

/** Soal yang paling sering salah, untuk bahan obrolan orang tua */
export function soalTersulit(k: Kemajuan, maks = 4): IdSoal[] {
  return (Object.keys(k.salah) as IdSoal[]).sort((a, b) => (k.salah[b] ?? 0) - (k.salah[a] ?? 0)).slice(0, maks);
}
