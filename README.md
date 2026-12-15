# LokerNusa Web

Aplikasi frontend portal lowongan pekerjaan Indonesia **LokerNusa**, dibangun dengan React 19, Vite 8, Tailwind CSS v4, dan komponen shadcn/ui menggunakan sistem desain bersih bertema Stripe.

## Fitur Utama

- **Beranda dan Pencarian Lowongan**
  - Pencarian lowongan cepat dari beranda dan halaman eksplorasi lowongan lengkap dengan filter kategori, mode kerja, tipe pekerjaan, rentang gaji, opsi gaji transparan, serta waktu tayang terbaru.
- **Direktori dan Profil Perusahaan**
  - Halaman `/perusahaan` untuk menelusuri perusahaan berdasarkan kata kunci, industri, status verifikasi, dan ketersediaan lowongan aktif, terhubung ke profil publik perusahaan dan daftar lowongannya.
- **Autentikasi Modern dan Validasi Realtime**
  - Halaman masuk, daftar, verifikasi OTP, lupa kata sandi, dan reset kata sandi dengan tampilan bersih tanpa card.
  - Validasi domain email sesuai peran secara langsung, daftar syarat kata sandi realtime, indikator kekuatan sandi, serta pengecekan kecocokan konfirmasi kata sandi.
- **Onboarding dan Pelamaran Terpisah**
  - Alur lengkapi profil pasca-verifikasi OTP (`/lengkapi-profil`) yang dapat dilewati sementara, dengan pengaman kelengkapan data sebelum melamar atau memasang lowongan.
  - Halaman pelamaran kerja terpisah (`/lowongan/:slug/lamar`) dengan unggah CV PDF dan dukungan hingga 3 tautan portofolio.
- **Dasbor Perusahaan dan Admin Layar Penuh**
  - Shell dasbor sidebar responsif dengan grafik tren 6 bulan terakhir untuk lowongan, lamaran, dan pengguna baru.
  - Pengelolaan lowongan, penjadwalan wawancara, ekspor CSV pelamar, verifikasi dokumen legalitas perusahaan oleh admin, serta moderasi pengguna.
- **Notifikasi Realtime dan Performa**
  - Koneksi WebSocket realtime lewat Laravel Echo dan Pusher JS untuk lonceng notifikasi.
  - Code-splitting halaman sekunder menggunakan `React.lazy`, deduplikasi permintaan API publik, serta halaman 404 khusus.

## Teknologi

- React `^19.3` dan React Router `^7.18`
- Vite `^8.4`
- Tailwind CSS `^4.3` dan shadcn/ui (`class-variance-authority`, `clsx`, `tailwind-merge`)
- Axios
- Laravel Echo `^2.6` dan Pusher JS `^8.6`
- Lucide React
- Oxlint

## Struktur Folder Utama

```text
src/
├── components/     # Komponen UI shadcn, layout dasbor, navbar, footer, grafik tren, tab admin
├── context/        # AuthContext dan NotificationContext realtime
├── hooks/          # Custom hooks untuk formulir, filter lowongan, dan dasbor
├── lib/            # Utilitas className dan konfigurasi Echo WebSocket
├── pages/          # Halaman publik, autentikasi, pelamar, perusahaan, admin, dan 404
├── services/       # Klien Axios dan layanan pemanggilan REST API
├── styles/         # Utilitas CSS terpusat
└── utils/          # Formatter gaji/tanggal dan validasi autentikasi realtime
```

## Konfigurasi Lingkungan

Salin `.env.example` menjadi `.env` lalu sesuaikan alamat backend dan kunci Reverb:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_REVERB_APP_KEY=lokernusa-reverb-key
VITE_REVERB_HOST=127.0.0.1
VITE_REVERB_PORT=8080
VITE_REVERB_SCHEME=http
```

## Menjalankan Aplikasi

1. Pasang dependensi Node.js:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
3. Jalankan pemeriksaan linter:
   ```bash
   npm run lint
   ```
4. Buat build produksi:
   ```bash
   npm run build
   ```

## CI Otomatis

Alur GitHub Actions tersedia di `.github/workflows/ci.yml` dan secara otomatis menjalankan `npm ci`, `npm run lint`, dan `npm run build` pada setiap push maupun pull request ke cabang `main` atau `master`.
