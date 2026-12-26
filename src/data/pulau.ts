import type { IdSoal } from './soal';

export type IdPulau = 'teman' | 'rahasia' | 'belanja' | 'sehat' | 'jebakan';

export interface Pulau {
  id: IdPulau;
  nama: string;
  /** Warna langit saat berada di pulau ini */
  langit: string;
  /** Satu kalimat yang harus diingat anak */
  aturan: string;
  /** Berapa soal yang muncul dalam sekali main */
  jumlah: number;
  soal: IdSoal[];
}

export const PULAU: Pulau[] = [
  {
    id: 'teman',
    nama: 'Pulau Teman',
    langit: '#2ba8e8',
    aturan: 'Orang yang baru dikenal di internet tetap orang asing.',
    jumlah: 6,
    soal: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8']
  },
  {
    id: 'rahasia',
    nama: 'Pulau Rahasia',
    langit: '#3f8fe6',
    aturan: 'Password, alamat, sekolah, dan foto itu rahasia.',
    jumlah: 6,
    soal: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8']
  },
  {
    id: 'belanja',
    nama: 'Pulau Belanja',
    langit: '#1fb0c9',
    aturan: 'Tanya orang tua sebelum klik hadiah atau membeli.',
    jumlah: 6,
    soal: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8']
  },
  {
    id: 'sehat',
    nama: 'Pulau Sehat',
    langit: '#35a6d6',
    aturan: 'Kalau capek, berhenti. Kalau takut, cerita.',
    jumlah: 6,
    soal: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']
  },
  {
    id: 'jebakan',
    nama: 'Pulau Jebakan',
    langit: '#6c5bd0',
    aturan: 'Kalau ragu, berhenti dulu dan tanya orang tua.',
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
