import type { IdSoal } from './soal';

export type IdPulau = 'teman' | 'rahasia' | 'belanja' | 'sehat' | 'jebakan';

/** Nama dan aturan tiap pulau ada di src/bahasa */
export interface Pulau {
  id: IdPulau;
  /** Warna langit saat berada di pulau ini */
  langit: string;
  /** Berapa soal yang muncul dalam sekali main */
  jumlah: number;
  soal: IdSoal[];
}

export const PULAU: Pulau[] = [
  {
    id: 'teman',
    langit: '#2ba8e8',
    jumlah: 6,
    soal: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8']
  },
  {
    id: 'rahasia',
    langit: '#3f8fe6',
    jumlah: 6,
    soal: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8']
  },
  {
    id: 'belanja',
    langit: '#1fb0c9',
    jumlah: 6,
    soal: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8']
  },
  {
    id: 'sehat',
    langit: '#35a6d6',
    jumlah: 6,
    soal: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']
  },
  {
    id: 'jebakan',
    langit: '#6c5bd0',
    jumlah: 8,
    soal: ['j1', 'j2', 'j3', 'j4', 'j5', 'j6', 'j7', 'j8', 'j9', 'j10']
  }
];

/** Pulau terakhir, terbuka setelah semua pulau lain mendapat bintang */
export const PULAU_AKHIR: IdPulau = 'jebakan';
export const BINTANG_MAKS = PULAU.length * 3;

export function pulau(id: IdPulau): Pulau {
  const p = PULAU.find((x) => x.id === id);
  if (!p) throw new Error('Pulau tidak dikenal: ' + id);
  return p;
}
export const adaPulau = (id: unknown): id is IdPulau => PULAU.some((p) => p.id === id);
