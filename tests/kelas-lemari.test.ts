import { describe, expect, it } from 'vitest';
import { BARANG, barangBaru, gantiDandanan, SEMUA_BARANG, terbukaBarang } from '../src/data/lemari';
import { BINTANG_MAKS, PULAU } from '../src/data/pulau';
import { soal, type Jawaban } from '../src/data/soal';
import { bukaJawaban, buatKelas, juara, kelasSelesai, pilihSoalKelas, pilihTim, siapBuka, soalBerikut, soalKelas } from '../src/inti/kelas';
import { rapikan } from '../src/inti/simpanan';

const lawan = (j: Jawaban): Jawaban => (j === 'boleh' ? 'jangan' : 'boleh');

describe('mode kelas', () => {
  it('jumlah soal pas, tidak kembar, dan seimbang untuk semua sumber', () => {
    for (const sumber of ['campur', ...PULAU.map((p) => p.id)] as const) for (const jumlah of [5, 8, 10]) for (let i = 0; i < 40; i++) {
      const u = pilihSoalKelas({ tim: 1, sumber, jumlah }), ada = sumber === 'campur' ? 42 : PULAU.find((p) => p.id === sumber)!.soal.length;
      expect(u).toHaveLength(Math.min(jumlah, ada)); expect(new Set(u).size).toBe(u.length);
      expect(u.filter((x) => soal(x).jawaban === 'boleh').length).toBeGreaterThanOrEqual(2);
    }
  });
  it('jawaban baru bisa dibuka setelah semua tim memilih, dan skor hanya untuk yang benar', () => {
    let k = buatKelas({ tim: 3, sumber: 'campur', jumlah: 5 }); const b = soal(soalKelas(k)).jawaban;
    k = pilihTim(pilihTim(k, 0, b), 1, lawan(b)); expect(siapBuka(k)).toBe(false); expect(bukaJawaban(k)).toBe(k);
    k = bukaJawaban(pilihTim(k, 2, b)); expect(k.skor).toEqual([1, 0, 1]); expect(k.salah[soalKelas(k)]).toBe(1);
    expect(pilihTim(k, 1, b)).toBe(k); expect(bukaJawaban(k)).toBe(k); expect(juara(k)).toEqual([0, 2]);
    k = soalBerikut(k); expect(k.no).toBe(1); expect(k.pilihan).toEqual([null, null, null]);
  });
  it('selesai di soal terakhir', () => {
    let k = buatKelas({ tim: 1, sumber: 'teman', jumlah: 5 });
    for (let i = 0; i < 5; i++) { if (i) k = soalBerikut(k); k = bukaJawaban(pilihTim(k, 0, soal(soalKelas(k)).jawaban)); }
    expect(kelasSelesai(k)).toBe(true); expect(k.skor).toEqual([5]); expect(soalBerikut(k)).toBe(k);
  });
});

describe('lemari Momo', () => {
  it('semua barang bisa didapat dengan bintang yang ada', () => { for (const b of SEMUA_BARANG) { expect(BARANG[b].butuh).toBeGreaterThan(0); expect(terbukaBarang(b, BINTANG_MAKS)).toBe(true); } });
  it('memberi tahu barang yang baru terbuka', () => { expect(barangBaru(0, 3)).toEqual(['caping', 'kaus', 'koboi']); expect(barangBaru(3, 3)).toEqual([]); });
  it('satu barang per jenis, dan pencet lagi untuk melepas', () => {
    const d = gantiDandanan(gantiDandanan({ topi: 'caping' }, 'koboi'), 'kotak'); expect(d).toEqual({ topi: 'koboi', baju: 'kotak' }); expect(gantiDandanan(d, 'kotak')).toEqual({ topi: 'koboi' });
  });
  it('data lemari yang rusak dibuang', () => { expect(rapikan({ dandanan: { topi: 'kotak', baju: 'kaus', x: 'caping' }, bahasa: 'xx' })).toMatchObject({ dandanan: { baju: 'kaus' }, bahasa: 'id' }); });
  it('blangkon dan lurik dari versi lama berganti ke barang penggantinya', () => { expect(rapikan({ dandanan: { topi: 'blangkon', baju: 'lurik' } }).dandanan).toEqual({ topi: 'koboi', baju: 'kotak' }); });
});
