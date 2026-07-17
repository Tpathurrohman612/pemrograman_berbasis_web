# PEMROGRAMAN BERBASIS WEB 🌐

<p align="center">
  <img src="image.png" alt="Pemrograman Berbasis Web" width="400" />
</p>

Selamat datang di dokumentasi proyek Pemrograman Berbasis Web yang terdiri dari tiga tugas, yaitu tugas 1, tugas 2, dan tugas 3. Proyek ini fokus pada pengembangan antarmuka web interaktif untuk mengelola data bahan ajar, stok, serta tracking pengiriman secara sederhana dan informatif.

---

## 📌 Ringkasan Proyek

Proyek ini dibuat untuk mempelajari konsep dasar pengembangan web, mulai dari:

- HTML untuk struktur halaman
- CSS untuk desain dan tata letak
- JavaScript untuk interaktivitas
- Vue.js untuk aplikasi front-end yang lebih modular
- Penyajian data statis melalui file JSON dan JavaScript

---

## 🗂️ Struktur Folder

Berikut struktur proyek secara keseluruhan:

- tugas1/ → aplikasi dashboard dan sistem informasi bahan ajar
- tugas2/ → aplikasi stok bahan ajar dan tracking DO
- tugas3/ → aplikasi pemesanan bahan ajar berbasis Vue.js

---

## 🧩 Tugas 1 - Sistem Informasi dan Transaksi Bahan Ajar

### 🎯 Tujuan

Tugas 1 berfokus pada pembuatan antarmuka web sederhana untuk simulasi sistem informasi bahan ajar yang dapat digunakan oleh berbagai peran pengguna, seperti UPBJJ-UT, Puslaba, Fakultas, dan Administrator.

### ✨ Fitur Utama

- Halaman login dengan akun demo
- Dashboard sesuai peran pengguna
- Halaman stok bahan ajar
- Halaman tracking pengiriman
- Halaman pengguna untuk administrator
- Halaman laporan
- Desain antarmuka modern dengan sidebar dan ikon visual

### 🛠️ Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript
- Font Awesome
- SweetAlert2

### 📍 Ikon yang Digunakan

Beberapa ikon yang tampil pada aplikasi tugas 1 antara lain:

- 🏠 Home
- 📚 Book
- 🚚 Truck
- 📊 Chart
- 👤 User
- 🔐 Login
- ➕ Add
- 🔍 Search
- 📦 Warehouse

### ▶️ Cara Menjalankan Tugas 1

#### Opsi 1: Menggunakan terminal / command prompt

1. Buka terminal atau command prompt.
2. Masuk ke folder tugas 1:

```bash
cd d:\pbw\tugas1
```

3. Jalankan server lokal:

```bash
py -m http.server 8000
```

4. Buka browser dan akses:

```text
http://localhost:8000
```

#### Opsi 2: Menggunakan Live Server (tanpa terminal)

1. Buka file [tugas1/index.html](tugas1/index.html) di VS Code.
2. Klik kanan pada tampilan file tersebut.
3. Pilih opsi "Open With Live Server".
4. Browser akan terbuka secara otomatis dan menjalankan aplikasi.
5. Jika ingin membuka halaman tertentu, Anda bisa akses langsung file HTML yang diinginkan melalui Live Server.

---

## 🧩 Tugas 2 - Sistem Tata Kelola Bahan Ajar

### 🎯 Tujuan

Tugas 2 mengembangkan aplikasi web yang lebih terstruktur untuk mengelola stok bahan ajar, memfilter data, serta melacak Delivery Order (DO) pengiriman.

### ✨ Fitur Utama

- Halaman beranda
- Halaman stok bahan ajar
- Filter berdasarkan UT-Daerah, kategori, dan status stok
- Form penambahan data bahan ajar
- Halaman tracking DO
- Timeline perjalanan pengiriman
- Pencarian data DO

### 🛠️ Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript
- Vue.js
- SVG inline icon

### 📍 Ikon yang Digunakan

- 🏠 Beranda
- 📦 Paket
- 🚚 Pengiriman
- 🔍 Pencarian
- 📅 Tanggal
- 📍 Lokasi
- ✅ Selesai
- ⚠️ Peringatan

### ▶️ Cara Menjalankan Tugas 2

