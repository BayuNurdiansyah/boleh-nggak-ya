// Mode Kelas: dimainkan bersama lewat proyektor. Diunduh hanya saat dibuka.
import '../gaya/kelas.css';
import { gsap } from 'gsap';
import type { Aplikasi } from '../aplikasi';
import { isiSoal, kataJawaban, t } from '../bahasa';
import { PULAU, pulau, type IdPulau } from '../data/pulau';
import type { IdSoal, Jawaban } from '../data/soal';
import { gambarSoal } from '../gambar/adegan';
import { CENTANG, SILANG } from '../gambar/ikon';
import { bukaJawaban, buatKelas, juara, kelasSelesai, pilihTim, siapBuka, soalBerikut, soalKelas, type AturanKelas, type SesiKelas } from '../inti/kelas';
import { panggung, tanpaGerak } from '../panggung';
import { efek } from '../suara/efek';
import { aman, konfeti, masuk, satu } from './alat';
import { ulasan } from './hasil';

const DETIK = 10, JUMLAH = [5, 8, 10];
const pulauSoal = (id: IdSoal): IdPulau => PULAU.find((p) => p.soal.includes(id))!.id;

export class ModeKelas {
  private aturan: AturanKelas = { tim: 2, sumber: 'campur', jumlah: 8 };
  private sesi: SesiKelas | null = null;
  private bagian: 'atur' | 'soal' | 'akhir' = 'atur';
  private jam = 0; private sisa = 0; private sibuk = false;

  constructor(private a: Aplikasi) {}

  judul(): string { return this.bagian === 'soal' && this.sesi ? t.kelas.soalKe(this.sesi.no + 1, this.sesi.urutan.length) : t.kelas.judul; }
  private namaTim(i: number): string { return this.aturan.tim === 1 ? t.kelas.kelasKita : t.kelas.namaTim[i]; }
  tutup(): void { clearInterval(this.jam); this.jam = 0; }

  gambar(): void { ({ atur: () => this.gambarAtur(), soal: () => this.gambarSoal(), akhir: () => this.gambarAkhir() })[this.bagian](); }

  private gambarAtur(): void {
    const k = t.kelas, r = this.aturan;
    const chip = (kunci: string, nilai: string | number, teks: string, pilih: boolean) => `<button class="chip" data-atur="${kunci}" data-nilai="${nilai}" aria-pressed="${pilih}">${teks}</button>`;
    satu('#isi')!.innerHTML = `<section class="arena kelas"><div class="kartu atur"><h2>${k.judul}</h2><p>${k.ajakan}</p>
      <fieldset><legend>${k.tim}</legend>${[1, 2, 3, 4].map((n) => chip('tim', n, n === 1 ? k.satu : k.nTim(n), r.tim === n)).join('')}</fieldset>
      <fieldset><legend>${k.sumber}</legend>${chip('sumber', 'campur', k.campur, r.sumber === 'campur')}${PULAU.map((p) => chip('sumber', p.id, t.pulau[p.id].nama, r.sumber === p.id)).join('')}</fieldset>
      <fieldset><legend>${k.jumlah}</legend>${JUMLAH.map((n) => chip('jumlah', n, String(n), r.jumlah === n)).join('')}</fieldset>
      <button class="btn kuning" data-kelas="mulai">${k.mulai}</button></div></section>`;
  }

