// Kemajuan anak disimpan di perangkat ini saja (localStorage). Tidak ada yang dikirim ke server.
import { adaPulau, type IdPulau } from '../data/pulau';
import { adaSoal, type IdSoal } from '../data/soal';
import { adaBarang, BARANG, type Dandanan, type Jenis } from '../data/lemari';
import { adaBahasa, type KodeBahasa } from '../bahasa';

export type Grafis = 'auto' | 'indah' | 'ringan' | '2d';

export interface Kemajuan {
  bintang: Partial<Record<IdPulau, number>>;
  salah: Partial<Record<IdSoal, number>>;
  /** Soal yang jawaban terakhirnya salah, akan muncul lagi */
  ulang: IdSoal[];
  /** Checklist di halaman orang tua */
  siap: number[];
  nama: string;
  sudahKenalan: boolean;
  bukaSemua: boolean;
  bacakan: boolean;
  bunyi: boolean;
  grafis: Grafis;
  bahasa: KodeBahasa;
  dandanan: Dandanan;
}

export const KEMAJUAN_AWAL: Kemajuan = {
  bintang: {}, salah: {}, ulang: [], siap: [], nama: '', sudahKenalan: false,
  bukaSemua: false, bacakan: false, bunyi: true, grafis: 'auto', bahasa: 'id', dandanan: {}
};

const KUNCI = 'boleh-nggak-ya';
const GRAFIS: Grafis[] = ['auto', 'indah', 'ringan', '2d'];
/** Barang yang diganti sejak v1.4.3, supaya yang sedang memakainya tidak kehilangan */
const GANTI_NAMA: Record<string, string> = { blangkon: 'koboi', lurik: 'kotak' };
const objek = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {});
const angka = (v: unknown, maks: number): number => (typeof v === 'number' && isFinite(v) ? Math.max(0, Math.min(maks, Math.round(v))) : 0);

/** Membaca data apa pun dengan aman, termasuk data rusak atau dari versi lama */
export function rapikan(mentah: unknown): Kemajuan {
  const d = objek(mentah);
  const k: Kemajuan = { ...KEMAJUAN_AWAL, bintang: {}, salah: {}, ulang: [], siap: [], dandanan: {} };
  for (const [id, n] of Object.entries(objek(d.bintang ?? d.b))) if (adaPulau(id) && angka(n, 3)) k.bintang[id] = angka(n, 3);
  for (const [id, n] of Object.entries(objek(d.salah))) if (adaSoal(id) && angka(n, 999)) k.salah[id] = angka(n, 999);
  if (Array.isArray(d.ulang)) k.ulang = d.ulang.filter((x): x is IdSoal => typeof x === 'string' && adaSoal(x));
  const siap = d.siap ?? d.cek;
  if (Array.isArray(siap)) k.siap = siap.filter((x): x is number => typeof x === 'number');
  if (typeof d.nama === 'string') k.nama = d.nama.slice(0, 18);
  k.sudahKenalan = d.sudahKenalan === true;
  k.bukaSemua = (d.bukaSemua ?? d.semua) === true;
  k.bacakan = (d.bacakan ?? d.auto) === true;
  k.bunyi = d.bunyi !== false;
  if (GRAFIS.includes(d.grafis as Grafis)) k.grafis = d.grafis as Grafis;
  if (adaBahasa(d.bahasa)) k.bahasa = d.bahasa;
  for (const [j, lama] of Object.entries(objek(d.dandanan))) { const b = GANTI_NAMA[String(lama)] ?? lama; if (adaBarang(b) && BARANG[b].jenis === j) k.dandanan[j as Jenis] = b; }
  return k;
}

export function muat(): Kemajuan {
  try { return rapikan(JSON.parse(localStorage.getItem(KUNCI) ?? '{}')); } catch { return rapikan({}); }
}
export function simpan(k: Kemajuan): void {
  try { localStorage.setItem(KUNCI, JSON.stringify(k)); } catch { /* mode privat: main tetap jalan, hanya tidak tersimpan */ }
}