#### Opsi 1: Menggunakan terminal / command prompt

1. Masuk ke folder tugas 2:

```bash
cd d:\pbw\tugas2
```

2. Jalankan server lokal:

```bash
py -m http.server 8000
```

3. Buka browser dan akses:

```text
http://localhost:8000
```

4. Anda bisa membuka halaman secara langsung:

- http://localhost:8000/index.html
- http://localhost:8000/stok.html
- http://localhost:8000/tracking.html

#### Opsi 2: Menggunakan Live Server (tanpa terminal)

1. Buka file [tugas2/index.html](tugas2/index.html) di VS Code.
2. Klik kanan pada tampilan file tersebut.
3. Pilih opsi "Open With Live Server".
4. Browser akan terbuka secara otomatis dan menjalankan aplikasi.
5. Jika ingin mengakses halaman lain, buka file HTML yang relevan dari folder tugas 2 melalui Live Server.

---

## 🧩 Tugas 3 - Aplikasi Pemesanan Bahan Ajar Berbasis Vue.js

### 🎯 Tujuan

Tugas 3 dikembangkan dengan pendekatan front-end modern menggunakan Vue.js 2. Aplikasi ini fokus pada manajemen stok, pembuatan pemesanan, dan tracking Delivery Order dengan data yang diambil dari file JSON.

### ✨ Fitur Utama

- Manajemen stok bahan ajar
- Filter data berdasarkan wilayah, kategori, dan status stok
- Form pembuatan pemesanan paket
- Tracking Delivery Order
- Badge status stok
- Penyimpanan data sementara menggunakan localStorage

### 🛠️ Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript
- Vue.js 2
- JSON sebagai sumber data

### 📍 Ikon yang Digunakan

- 📦 Stok
- 🚚 Tracking DO
- 📝 Form Pemesanan
- ✎ Edit
- 🗑 Hapus
- ➕ Tambah
- ✅ Terkirim
- 📍 Lokasi
- ⚠️ Peringatan

### ▶️ Cara Menjalankan Tugas 3

#### Opsi 1: Menggunakan terminal / command prompt

1. Masuk ke folder tugas 3:

```bash
cd d:\pbw\tugas3
```

2. Jalankan server lokal:

```bash
py -m http.server 8000
```

3. Buka browser dan akses:

```text
http://localhost:8000
```

4. Jika ingin menggunakan Node.js, alternatif lain adalah:

```bash
npx http-server
```

#### Opsi 2: Menggunakan Live Server (tanpa terminal)

1. Buka file [tugas3/index.html](tugas3/index.html) di VS Code.
2. Klik kanan pada tampilan file tersebut.
3. Pilih opsi "Open With Live Server".
4. Browser akan terbuka secara otomatis dan menjalankan aplikasi.
5. Jika perlu, Anda juga bisa membuka file HTML lain yang ada di folder tugas 3 melalui Live Server.

---

## 🚀 Alur Menjalankan Proyek Secara Umum

Berikut alur sederhana untuk menjalankan proyek ini:

1. 📁 Pilih folder tugas yang ingin dijalankan.
2. 🖥️ Buka terminal di folder tersebut.
3. ▶️ Jalankan server lokal dengan perintah:

```bash
py -m http.server 8000
```

4. 🌐 Buka browser pada alamat:

```text
http://localhost:8000
```

5. 🔎 Akses halaman sesuai kebutuhan:

- Tugas 1: halaman login dan dashboard
- Tugas 2: halaman stok dan tracking
- Tugas 3: aplikasi Vue berbasis modul

---

## 💡 Catatan Penting

- Semua proyek ini merupakan aplikasi front-end statis.
- Data yang ditampilkan sebagian besar bersifat dummy.
- Untuk pengembangan lebih lanjut, data dapat dihubungkan ke backend atau database.
- Untuk pengalaman terbaik, gunakan browser modern seperti Google Chrome atau Microsoft Edge.

---

## ✅ Kesimpulan

Dokumentasi ini menyajikan gambaran lengkap tentang tiga tugas Pemrograman Berbasis Web yang telah dibuat, mulai dari konsep, fitur, teknologi, ikon visual, hingga alur menjalankan aplikasi secara lokal.
