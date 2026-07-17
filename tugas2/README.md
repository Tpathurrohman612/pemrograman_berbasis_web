# SITTA - Sistem Informasi Tata Kelola Bahan Ajar

![HTML](https://img.shields.io/badge/HTML5-%23E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-%231572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-%23F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Vue.js](https://img.shields.io/badge/Vue.js-%2341B883?style=for-the-badge&logo=vue.js&logoColor=white) ![SVG](https://img.shields.io/badge/SVG-%23FFB13B?style=for-the-badge&logo=svg&logoColor=white)

SITTA adalah aplikasi web sederhana yang digunakan untuk mengelola stok bahan ajar dan melacak pengiriman Delivery Order (DO) Universitas Terbuka. Proyek ini dibuat sebagai demonstrasi antarmuka dashboard interaktif dengan fitur filter, pencarian, penambahan data, dan visualisasi status pengiriman.

## Deskripsi Singkat

Aplikasi ini membantu tim administrasi dan distribusi bahan ajar untuk:
- melihat daftar stok bahan ajar secara terstruktur,
- memfilter data berdasarkan UT-Daerah, kategori, dan status stok,
- menambahkan data bahan ajar baru,
- membuat Delivery Order (DO) untuk pengiriman,
- memantau perjalanan pengiriman secara real-time melalui timeline.

## Tujuan Proyek

Proyek ini dibuat untuk mempermudah pengelolaan data bahan ajar dan distribusi paket pengiriman di lingkungan Universitas Terbuka dengan tampilan yang sederhana, informatif, dan mudah digunakan.

## Fitur Utama

### 1. Halaman Beranda
- Menampilkan informasi utama sistem SITTA.
- Tersedia navigasi cepat menuju halaman stok dan tracking DO.

### 2. Halaman Stok Bahan Ajar
- Menampilkan daftar stok bahan ajar dalam bentuk tabel.
- Dapat memfilter berdasarkan:
  - UT-Daerah,
  - kategori mata kuliah,
  - stok menipis,
  - stok kosong.
- Mendukung pengurutan data berdasarkan judul, jumlah stok, dan harga.
- Tersedia form tambah bahan ajar baru.
- Menampilkan status stok secara visual:
  - Aman,
  - Menipis,
  - Kosong.

### 3. Halaman Tracking Delivery Order
- Menampilkan daftar Delivery Order yang sudah dibuat.
- Dapat mencari DO berdasarkan nomor DO, nama, atau NIM.
- Dapat menyaring berdasarkan status pengiriman.
- Tersedia form untuk membuat DO baru.
- Menampilkan riwayat perjalanan paket dalam bentuk timeline.

## Struktur Folder

Berikut struktur utama proyek pada folder tugas2:

- index.html : halaman utama / beranda
- stok.html : halaman manajemen stok bahan ajar
- tracking.html : halaman tracking delivery order
- assets/images : berisi logo dan aset visual
- css/style.css : file stylesheet utama
- js/dataBahanAjar.js : data dummy untuk stok, paket, dan pengiriman
- js/stok-app.js : logika interaktif halaman stok
- js/tracking-app.js : logika interaktif halaman tracking

## Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript
- Vue.js 2 (via CDN)
- SVG inline icons untuk navigasi
- Emoji dan badge visual untuk status dan alert

## Ikon yang Digunakan

Antarmuka pada proyek ini menggunakan beberapa jenis ikon visual, baik berupa inline SVG maupun simbol emoji, antara lain:

### Ikon navigasi
- rumah / beranda
- kotak / paket barang
- jam / tracking pengiriman

### Ikon pada halaman stok
- filter dan urutan
- tombol tambah
- tanda centang untuk simpan
- simbol silang untuk batal
- simbol peringatan untuk stok menipis
- simbol merah untuk stok kosong
- ikon lokasi / pin

### Ikon pada halaman tracking
- kotak paket
- pengiriman / truk
- pencarian
- kalender
- lokasi perjalanan
- status berhasil / diproses / dalam perjalanan

## Data yang Digunakan

Aplikasi ini menggunakan data dummy yang disimpan di file JavaScript, sehingga tidak memerlukan database atau backend untuk menjalankan tampilan utama.

Contoh data yang tersedia meliputi:
- daftar bahan ajar,
- daftar UT-Daerah,
- daftar kategori mata kuliah,
- daftar paket pengiriman,
- daftar Delivery Order.

## Cara Menjalankan Proyek

Karena proyek ini adalah aplikasi web statis, Anda dapat menjalankannya dengan langkah berikut:

1. Buka folder proyek ini di editor Anda.
2. Jalankan server lokal agar file dapat diakses dengan baik.
3. Jika menggunakan Python, buka terminal di folder tugas2 lalu jalankan:

   python -m http.server 8000

4. Buka browser dan akses:

   http://localhost:8000

5. Anda dapat langsung membuka halaman:
   - http://localhost:8000/index.html
   - http://localhost:8000/stok.html
   - http://localhost:8000/tracking.html

## Alternatif Menjalankan

Jika Anda tidak ingin menjalankan server lokal, Anda juga bisa membuka file HTML langsung dari browser. Namun, menjalankan melalui server lokal lebih disarankan agar semua navigasi dan asset bekerja dengan lebih konsisten.

## Catatan

- Proyek ini masih berbasis frontend statis dan data dummy.
- Tidak ada backend atau database yang terhubung pada versi ini.
- Untuk kebutuhan pengembangan lebih lanjut, data dapat dipindahkan ke API atau database agar lebih realistis.
