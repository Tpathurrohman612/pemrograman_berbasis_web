# SITTA - Sistem Pemesanan Bahan Ajar

![HTML](https://img.shields.io/badge/HTML5-%23E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-%231572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-%23F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Vue.js](https://img.shields.io/badge/Vue.js-%2341B883?style=for-the-badge&logo=vue.js&logoColor=white)

SITTA pada folder `tugas3` adalah aplikasi web front-end yang dibangun tanpa build step menggunakan Vue.js 2. Aplikasi ini menyediakan manajemen stok bahan ajar, pembuatan Delivery Order (DO), dan tracking status pengiriman, dengan data dummy disimpan di `data/dataBahanAjar.json` dan interaksi ditangani melalui komponen Vue serta service API sederhana.

## Deskripsi Proyek

Aplikasi ini memiliki tiga modul utama:

- Manajemen Stok Bahan Ajar
- Tracking Delivery Order
- Form Pembuatan Pemesanan Paket

Data disusun dari file JSON dan layanan `js/services/api.js` yang juga menyimpan data tracking ke `localStorage` untuk persistence sementara.

## Struktur Folder

```
tugas3_pbw/
├── index.html                      # File utama (root Vue app)
├── assets/
│   └── css/
│       └── style.css              # Styling global (sudah ada)
├── data/
│   └── dataBahanAjar.json        # Data source (sesuaikan dengan data Anda)
├── js/
│   ├── app.js                    # Inisialisasi Vue root
│   ├── filters.js                # Filter Vue untuk format data
│   ├── services/
│   │   └── api.js                # Service untuk fetch data
│   └── components/
│       ├── stock-table.js        # Component manajemen stok
│       ├── do-tracking.js        # Component tracking DO
│       ├── order-form.js         # Component form pemesanan
│       ├── status-badge.js       # Component badge status
│       └── app-modal.js          # Component modal
└── templates/
    ├── stock-table.html          # Template stock table
    ├── do-tracking.html          # Template tracking
    ├── order-form.html           # Template form pemesanan
    ├── status-badge.html         # Template status badge
    └── app-modal.html            # Template modal
```

## Fitur Utama

### 📦 Manajemen Stok

- Filter berdasarkan UT Daerah, kategori, dan status re-order
- Sorting tabel berdasarkan kode, judul, harga, dan jumlah
- Tambah, edit, dan hapus stok
- Status badge stok:
  - 🟢 Aman
  - ⚠️ Menipis
  - 🔴 Kosong
- Empty state jika tidak ada data

### 🚚 Tracking Delivery Order

- Cari DO berdasarkan nomor atau NIM
- Lihat info DO, ekspedisi, tanggal kirim, dan total harga
- Timeline perjalanan pengiriman
- Simpan tracking baru ke `localStorage`

### 📝 Buat Pemesanan

- Form input NIM, nama, ekspedisi, paket, dan tanggal kirim
- Auto-generate nomor DO
- Preview paket dengan isi dan total harga
- Validasi input sederhana sebelum submit

## Ikon dan Visual yang Digunakan

Aplikasi ini menggunakan ikon emoji dan simbol inline sebagai elemen visual di UI:

- 📦 Manajemen Stok
- 🚚 Tracking DO
- 📝 Buat Pemesanan
- ✎ Edit
- 🗑 Hapus
- ➕ Tambah
- 📭 Empty state
- ✅ Terkirim
- 📍 Lokasi
- 📅 Tanggal
- ⚠️ Peringatan stok
- 🟢 Aman
- 🔴 Perlu Re-order

## Komponen Vue

### `status-badge`

Menampilkan label status stok berdasarkan kuantitas dan safety stock.

### `ba-stock-table`

Menampilkan tabel stok, filter, sort, serta form CRUD.

### `do-tracking`

Menangani pencarian dan tampilan detail Delivery Order.

### `order-form`

Formulir pembuatan pemesanan baru dengan pilihan paket.

### `app-modal`

Modal global untuk konfirmasi dan pesan sistem.

## Data Sumber

File `data/dataBahanAjar.json` terdiri dari:

- `upbjjList` : daftar UT Daerah
- `kategoriList` : daftar kategori
- `pengirimanList` : opsi ekspedisi
- `paket` : daftar paket bahan ajar dan harga
- `stok` : daftar bahan ajar saat ini
- `tracking` : data tracking Delivery Order awal

## Cara Menjalankan Proyek

1. Buka folder `tugas3` di terminal.
2. Jalankan server lokal agar request `fetch` ke JSON bekerja:

```bash
cd d:\pbw\tugas3
python -m http.server 8000
```

3. Buka browser ke:

```text
http://localhost:8000
```

4. Alternatif menggunakan Node.js:

```bash
npx http-server
```

5. Akses `http://localhost:8080` atau alamat yang ditampilkan oleh `http-server`.

## Notes

- Proyek ini menggunakan frontend statis tanpa build step.
- Data tracking baru akan tersimpan di `localStorage`.
- Untuk produksi, sambungkan API/backend dan tambahkan autentikasi.

## Referensi File Kunci

- `index.html` : template root dan tab navigasi
- `assets/css/style.css` : styling keseluruhan
- `data/dataBahanAjar.json` : data dummy utama
- `js/services/api.js` : manajemen data dan localStorage
- `js/components/*.js` : komponen Vue
- `templates/*.html` : template komponen

## Pengembangan Selanjutnya

- Tambah autentikasi pengguna
- Integrasi backend/API
- Export data ke Excel/PDF
- Simpan stok dan tracking ke database
- Tambah notifikasi email atau webhook

- [ ] Print pesanan
- [ ] Email notification
- [ ] Dashboard/Analytics

---
