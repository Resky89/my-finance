# My Finance - Aplikasi Manajemen Keuangan

Aplikasi manajemen keuangan pribadi yang membantu pengguna melacak transaksi, mengatur anggaran, dan memvisualisasikan data keuangan.

## Fitur Utama

- **Dashboard** - Visualisasi data keuangan dengan grafik dan statistik
- **Manajemen Transaksi** - Mencatat, mengedit, dan menghapus transaksi keuangan
- **Manajemen Pengguna** - Administrasi pengguna aplikasi
- **Pengaturan** - Kustomisasi aplikasi termasuk tema gelap/terang

## Teknologi

- React 19
- React Router 6
- Tailwind CSS
- Recharts (visualisasi data)
- Framer Motion (animasi)

## Instalasi

```bash
# Clone repositori
git clone <url-repositori>

# Masuk ke direktori proyek
cd my-finance

# Instal dependensi
npm install

# Jalankan server pengembangan
npm run dev
```

## Penggunaan

1. Buka aplikasi di browser (biasanya di http://localhost:5173/)
2. Login dengan memasukkan:
   - **Email**: Masukkan alamat email bebas (format email valid)
   - **Password**: Masukkan password bebas
   
   Sistem akan menerima kombinasi email dan password apapun selama format email valid.
3. Jelajahi fitur-fitur aplikasi melalui sidebar navigasi

## Struktur Proyek

```
src/
├── assets/         # Aset statis (gambar, ikon)
├── components/     # Komponen React yang dapat digunakan kembali
├── context/        # Context API untuk state global
├── data/           # Data dummy dan model
├── hooks/          # Custom React hooks
├── pages/          # Komponen halaman utama
├── routes/         # Konfigurasi routing
├── styles/         # Style global
└── utils/          # Fungsi utilitas
```

## Pengembangan

```bash
# Jalankan linter
npm run lint

# Build untuk produksi
npm run build

# Preview build
npm run preview
```

## Lisensi

[MIT](LICENSE)
