import { afterEach, describe, expect, it } from 'vitest';
import { isiSoal, kataJawaban, setBahasa, t } from '../src/bahasa';
import { id } from '../src/bahasa/id';
import { jv, SOAL_JV } from '../src/bahasa/jv';
import { SOAL, soal, type IdSoal } from '../src/data/soal';
import { gambarSoal } from '../src/gambar/adegan';

const semua = Object.keys(SOAL) as IdSoal[];
afterEach(() => setBahasa('id'));

/** Bentuk kamus: kunci, jenis nilai, dan panjang larik */
const bentuk = (x: unknown): unknown => (Array.isArray(x) ? x.map(bentuk) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, bentuk(v)])) : typeof x);

describe('bahasa Jawa', () => {
  it('isi kamusnya sama lengkap dengan bahasa Indonesia', () => { expect(bentuk(jv)).toEqual(bentuk(id)); });
  it('berganti bahasa mengubah tulisan dan soal', async () => {
    await setBahasa('jv');
    expect(t.boleh).toBe('Oleh'); expect(kataJawaban('r2')).toBe('Aja'); expect(isiSoal('t1').tanya).toBe(SOAL_JV.t1.tanya);
    await setBahasa('id'); expect(t.boleh).toBe('Boleh'); expect(isiSoal('t1').tanya).toBe(soal('t1').tanya);
  });
  it.each(semua)('%s cukup pendek dan gambarnya utuh', async (i) => {
    await setBahasa('jv');
    const s = isiSoal(i);
    expect(s.cerita.length).toBeLessThanOrEqual(110); expect(s.tanya.length).toBeLessThanOrEqual(28); expect(s.tanya.endsWith('?')).toBe(true); expect(s.alasan.length).toBeLessThanOrEqual(110);
    expect((s.balon ?? '').length).toBeLessThanOrEqual(18); expect(gambarSoal(i)).not.toMatch(/undefined|NaN/);
  });
});
