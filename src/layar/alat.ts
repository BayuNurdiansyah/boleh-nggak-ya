import { gsap } from 'gsap';
import { tanpaGerak } from '../panggung';
export const satu = <E extends HTMLElement = HTMLElement>(s: string): E | null => document.querySelector<E>(s);
export const semua = <E extends HTMLElement = HTMLElement>(s: string): E[] => Array.from(document.querySelectorAll<E>(s));
export const aman = (s: string): string => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const fokus = (aksi: string): void => satu(`[data-aksi="${aksi}"]`)?.focus({ preventScroll: true });

/** Fokus ke pertanyaan, bukan ke tombol, supaya tidak mengarahkan jawaban */
export const fokusSoal = (): void => satu('.tanya h2')?.focus({ preventScroll: true });

/** Animasi masuk. Dilewati kalau pengguna meminta gerakan minimal. */
export function masuk(sasaran: string, dari: gsap.TweenVars): void {
  if (!tanpaGerak && satu(sasaran)) gsap.from(sasaran, { clearProps: 'transform,opacity', ...dari });
}
export function catatan(teks: string): void {
  satu('#catatan')?.remove();
  const d = document.createElement('div'); d.id = 'catatan'; d.setAttribute('role', 'status'); d.textContent = teks;
  document.body.append(d); setTimeout(() => d.remove(), 3500);
}
export async function konfeti(jenis: 'jawaban' | 'pesta', x = 0.5, y = 0.6, bintang = 1): Promise<void> {
  if (tanpaGerak) return;
  const { default: c } = await import('canvas-confetti');
  const colors = ['#ffd23f', '#e8436a', '#2ba8e8', '#1b8a3c', '#ff8a2b', '#ffffff'], zIndex = 15, hemat = (navigator.hardwareConcurrency || 4) <= 4 ? 0.5 : 1;
  if (jenis === 'jawaban') { void c({ particleCount: 50 * hemat, spread: 75, startVelocity: 34, origin: { x, y }, colors, zIndex }); return; }
  for (const s of [0.1, 0.9]) void c({ particleCount: (50 + bintang * 35) * hemat, spread: 80, angle: s < 0.5 ? 60 : 120, origin: { x: s, y: 0.75 }, colors, zIndex });
  if (bintang === 3) for (let k = 1; k < 4; k++) setTimeout(() => void c({ particleCount: 40 * hemat, spread: 360, startVelocity: 26, shapes: ['star'], scalar: 1.4, origin: { x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.25 }, colors, zIndex }), k * 350);
}
