// Memasang game ke layar utama dan menyiapkan mode offline (PWA).
interface AjakanPasang extends Event { prompt(): Promise<void>; userChoice: Promise<unknown> }
let ajakan: AjakanPasang | null = null, adaVersiBaru = false;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ajakan = e as AjakanPasang; });
export const bisaDipasang = (): boolean => ajakan !== null;
export async function pasangAplikasi(): Promise<void> { const a = ajakan; ajakan = null; if (a) { await a.prompt(); await a.userChoice; } }

/** Memuat ulang kalau versi baru sudah siap. Hanya dipanggil di halaman awal, supaya anak tidak terputus di tengah soal. */
export function muatVersiBaru(): boolean { if (!adaVersiBaru) return false; adaVersiBaru = false; location.reload(); return true; }

export function siapkanOffline(diAwal: () => boolean): void {
  // berkas dari versi lama sudah tidak ada di server: ambil versi baru, sekali saja per menit
  addEventListener('vite:preloadError', () => {
    try { const w = Number(sessionStorage.getItem('muat-ulang') ?? 0); if (Date.now() - w < 6e4 || !navigator.onLine) return; sessionStorage.setItem('muat-ulang', String(Date.now())); } catch { return; }
    location.reload();
  });
  if (!__PWA__ || !import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker, sudahAda = sw.controller !== null;
  sw.addEventListener('controllerchange', () => { if (!sudahAda) return; adaVersiBaru = true; if (diAwal()) muatVersiBaru(); });
  sw.register('./sw.js', { updateViaCache: 'none' }).catch(() => { /* tanpa mode offline */ });
}
