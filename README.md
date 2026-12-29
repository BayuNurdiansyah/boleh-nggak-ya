# Boleh Nggak, Ya?

Game edukasi web untuk anak SD. Anak membantu Momo, si kucing oren, memilih mana yang **boleh** dan mana yang **jangan** saat main internet dan game online.

- 5 pulau, 42 soal bergambar, suara pembaca, sertifikat, dan halaman orang tua
- **Dua bahasa:** Indonesia dan Inggris
- **Mode Kelas:** dimainkan bersama lewat proyektor, satu kelas atau 2 sampai 4 tim, dengan hitung mundur dan pertanyaan diskusi
- **Lemari Momo:** 9 topi, baju, dan kacamata yang terbuka dengan bintang, termasuk blangkon dan surjan lurik. Tidak ada yang dibeli
- Tanpa akun, tanpa iklan, tanpa server. Kemajuan hanya tersimpan di perangkat anak
- Bisa dipasang di layar utama dan dimainkan tanpa internet setelah dibuka sekali

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev      # mode pengembangan
npm test         # tes aturan main dan bank soal
npm run build    # hasil siap deploy di folder dist/
npm run preview  # mencoba hasil build
```

## Deploy

**Vercel:** unggah folder ini ke GitHub, lalu *Add New > Project* dan pilih repositorinya. Pengaturan sudah ada di `vercel.json`. Bisa juga langsung dari terminal dengan `npx vercel --prod`.

**VPS (aaPanel/Nginx):** isi folder `dist/` cukup ditaruh sebagai situs statis. Wajib HTTPS supaya mode offline aktif.

```nginx
location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location = /sw.js { add_header Cache-Control "no-cache"; }
```

## Struktur

```
src/
  bahasa/      semua tulisan: id.ts dan en.ts (terjemahan soal juga di sini)
  data/        bank soal, daftar pulau, dan isi lemari (ubah isi game di sini)
  inti/        aturan main, aturan kelas, dan penyimpanan, tidak menyentuh layar
  gambar/      ilustrasi SVG
  panggung/    dunia game: 3D (Three.js) dan 2D (SVG), berbagi kamera dan gerakan
  layar/       awal, peta, soal, hasil, sertifikat, lemari, kelas, orang tua
  suara/       efek suara dan pembaca cerita
  aplikasi.ts  penghubung semuanya
tests/         tes otomatis
```

## Menambah soal

1. Tulis soal baru di `src/data/soal.ts`, lengkap dengan alasan dan gambarnya.
2. Tambahkan id-nya ke salah satu pulau di `src/data/pulau.ts`.
3. Tulis terjemahannya di `SOAL_EN` (`src/bahasa/en.ts`). TypeScript akan menolak kalau terlewat.
4. Jalankan `npm test`. Tes akan menolak soal yang terlalu panjang atau belum masuk pulau.

## Menambah bahasa

Salin `src/bahasa/en.ts`, terjemahkan isinya, lalu daftarkan di `src/bahasa/index.ts`. Bentuk kamusnya dijaga tipe `Kamus`, jadi tidak ada tulisan yang terlewat.

## Tingkat tampilan

| Tingkat | Dipakai saat | Isi |
|---|---|---|
| 3D penuh | kartu grafis yang kuat (NVIDIA, Radeon RX, Apple, Adreno seri 7 ke atas) | bayangan, bulu 18 lapis, 2.200 helai rumput per pulau, permukaan bertekstur |
| 3D ringan | laptop dengan grafis bawaan prosesor dan kebanyakan HP | tanpa bayangan langsung, bulu 11 lapis, 620 helai rumput per pulau |
| 2D | tanpa WebGL, RAM 1 GB, atau mode hemat data | SVG dan CSS |

Pemilihannya otomatis. Kalau perangkat ternyata tersendat, ketajamannya dikurangi dulu, lalu tampilan turun satu tingkat sendiri dan diingat selama seminggu. Kalau mengurangi ketajaman tidak ada pengaruhnya, berarti yang sibuk bukan kartu grafis, jadi tampilannya dikembalikan. Orang tua bisa memilih manual di halaman *Orang tua > Pengaturan*.

## Versi baru setelah deploy

Browser yang pernah membuka game akan mengambil versi baru di belakang layar, lalu memuatnya saat pemain berada di halaman awal. Pemain yang sedang menjawab soal tidak akan terputus.

## Lisensi pihak ketiga

Three.js (MIT), canvas-confetti (ISC), font Baloo 2 (OFL 1.1), GSAP (lisensi standar GSAP, gratis untuk proyek ini).
