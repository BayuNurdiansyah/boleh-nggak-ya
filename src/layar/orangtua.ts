// Halaman orang tua, diunduh hanya saat dibuka.
import '../gaya/orangtua.css';
import { gsap } from 'gsap';
import type { Aplikasi } from '../aplikasi';
import type { IdSoal } from '../data/soal';
import { soalTersulit } from '../inti/permainan';
import type { Grafis } from '../inti/simpanan';
import { panggung, tanpaGerak } from '../panggung';
import { bisaDipasang, pasangAplikasi } from '../pasang';
import { catatan, fokus, satu } from './alat';
import { ulasan } from './hasil';

const TOPIK_AWAL: IdSoal[] = ['r2', 's2', 'b1'];
const SIAP = [
  'Main bareng anak minimal sekali, supaya tahu game apa yang ia sukai.',
  'Cek batas umur game dan nyalakan kontrol orang tua.',
  'Atur siapa saja yang boleh mengobrol dengan anak di dalam game.',
  'Kunci pembayaran dengan PIN yang tidak diketahui anak.',
  'Sepakati jam main dan tempat menyimpan HP saat tidur.'
];
const GRAFIS: [Grafis, string][] = [['auto', 'Otomatis'], ['indah', '3D penuh'], ['ringan', '3D ringan'], ['2d', '2D, paling hemat']];
const cek = (id: string, data: string, nyala: boolean, teks: string) => `<li><label><input type="checkbox" id="${id}" ${data} ${nyala ? 'checked' : ''}><span>${teks}</span></label></li>`;

export function bukaOrangtua(a: Aplikasi): void {
  satu('#orangtua')?.remove(); panggung.jeda(true);
  const k = a.data, sulit = soalTersulit(k), d = document.createElement('div');
  d.id = 'orangtua'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Untuk orang tua');
  d.innerHTML = `<div class="kop"><button class="pil" data-aksi="tutup">Kembali ke permainan</button><h2>Untuk orang tua</h2><p>Verifikasi umur dan pengaturan aplikasi membantu, tetapi masih bisa ditembus. Kebiasaan aman tumbuh dari obrolan di rumah.</p></div>
  <section class="obrolan"><h3>${sulit.length ? 'Obrolkan ini, karena anak sempat keliru' : 'Tiga topik untuk mulai mengobrol'}</h3><ul>${(sulit.length ? sulit : TOPIK_AWAL).map(ulasan).join('')}</ul></section>
  <section class="duo"><div class="cek"><h3>Yang bisa disiapkan hari ini</h3><ul>${SIAP.map((t, i) => cek(`siap${i}`, `data-siap="${i}"`, k.siap.includes(i), t)).join('')}</ul></div>
  <div><h3>Kalimat pembuka yang enak</h3><ul><li><b>"Hari ini main sama siapa saja?"</b>Tanyakan dengan santai, bukan seperti memeriksa.</li><li><b>"Pernah ada yang minta hal aneh di game?"</b>Dengarkan sampai selesai sebelum memberi nasihat.</li><li><b>"Kalau ada yang bikin takut, cerita, ya. Kamu tidak akan dimarahi."</b>Anak bisa memilih diam karena takut HP-nya diambil.</li></ul></div></section>
  <section class="darurat duo"><div><h3>Kalau sudah telanjur terjadi</h3><ol><li>Tenangkan anak dan ucapkan terima kasih karena sudah cerita.</li><li>Simpan bukti: tangkapan layar, nama akun, dan nomor.</li><li>Blokir dan laporkan akunnya, lalu ganti password.</li><li>Kalau ada uang yang keluar, segera hubungi bank atau dompet digital.</li></ol></div>
  <div><h3>Tempat melapor</h3><ul><li><b>SAPA 129</b>Kekerasan terhadap anak, termasuk di internet. Telepon <a href="tel:129">129</a> atau WhatsApp <a href="https://wa.me/628111129129" rel="noopener">08111-129-129</a>.</li><li><b>AduanKonten.id</b>Konten berbahaya di situs atau media sosial. Buka <a href="https://aduankonten.id" rel="noopener">aduankonten.id</a>.</li><li><b>AduanNomor.id</b>Nomor telepon penipu. Buka <a href="https://aduannomor.id" rel="noopener">aduannomor.id</a>.</li></ul><p class="kecil">Layanan KemenPPPA dan Komdigi, dicek Desember 2026.</p></div></section>
  <section class="atur"><h3>Pengaturan</h3><ul class="cek">${cek('setBacakan', 'data-setel="bacakan"', k.bacakan, 'Bacakan cerita otomatis, untuk anak yang belum lancar membaca')}${cek('setBuka', 'data-setel="bukaSemua"', k.bukaSemua, 'Buka Pulau Jebakan tanpa menyelesaikan pulau lain')}</ul>
  <p class="grafis"><label for="grafis">Tampilan</label><select id="grafis">${GRAFIS.map(([v, t]) => `<option value="${v}" ${k.grafis === v ? 'selected' : ''}>${t}</option>`).join('')}</select></p>
  <p>Bintang dan jawaban anak hanya tersimpan di perangkat ini, tidak dikirim ke mana pun.</p>
  <div class="baris">${bisaDipasang() ? '<button class="btn" data-aksi="pasang">Pasang di layar utama</button>' : ''}<button class="btn pucat" data-aksi="hapus">Hapus semua kemajuan</button></div></section>`;
  d.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement, n = Number(t.dataset.siap);
    if (t.dataset.siap) a.ubah({ siap: t.checked ? [...a.data.siap, n] : a.data.siap.filter((x) => x !== n) });
    else if (t.dataset.setel) a.ubah({ [t.dataset.setel]: t.checked });
    else if (t.id === 'grafis') { a.ubah({ grafis: t.value as Grafis }); void panggung.mulai(a.data.grafis); }
  });
  d.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-aksi]'); if (!t) return;
    e.stopPropagation();
    if (t.dataset.aksi === 'tutup') tutupOrangtua(a);
    else if (t.dataset.aksi === 'pasang') void pasangAplikasi().then(() => t.remove());
    else if (t.dataset.aksi === 'hapus') {
      if (!t.dataset.yakin) { t.dataset.yakin = '1'; t.textContent = 'Yakin? Pencet sekali lagi'; return; }
      a.hapusKemajuan(); bukaOrangtua(a); catatan('Kemajuan sudah dihapus.');
    }
  });
  document.body.append(d);
  document.body.classList.add('terkunci');
  if (!tanpaGerak) gsap.from(d, { yPercent: 100, duration: 0.5, ease: 'power3.out', clearProps: 'transform' });
  fokus('tutup');
}
export function tutupOrangtua(a: Aplikasi): void {
  const d = satu('#orangtua'); if (!d) return;
  document.body.classList.remove('terkunci'); panggung.jeda(false); a.tampil('peta'); fokus('orangtua');
  gsap.to(d, { yPercent: 100, duration: tanpaGerak ? 0 : 0.4, ease: 'power3.in', onComplete: () => d.remove() });
}