  private barisTim(): string {
    const s = this.sesi!, k = t.kelas, id = soalKelas(s);
    return s.pilihan.map((p, i) => {
      const tepat = s.terbuka && p === (kataJawaban(id) === t.boleh ? 'boleh' : 'jangan');
      const tombol = (j: Jawaban, teks: string, ikon: string) => `<button class="btn ${j === 'boleh' ? 'hijau' : 'merah'}" data-tim="${i}" data-jawab="${j}" aria-pressed="${p === j}" aria-label="${this.namaTim(i)}: ${teks}" ${s.terbuka ? 'disabled' : ''}>${ikon}${teks}</button>`;
      const kepala = this.aturan.tim === 1 ? '' : `<span class="nama">${k.namaTim[i]}<b>${s.skor[i]}</b></span>`;
      return `<div class="tim t${i}${p ? ' sudah' : ''}${s.terbuka ? (tepat ? ' tepat' : ' meleset') : ''}">${kepala}<div class="pilih">${tombol('boleh', t.boleh, CENTANG)}${tombol('jangan', t.jangan, SILANG)}</div></div>`;
    }).join('');
  }
  private bawah(): string {
    const s = this.sesi!, k = t.kelas;
    if (s.terbuka) return `<button class="btn" data-kelas="terus">${kelasSelesai(s) ? k.hasil : t.lanjut}</button>`;
    const waktu = this.jam ? `<div class="waktu" role="timer"><b>${this.sisa}</b><span>${k.waktu}</span></div>` : `<button class="btn putih" data-kelas="hitung">${k.hitung}</button>`;
    return `${waktu}<button class="btn kuning" data-kelas="buka" ${siapBuka(s) ? '' : 'disabled'}>${k.buka}</button>`;
  }
  private gambarSoal(): void {
    const s = this.sesi!, id = soalKelas(s), q = isiSoal(id);
    satu('#isi')!.innerHTML = `<section class="arena kelas"><div class="kartu main"><div class="atas">${gambarSoal(id)}<div class="teks"><p>${q.cerita}</p><h2 tabindex="-1">${q.tanya}</h2></div></div><div class="balas"></div><div class="tims n${this.aturan.tim}">${this.barisTim()}</div><p class="bantu"></p><div class="bawah">${this.bawah()}</div></div></section>`;
    this.bantu();
    masuk('.kartu', { x: 160, rotationY: -30, opacity: 0, duration: 0.6, ease: 'back.out(1.3)' });
  }
  private bantu(): void { const s = this.sesi!, e = satu('.bantu'); if (e) e.textContent = s.terbuka || siapBuka(s) ? '' : this.aturan.tim === 1 ? t.kelas.bantu : t.kelas.pilihDulu; }
  private segarkan(): void { const s = satu('.tims'), b = satu('.bawah'); if (s) s.innerHTML = this.barisTim(); if (b) b.innerHTML = this.bawah(); this.bantu(); }

