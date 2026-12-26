import { afterEach, describe, expect, it } from 'vitest';
import { isiSoal, kataJawaban, setBahasa, t } from '../src/bahasa';
import { id } from '../src/bahasa/id';
import { en, SOAL_EN } from '../src/bahasa/en';
import { jv, SOAL_JV } from '../src/bahasa/jv';
import { SOAL, soal, type IdSoal } from '../src/data/soal';
import { gambarSoal } from '../src/gambar/adegan';

const semua = Object.keys(SOAL) as IdSoal[];
afterEach(() => setBahasa('id'));

/** Bentuk kamus: kunci, jenis nilai, dan panjang larik */
const bentuk = (x: unknown): unknown => (Array.isArray(x) ? x.map(bentuk) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, bentuk(v)])) : typeof x);

describe.each([['jv', jv, SOAL_JV], ['en', en, SOAL_EN]] as const)('bahasa %s', (kode, kamus, daftar) => {
  it('isi kamusnya sama lengkap dengan bahasa Indonesia', () => { expect(bentuk(kamus)).toEqual(bentuk(id)); });
  it('berganti bahasa mengubah tulisan dan soal', async () => {
    await setBahasa(kode);
    expect(t.boleh).toBe(kamus.boleh); expect(kataJawaban('r2')).toBe(kamus.jangan); expect(isiSoal('t1').tanya).toBe(daftar.t1.tanya);
    await setBahasa('id'); expect(t.boleh).toBe('Boleh'); expect(isiSoal('t1').tanya).toBe(soal('t1').tanya);
  });
  it.each(semua)('%s cukup pendek dan gambarnya utuh', async (i) => {
    await setBahasa(kode);
    const s = isiSoal(i);
    expect(s.cerita.length).toBeLessThanOrEqual(110); expect(s.tanya.length).toBeLessThanOrEqual(28); expect(s.tanya.endsWith('?')).toBe(true); expect(s.alasan.length).toBeLessThanOrEqual(110);
    expect((s.balon ?? '').length).toBeLessThanOrEqual(18); expect(gambarSoal(i)).not.toMatch(/undefined|NaN/);
  });
});

describe('unggah-ungguh basa Jawa', () => {
  it('halaman orang tua tidak tercampur ngoko', () => {
    const { kalimat, sapa, konten, nomor, grafis: _, ...lain } = jv.ortu;
    // Kalimat pembuka (kolom pertama) memang ngoko, karena diucapkan orang tua ke anak
    const teks = [...Object.values(lain).flat(), ...kalimat.map((k) => k[1]), sapa('', ''), konten(''), nomor('')].join(' ').toLowerCase();
    expect(teks.match(/\b(ora|sing|lan|kanggo|karo|iki|kuwi|marang|yen|wis|durung|arep|bisa|omah|weruh|krungu|takon|crita|kowe|menehi|njupuk|dhuwit|wong|bocah|anak|banjur|saka|supaya|utawa|kabeh|maneh|di\w+ake)\b/g)).toBeNull();
  });
  it('anak memakai krama andhap kepada orang tua dan guru', () => {
    const teks = Object.values(SOAL_JV).map((s) => `${s.cerita} ${s.tanya} ${s.alasan}`).join(' ');
    expect(teks.match(/\b(takon|kandha|njaluk|crita|critakna|wenehna)( \w+)? (marang )?(Ibu|Bapak|Bu Guru|guru|wong tuwa\w*)\b/g)).toBeNull();
  });
});
