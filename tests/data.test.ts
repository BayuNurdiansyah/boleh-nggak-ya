import { describe, expect, it } from 'vitest';
import { PULAU } from '../src/data/pulau';
import { SOAL, soal, type IdSoal } from '../src/data/soal';
import { gambarSoal } from '../src/gambar/adegan';
import { KEMAJUAN_AWAL, rapikan } from '../src/inti/simpanan';

const semua = Object.keys(SOAL) as IdSoal[];

describe('bank soal', () => {
  it('setiap soal terpakai tepat di satu pulau', () => {
    expect(PULAU.flatMap((p) => p.soal).sort()).toEqual([...semua].sort());
  });
  it.each(semua)('%s cukup pendek untuk anak dan punya gambar', (id) => {
    const s = soal(id);
    expect(s.cerita.length).toBeLessThanOrEqual(110);
    expect(s.tanya.length).toBeLessThanOrEqual(28);
    expect(s.tanya.endsWith('?')).toBe(true);
    expect(s.alasan.length).toBeLessThanOrEqual(110);
    expect(gambarSoal(id)).not.toMatch(/undefined|NaN/);
  });
});

describe('simpanan', () => {
  it.each([null, 5, 'x', [], { bintang: 'a', salah: [1], ulang: {}, siap: 1, nama: 9, grafis: 'z' }])('data rusak %j kembali ke awal', (d) => {
    expect(rapikan(d)).toEqual(KEMAJUAN_AWAL);
  });
  it('membaca data versi lama dan membuang yang tidak dikenal', () => {
    const k = rapikan({ b: { teman: 3, palsu: 2, sehat: 99 }, salah: { r1: 2, zz: 4 }, semua: true, auto: true, cek: [1] });
    expect(k.bintang).toEqual({ teman: 3, sehat: 3 });
    expect(k.salah).toEqual({ r1: 2 });
    expect([k.bukaSemua, k.bacakan, k.siap]).toEqual([true, true, [1]]);
  });
});
