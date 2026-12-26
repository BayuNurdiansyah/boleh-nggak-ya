import { describe, expect, it } from 'vitest';
import { PULAU, pulau } from '../src/data/pulau';
import { soal, type IdSoal } from '../src/data/soal';
import { bintangSesi, buatSesi, catatHasil, catatJawaban, jawab, maju, NYAWA, pilihSoal, pulauBerikut, selesai, soalSekarang, soalTersulit, terbuka, totalBintang, type Sesi } from '../src/inti/permainan';
import { rapikan } from '../src/inti/simpanan';

const kosong = () => rapikan({});
function mainkan(s: Sesi, salahDi: number[]): Sesi {
  for (let i = 0; !selesai(s); i++) {
    if (i) s = maju(s);
    const b = soal(soalSekarang(s)).jawaban;
    s = jawab(s, salahDi.includes(i) ? (b === 'boleh' ? 'jangan' : 'boleh') : b);
  }
  return s;
}

describe('pilih soal', () => {
  it('jumlahnya pas, tidak kembar, dan jawabannya seimbang', () => {
    for (const p of PULAU) for (let i = 0; i < 300; i++) {
      const u = pilihSoal(p);
      expect(u).toHaveLength(p.jumlah);
      expect(new Set(u).size).toBe(p.jumlah);
      const boleh = u.filter((x) => soal(x).jawaban === 'boleh').length;
      expect(boleh).toBeGreaterThanOrEqual(2);
      expect(p.jumlah - boleh).toBeGreaterThanOrEqual(2);
    }
  });
  it('soal yang tadi salah muncul lagi, paling banyak dua yang dijamin', () => {
    const ulang: IdSoal[] = ['t2', 't7', 'r1'];
    for (let i = 0; i < 100; i++) expect(pilihSoal(pulau('teman'), ulang)).toEqual(expect.arrayContaining(['t2', 't7']));
  });
});

describe('sesi', () => {
  it('3 bintang tanpa salah, turun satu tiap salah', () => {
    expect(bintangSesi(mainkan(buatSesi('teman'), []))).toBe(3);
    expect(bintangSesi(mainkan(buatSesi('teman'), [0]))).toBe(2);
    expect(bintangSesi(mainkan(buatSesi('teman'), [0, 5]))).toBe(1);
  });
  it('berhenti saat nyawa habis dan tidak dapat bintang', () => {
    const s = mainkan(buatSesi('jebakan'), [0, 1, 2]);
    expect(s.hasil).toHaveLength(NYAWA);
    expect(s.nyawa).toBe(0);
    expect(bintangSesi(s)).toBe(0);
  });
  it('soal yang sama tidak bisa dijawab dua kali, dan tidak bisa maju sebelum menjawab', () => {
    const s = buatSesi('sehat');
    expect(maju(s)).toBe(s);
    const a = jawab(s, 'boleh');
    expect(jawab(a, 'jangan')).toBe(a);
  });
});

describe('kemajuan', () => {
  it('pulau akhir terkunci sampai empat pulau lain berbintang', () => {
    let k = kosong();
    for (const p of PULAU.slice(0, 4)) { expect(terbuka('jebakan', k)).toBe(false); k = { ...k, bintang: { ...k.bintang, [p.id]: 1 } }; }
    expect(terbuka('jebakan', k)).toBe(true);
    expect(pulauBerikut('teman', k)?.id).toBe('jebakan');
    expect(terbuka('jebakan', { ...kosong(), bukaSemua: true })).toBe(true);
  });
  it('bintang terbaik tidak tertimpa hasil yang lebih rendah', () => {
    let k = catatHasil(kosong(), mainkan(buatSesi('teman'), []));
    k = catatHasil(k, mainkan(buatSesi('teman'), [0, 1]));
    expect(k.bintang.teman).toBe(3);
    expect(totalBintang(k)).toBe(3);
  });
  it('soal salah masuk daftar ulang dan keluar setelah benar', () => {
    let k = catatJawaban(kosong(), 'r2', false);
    k = catatJawaban(catatJawaban(k, 'b1', false), 'r2', false);
    expect(soalTersulit(k)).toEqual(['r2', 'b1']);
    expect(catatJawaban(k, 'r2', true).ulang).toEqual(['b1']);
  });
});
