import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// "vite build" untuk rilis. "vite build --mode pratinjau" tanpa service worker, untuk ditaruh di dalam halaman lain.
export default defineConfig(({ mode }) => {
  const pwa = mode !== 'pratinjau';
  const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL; // diisi otomatis oleh Vercel
  return {
    base: './',
    define: { __PWA__: JSON.stringify(pwa) },
    build: { target: ['es2019', 'chrome80', 'firefox78', 'safari13.1'], modulePreload: { polyfill: false }, assetsInlineLimit: 0, chunkSizeWarningLimit: 600 },
    plugins: [{
      // gambar pratinjau di WhatsApp dan media sosial butuh alamat lengkap
      name: 'alamat-og',
      transformIndexHtml: (html: string) => (domain ? html.replace('content="./og.jpg"', `content="https://${domain}/og.jpg"`) : html)
    }, VitePWA({
      disable: !pwa,
      injectRegister: false,
      includeAssets: ['ikon-*.png'],
      workbox: { globPatterns: ['**/*.{js,css,html,woff2,png}'], cleanupOutdatedCaches: true, skipWaiting: true, clientsClaim: true },
      manifest: {
        name: 'Boleh Nggak, Ya?', short_name: 'Boleh Nggak?', description: 'Belajar aman di internet bersama Momo.', lang: 'id', categories: ['education', 'games', 'kids'],
        theme_color: '#2ba8e8', background_color: '#2ba8e8', display: 'standalone', start_url: './', scope: './',
        icons: [{ src: 'ikon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'ikon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'ikon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
      }
    })]
  };
});
