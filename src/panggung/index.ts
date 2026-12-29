// Pengatur panggung: memilih 3D atau 2D, memuatnya belakangan, dan menurunkan kualitas kalau perangkat kewalahan.
import type { Dandanan } from '../data/lemari';
import type { Grafis } from '../inti/simpanan';
import { Gerak, type Panggung, type Suasana } from './gerak';
import type { Mode, Tempat } from './kamera';
import { ingatTingkat, pilihTingkat, turunkan, type Tingkat } from './kualitas';

export const tanpaGerak = matchMedia('(prefers-reduced-motion:reduce)').matches;
const gerak = new Gerak(tanpaGerak);
const wadah = document.getElementById('panggung')!;
let aktif: Panggung | null = null, giliran = 0, tingkat: Tingkat = '2d', dijeda = false;

async function pakai(t: Tingkat, pantau: boolean): Promise<void> {
  const ini = ++giliran;
  let baru: Panggung;
  try {
    if (t === '2d') { const m = await import('./panggung2d'); if (ini !== giliran) return; baru = m.buatPanggung2D(wadah, gerak); }
    else {
      const m = await import('./panggung3d'); if (ini !== giliran) return;
      baru = await m.buatPanggung3D(wadah, gerak, t === 'indah', () => { const n = pantau ? turunkan(t) : '2d'; if (pantau) ingatTingkat(n); void pakai(n, pantau); }, pantau);
    }
  } catch (e) {
    console.warn('Panggung', t, 'gagal dimuat', e);
    if (t !== '2d') return pakai('2d', false);
    return; // tanpa panggung pun game tetap bisa dimainkan
  }
  if (ini !== giliran) { baru.buang(); return; }
  aktif?.buang(); aktif = baru; tingkat = t; aktif.jeda(dijeda);
  wadah.dataset.tingkat = t; wadah.classList.add('siap');
  dispatchEvent(new Event('panggung-siap'));
}

function ukur(): void {
  // keyboard HP memendekkan layar di sebagian browser: tata letak dibiarkan sampai selesai mengetik
  const f = document.activeElement, mengetik = f instanceof HTMLInputElement && f.type === 'text' && innerWidth === gerak.u.w;
  wadah.style.height = mengetik ? `${gerak.u.h}px` : ''; if (mengetik) return;
  gerak.pasang(); document.body.classList.toggle('tegak', gerak.u.tegak); aktif?.ukur();
}
addEventListener('resize', ukur); addEventListener('focusout', () => setTimeout(ukur, 350));
ukur();

export const panggung = {
  mulai: (g: Grafis) => pakai(pilihTingkat(g), g === 'auto'),
  pindah: (m: Mode, t: Tempat = 'rumah') => gerak.pindah(m, t),
  suasana: (s: Suasana) => gerak.setSuasana(s),
  mahkota: (v: boolean) => { gerak.mahkota = v; },
  dandani: (d: Dandanan) => { gerak.dandanan = d; },
  jeda: (v: boolean) => { dijeda = v; aktif?.jeda(v); },
  label: (t: Tempat) => aktif?.label(t) ?? null,
  get lebar() { return gerak.u.w; },
  get skalaPeta() { return gerak.u.h / (0.6306 * gerak.kam.d); },
  get tingkat() { return tingkat; }
};
