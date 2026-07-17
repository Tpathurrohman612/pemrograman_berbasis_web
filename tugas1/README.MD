# SITTA - Sistem Informasi & Transaksi Bahan Ajar

![HTML](https://img.shields.io/badge/HTML5-%23E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-%231572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-%23F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Font Awesome](https://img.shields.io/badge/Font_Awesome-%2316272B?style=for-the-badge&logo=font-awesome&logoColor=white) ![SweetAlert2](https://img.shields.io/badge/SweetAlert2-%23FFB703?style=for-the-badge&logo=javascript&logoColor=white)

SITTA adalah aplikasi web sederhana berbasis HTML, CSS, dan JavaScript yang digunakan untuk mengelola informasi stok bahan ajar, melacak pengiriman, serta mendukung akses berdasarkan peran pengguna di lingkungan Universitas Terbuka.

## Deskripsi Singkat

Proyek ini dirancang sebagai simulasi sistem informasi internal yang memungkinkan:

- pengguna login dengan akun demo,
- melihat dashboard sesuai peran,
- mengelola dan melihat informasi bahan ajar,
- melacak status pengiriman barang,
- serta mengelola data pengguna untuk administrator.

## Fitur Utama

- Login pengguna dengan autentikasi sederhana berbasis session storage
- Dashboard yang menyesuaikan tampilan berdasarkan role user
- Halaman informasi stok bahan ajar
- Halaman tracking pengiriman dengan pencarian nomor DO
- Halaman manajemen pengguna untuk administrator
- UI modern dengan desain dark mode dan navigasi sidebar
- Penggunaan ikon visual untuk memperjelas menu dan aksi

## Peran Pengguna

Aplikasi ini menyediakan beberapa role pengguna, yaitu:

- UPBJJ-UT
  - Mengelola informasi bahan ajar
  - Melacak pengiriman
- Puslaba
  - Mengakses informasi stok pusat
  - Melihat laporan distribusi
- Fakultas
  - Melihat rekomendasi dan riwayat transaksi
- Administrator
  - Mengelola pengguna
  - Mengakses seluruh modul utama sistem

## Akun Demo

Berikut akun demo yang dapat digunakan untuk mencoba aplikasi:

- Rina Wulandari
  - Email: rina@ut.ac.id
  - Password: rina123
  - Role: UPBJJ-UT

- Agus Pranoto
  - Email: agus@ut.ac.id
  - Password: agus123
  - Role: UPBJJ-UT

- Siti Marlina
  - Email: siti@ut.ac.id
  - Password: siti123
  - Role: Puslaba

- Doni Setiawan
  - Email: doni@ut.ac.id
  - Password: doni123
  - Role: Fakultas

- Admin SITTA
  - Email: admin@ut.ac.id
  - Password: admin123
  - Role: Administrator

## Struktur Folder

- index.html : halaman login
- dashboard.html : halaman dashboard utama
- stok.html : halaman informasi stok bahan ajar
- tracking.html : halaman tracking pengiriman
- users.html : halaman manajemen pengguna
- laporan.html : halaman laporan
- detail-stok.html : halaman detail stok (jika tersedia dalam navigasi)
- assets/images : berisi logo dan gambar ilustrasi
- css/style.css : file stylesheet utama
- js/data.js : data dummy pengguna, stok, dan tracking
- js/script.js : logika interaktif aplikasi

## Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript Vanilla
- Font Awesome 6.4.0 untuk ikon
- SweetAlert2 untuk notifikasi popup
- Google Fonts (Inter)

## Ikon yang Digunakan

Proyek ini menggunakan ikon dari Font Awesome yang tampil pada elemen navigasi, tombol, dan kartu informasi. Beberapa ikon yang dipakai antara lain:

- fa-home
- fa-book
- fa-truck
- fa-chart-line
- fa-user-cog
- fa-history
- fa-users
- fa-sign-out-alt
- fa-plus
- fa-search
- fa-warehouse
- fa-chart-pie
- fa-user-plus

## Halaman yang Tersedia

- Halaman Login
- Dashboard
- Informasi Stok Bahan Ajar
- Tracking Pengiriman
- Kelola Pengguna
- Laporan

## Cara Menjalankan Proyek

Karena proyek ini adalah aplikasi web statis, Anda dapat menjalankannya dengan langkah berikut:

1. Buka folder proyek ini di editor Anda.
2. Jalankan server lokal agar file dapat diakses dengan baik.
   Contoh menggunakan Python:
   - Buka terminal di folder tugas1
   - Jalankan perintah:
     python -m http.server 8000
3. Buka browser dan akses:
   - http://localhost:8000
4. Untuk masuk ke aplikasi, gunakan salah satu akun demo yang tersedia di atas.

### Alternatif

Jika Anda tidak ingin menjalankan server lokal, Anda juga bisa membuka file index.html langsung melalui browser. Namun, menjalankan lewat server lokal lebih disarankan agar semua asset dan navigasi bekerja lebih konsisten.

## Catatan

- Aplikasi ini masih merupakan prototype/demo dengan data statis.
- Semua data pengguna dan stok yang ditampilkan berasal dari file JavaScript di folder js.
- Untuk pengembangan lebih lanjut, data dapat dipindahkan ke backend/database agar lebih realistis.