  private gambarAkhir(): void {
    const s = this.sesi!, k = t.kelas, m = juara(s), n = s.urutan.length, satuKelas = this.aturan.tim === 1;
    const judul = satuKelas ? t.hasil.judul[Math.min(3, Math.floor((s.skor[0] / n) * 3.01))] : m.length > 1 ? k.seri(m.map((i) => k.namaTim[i])) : k.juara(k.namaTim[m[0]]);
    const bahas = (Object.keys(s.salah) as IdSoal[]).sort((a, b) => (s.salah[b] ?? 0) - (s.salah[a] ?? 0)).slice(0, 3);
    satu('#isi')!.innerHTML = `<section class="arena kelas"><div class="kartu akhir"><h2>${judul}</h2>${satuKelas ? `<p>${k.skorKelas(s.skor[0], n)}</p>` : ''}
      <div class="papan">${s.skor.map((x, i) => `<div class="t${i}"><span>${aman(this.namaTim(i))}</span><i><u style="width:${Math.max(4, (x / n) * 100)}%"></u></i><b>${x}</b></div>`).join('')}</div>
      ${bahas.length ? `<h3>${k.bahas}</h3><ul class="ulasan">${bahas.map(ulasan).join('')}</ul>` : ''}<div class="dua"><button class="btn kuning" data-kelas="lagi">${k.lagi}</button><button class="btn pucat" data-aksi="keawal">${k.selesai}</button></div></div></section>`;
    masuk('.kartu', { y: 120, scale: 0.85, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' });
    if (!tanpaGerak) gsap.from('.papan u', { width: 0, duration: 1, stagger: 0.15, delay: 0.4, ease: 'power3.out' });
  }

  private hitung(): void {
    this.tutup(); this.sisa = DETIK; efek.klik();
    this.jam = window.setInterval(() => {
      this.sisa--; const b = satu('.waktu b');
      if (this.sisa <= 0) { this.tutup(); efek.menang(); const w = satu('.waktu'); if (w) w.innerHTML = `<span>${t.kelas.habis}</span>`; return; }
      if (b) b.textContent = String(this.sisa); if (this.sisa <= 3) efek.klik();
      if (!tanpaGerak) gsap.fromTo('.waktu b', { scale: 1.5 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
    }, 1000);
    this.segarkan();
  }
  private async keSoal(): Promise<void> {
    const p = pulau(pulauSoal(soalKelas(this.sesi!)));
    this.sibuk = true; this.bagian = 'soal'; panggung.suasana('tanya');
    if (!tanpaGerak && satu('.kartu')) await gsap.to('.kartu', { x: -260, rotation: -8, opacity: 0, duration: 0.26, ease: 'power2.in' });
    satu('#isi')!.innerHTML = ''; document.body.style.backgroundColor = p.langit; efek.lompat(); this.a.segarkanKepala();
    await panggung.pindah('main', p.id);
    this.sibuk = false; if (this.a.layar !== 'kelas') return;
    this.gambar(); satu('.kelas h2')?.focus({ preventScroll: true });
    if (this.a.data.bacakan) { const q = isiSoal(soalKelas(this.sesi!)); this.a.bacakan(`${q.cerita} ${q.tanya}`); }
  }
  private pilih(tim: number, j: Jawaban): void { this.sesi = pilihTim(this.sesi!, tim, j); efek.klik(); this.segarkan(); satu(`[data-tim="${tim}"][data-jawab=${j}]`)?.focus({ preventScroll: true }); }
  private buka(): void {
    const s = this.sesi!; if (!siapBuka(s)) return;
    this.tutup(); const baru = (this.sesi = bukaJawaban(s)), id = soalKelas(baru), benar = baru.skor.filter((x, i) => x > s.skor[i]).length, bagus = benar * 2 >= this.aturan.tim;
    satu('.balas')!.innerHTML = `<div class="balasan"><b>${t.soal.jawabannya(kataJawaban(id))}</b><p>${isiSoal(id).alasan}</p><p class="diskusi">${t.kelas.diskusi[baru.no % t.kelas.diskusi.length]}</p></div>`;
    this.segarkan(); panggung.suasana(bagus ? 'senang' : 'sedih'); if (bagus) { efek.benar(); void konfeti('jawaban', 0.6, 0.6); } else efek.salah();
    masuk('.balasan', { scale: 0.8, opacity: 0, duration: 0.5, ease: 'back.out(2)' }); satu('[data-kelas=terus]')?.focus({ preventScroll: true });
    satu('.balas')?.scrollIntoView({ block: 'nearest', behavior: tanpaGerak ? 'auto' : 'smooth' });
  }

  /** true kalau pencetan ini milik Mode Kelas */
  klik(e: HTMLElement): boolean {
    const d = e.dataset; if (this.sibuk) return !d.aksi;
    if (d.atur) {
      const n = d.nilai!; this.aturan = { ...this.aturan, [d.atur]: d.atur === 'sumber' ? n : Number(n) };
      efek.klik(); this.gambar(); satu(`[data-atur=${d.atur}][data-nilai="${n}"]`)?.focus({ preventScroll: true }); return true;
    }
    if (d.tim) { this.pilih(Number(d.tim), d.jawab as Jawaban); return true; }
    switch (d.kelas) {
      case 'mulai': case 'lagi':
        if (d.kelas === 'lagi') { this.bagian = 'atur'; panggung.suasana('sapa'); this.a.segarkanKepala(); this.gambar(); return true; }
        this.sesi = buatKelas(this.aturan); void this.keSoal(); return true;
      case 'hitung': this.hitung(); return true;
      case 'buka': this.buka(); return true;
      case 'terus':
        if (kelasSelesai(this.sesi!)) { this.bagian = 'akhir'; panggung.suasana('senang'); this.a.segarkanKepala(); this.gambar(); efek.menang(); void konfeti('pesta', 0, 0, 3); }
        else { this.sesi = soalBerikut(this.sesi!); void this.keSoal(); }
        return true;
    }
    return false;
  }
  /** Panah kiri dan kanan memilih jawaban saat bermain satu kelas */
  tombol(j: Jawaban): void { if (this.bagian === 'soal' && this.aturan.tim === 1 && this.sesi && !this.sesi.terbuka && !this.sibuk) this.pilih(0, j); }
}
