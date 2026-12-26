// Efek suara dibuat langsung oleh browser (Web Audio), jadi tidak ada berkas audio yang perlu diunduh.
type Nada = number | [number, number];
let ctx: AudioContext | null = null, nyala = true;
export const setBunyi = (v: boolean) => { nyala = v; };

function main(nada: Nada[], jeda = 0.11, jenis: OscillatorType = 'triangle'): void {
  if (!nyala) return;
  try {
    const A = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx ??= new A(); const c = ctx; void c.resume();
    nada.forEach((n, i) => {
      const [a, b] = Array.isArray(n) ? n : [n, 0], o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * jeda;
      o.type = jenis; o.frequency.setValueAtTime(a, t); if (b) o.frequency.exponentialRampToValueAtTime(b, t + 0.3);
      g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + (b ? 0.34 : 0.22));
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.36);
    });
  } catch { /* perangkat tanpa audio */ }
}
export const efek = {
  klik: () => main([523]),
  benar: () => main([523, 659, 784, 1047]),
  salah: () => main([[330, 180]]),
  lompat: () => main([[260, 720]], 0.11, 'sine'),
  bintang: (i: number) => main([[659, 784, 988][i] ?? 659]),
  menang: () => main([523, 523, 659, 784, 659, 784, 1047], 0.13)
};
