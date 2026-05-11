# SIPERSUM Mobile App

SIPERSUM adalah aplikasi mobile React Native (Expo) untuk mengelola data surat masuk dengan Supabase.

## Setup

1. Install dependencies

   ```bash
   npm install
   ```

2. Buat file `.env` dari contoh konfigurasi:

   ```bash
   cp .env.example .env
   ```

3. Isi kredensial Supabase:

   ```bash
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. Pastikan tabel `surat_masuk` tersedia di Supabase dengan kolom:

   - `id` uuid
   - `nomor_agenda` text
   - `nomor_surat` text
   - `tanggal_surat` date
   - `tanggal_diterima` date
   - `pengirim` text
   - `instansi_pengirim` text
   - `perihal` text
   - `kategori` text
   - `prioritas` text
   - `status` text
   - `file_url` text
   - `created_by` uuid
   - `created_at` timestamp
   - `updated_at` timestamp

5. Start the app

   ```bash
   npx expo start
   ```

## Struktur Utama

- `App.js` - entrypoint aplikasi
- `navigation/AppNavigator.js` - konfigurasi stack navigation
- `services/supabase.js` - koneksi Supabase dan fungsi CRUD
- `screens/SuratMasukScreen.js` - daftar, pencarian, refresh, dan hapus surat
- `screens/TambahSuratScreen.js` - form tambah dan edit surat
- `components/` - komponen UI reusable

## Fitur

- Menampilkan data `surat_masuk` dari Supabase
- Pencarian berdasarkan nomor surat, pengirim, perihal, atau status
- Pull to refresh
- Tambah surat masuk
- Edit surat masuk
- Hapus surat masuk dengan konfirmasi
- Status badge untuk `baru`, `proses`, dan `selesai`

## Menjalankan di Android

```bash
npm run android
```
