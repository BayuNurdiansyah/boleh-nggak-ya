// Membacakan cerita memakai suara bawaan perangkat (Web Speech API).
import { t } from '../bahasa';

const ada = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let daftar: SpeechSynthesisVoice[] = [];
const muatDaftar = () => { daftar = speechSynthesis.getVoices(); };
if (ada) { muatDaftar(); speechSynthesis.addEventListener?.('voiceschanged', muatDaftar); }
const suaraUntuk = (pola: RegExp) => daftar.find((x) => pola.test(x.lang));
/** Suara sesuai bahasa. Jawa boleh memakai suara Indonesia, Inggris tidak karena lafalnya jauh berbeda. */
const pilihSuara = () => (t.kode === 'en' ? suaraUntuk(/^en([-_]|$)/i) : (t.kode === 'jv' ? suaraUntuk(/^jv([-_]|$)/i) : undefined) ?? suaraUntuk(/^(id|in)([-_]|$)/i));

export function diam(): void { if (ada) speechSynthesis.cancel(); }
/** Mengembalikan pesan kalau tidak bisa membacakan */
export function bacakan(teks: string): string | null {
  if (!ada) return t.suara.tidakBisa;
  if (!daftar.length) muatDaftar();
  const suara = pilihSuara();
  if (daftar.length && !suara) return t.suara.tidakAda;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(teks); u.lang = suara?.lang ?? (t.kode === 'en' ? 'en-US' : 'id-ID'); if (suara) u.voice = suara; u.rate = 0.95; u.pitch = 1.15;
  speechSynthesis.speak(u);
  return null;
}
