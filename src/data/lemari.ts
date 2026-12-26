// Baju dan topi Momo. Terbuka dari jumlah bintang, tidak pernah dibeli.
export type Jenis = 'topi' | 'baju' | 'kacamata';
export const BARANG = {
  caping: { jenis: 'topi', butuh: 1 },
  kaus: { jenis: 'baju', butuh: 2 },
  blangkon: { jenis: 'topi', butuh: 3 },
  bulat: { jenis: 'kacamata', butuh: 4 },
  lurik: { jenis: 'baju', butuh: 6 },
  hitam: { jenis: 'kacamata', butuh: 8 },
  jubah: { jenis: 'baju', butuh: 10 },
  wisuda: { jenis: 'topi', butuh: 12 },
  mahkota: { jenis: 'topi', butuh: 14 }
} as const satisfies Record<string, { jenis: Jenis; butuh: number }>;

export type IdBarang = keyof typeof BARANG;
export type Dandanan = Partial<Record<Jenis, IdBarang>>;
export const SEMUA_BARANG = Object.keys(BARANG) as IdBarang[];
export const adaBarang = (x: unknown): x is IdBarang => typeof x === 'string' && Object.prototype.hasOwnProperty.call(BARANG, x);

export const terbukaBarang = (id: IdBarang, bintang: number): boolean => bintang >= BARANG[id].butuh;
/** Barang yang baru terbuka setelah jumlah bintang naik */
export const barangBaru = (dari: number, ke: number): IdBarang[] => SEMUA_BARANG.filter((b) => BARANG[b].butuh > dari && BARANG[b].butuh <= ke);
/** Memakai barang, atau melepasnya kalau sudah dipakai */
export function gantiDandanan(d: Dandanan, id: IdBarang): Dandanan {
  const j = BARANG[id].jenis, baru = { ...d };
  if (baru[j] === id) delete baru[j]; else baru[j] = id;
  return baru;
}
