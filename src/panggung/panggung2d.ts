// Panggung 2D (SVG + CSS) untuk perangkat tanpa WebGL atau yang terlalu lambat. Letak dan gerakannya sama dengan 3D.
import { gsap } from 'gsap';
import type { Gerak, Panggung } from './gerak';
import { letak, skala, TEMPAT, type Tempat } from './kamera';
import { MOMO_SVG, pulauSvg } from '../gambar/dunia';

/** Piksel per satuan dunia di dalam lapisan, sebelum diperbesar kamera */
const U = 60;

export function buatPanggung2D(wadah: HTMLElement, g: Gerak): Panggung {
  const d = document.createElement('div'); d.className = 'dunia2d';
  d.innerHTML = `<i class="awan a1"></i><i class="awan a2"></i><i class="awan a3"></i><div class="lapis">${TEMPAT.map((t) => `<div class="pulau2d" data-t="${t}">${pulauSvg(t)}</div>`).join('')}<div class="momo2d"><div class="badan2d">${MOMO_SVG}</div></div></div>`;
  wadah.append(d);
  const lapis = d.querySelector<HTMLElement>('.lapis')!, momo = d.querySelector<HTMLElement>('.momo2d')!, badan = d.querySelector<HTMLElement>('.badan2d')!;
  let akhir = '';
  const gambar = () => {
    const { kam, pos, tubuh: t, u } = g, s = skala(kam.d, u);
    const a = `translate(${(kam.fx * u.w - kam.x * s).toFixed(1)}px,${(kam.fy * u.h + kam.y * s).toFixed(1)}px) scale(${(s / U).toFixed(4)})`;
    const b = `translate(${(pos.x * U).toFixed(1)}px,${(-(pos.y + t.lompat) * U).toFixed(1)}px) rotate(${t.putar.toFixed(3)}rad)`;
    const c = `scale(${(1 / Math.sqrt(t.gepeng)).toFixed(3)},${t.gepeng.toFixed(3)})`, kelas = `badan2d s-${g.suasana}${g.dipakai.map((b) => ' p-' + b).join('')}`;
    const kini = a + b + c + kelas + g.mode; if (kini === akhir) return; akhir = kini;
    d.classList.toggle('sendiri', g.mode === 'awal'); lapis.style.transform = a; momo.style.transform = b; badan.style.transform = c; badan.className = kelas;
  };
  // kedipan lewat pewaktu, bukan animasi tanpa henti: di antara dua kedipan tidak ada yang perlu dilukis ulang
  const kedip = g.tanpaGerak ? 0 : window.setInterval(() => { if (d.classList.contains('jeda')) return; d.classList.add('kedip'); setTimeout(() => d.classList.remove('kedip'), 130); }, 4000);
  const P: Panggung = {
    label(t: Tempat) { const [x, y] = letak(t, g.u), s = skala(g.kam.d, g.u); return { x: g.kam.fx * g.u.w + (x - g.kam.x) * s, y: g.kam.fy * g.u.h - (y - 1.5 - g.kam.y) * s }; },
    ukur() { d.querySelectorAll<HTMLElement>('.pulau2d').forEach((e) => { const [x, y] = letak(e.dataset.t as Tempat, g.u); e.style.left = x * U + 'px'; e.style.top = -y * U + 'px'; }); akhir = ''; gambar(); },
    jeda(v) { d.classList.toggle('jeda', v); },
    buang() { clearInterval(kedip); gsap.ticker.remove(gambar); d.remove(); }
  };
  P.ukur(); gsap.ticker.add(gambar);
  return P;
}
