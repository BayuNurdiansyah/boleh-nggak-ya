// Memasang game ke layar utama dan menyiapkan mode offline (PWA).
interface AjakanPasang extends Event { prompt(): Promise<void>; userChoice: Promise<unknown> }
let ajakan: AjakanPasang | null = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ajakan = e as AjakanPasang; });
export const bisaDipasang = (): boolean => ajakan !== null;
export async function pasangAplikasi(): Promise<void> { const a = ajakan; ajakan = null; if (a) { await a.prompt(); await a.userChoice; } }
export function siapkanOffline(): void {
  if (!__PWA__ || !('serviceWorker' in navigator)) return;
  import('virtual:pwa-register').then((m) => m.registerSW({ immediate: true })).catch(() => { /* tanpa mode offline */ });
}
