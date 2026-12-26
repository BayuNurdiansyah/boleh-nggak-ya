// Membacakan cerita memakai suara bawaan perangkat (Web Speech API).
const ada = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let suara: SpeechSynthesisVoice | null = null, jumlah = 0;
function cari(): void { const v = speechSynthesis.getVoices(); jumlah = v.length; suara = v.find((x) => /^(id|in)([-_]|$)/i.test(x.lang)) ?? null; }
if (ada) { cari(); speechSynthesis.addEventListener?.('voiceschanged', cari); }

export function diam(): void { if (ada) speechSynthesis.cancel(); }
/** Mengembalikan pesan kalau tidak bisa membacakan */
export function bacakan(teks: string): string | null {
  if (!ada) return 'Perangkat ini tidak bisa membacakan cerita.';
  if (jumlah && !suara) cari();
  if (jumlah && !suara) return 'Perangkat ini belum punya suara bahasa Indonesia.';
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(teks); u.lang = 'id-ID'; if (suara) u.voice = suara; u.rate = 0.95; u.pitch = 1.15;
  speechSynthesis.speak(u);
  return null;
}
