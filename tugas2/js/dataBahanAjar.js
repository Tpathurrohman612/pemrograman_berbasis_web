const upbjjList = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"];

const kategoriList = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];

const pengirimanList = [
  { kode: "REG", nama: "JNE Regular (3-5 hari)" },
  { kode: "EXP", nama: "JNE Express (1-2 hari)" }
];

const paket = [
  {
    kode: "PAKET-UT-001",
    nama: "PAKET Manajemen Dasar",
    isi: ["EKMA4116", "EKMA4115"],
    harga: 120000
  },
  {
    kode: "PAKET-UT-002",
    nama: "PAKET IPA & Sosial",
    isi: ["BIOL4201", "FISIP4001"],
    harga: 140000
  },
  {
    kode: "PAKET-UT-003",
    nama: "PAKET FKIP Pendidikan Dasar",
    isi: ["PAUD4201", "MKDK4002"],
    harga: 125000
  },
  {
    kode: "PAKET-UT-004",
    nama: "PAKET Ilmu Komunikasi",
    isi: ["SKOM4101", "SKOM4201"],
    harga: 115000
  }
];

const stokData = [
  {
    id: 1,
    kode: "EKMA4116",
    judul: "Pengantar Manajemen",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 65000,
    qty: 28,
    safety: 20,
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    id: 2,
    kode: "EKMA4115",
    judul: "Pengantar Akuntansi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 7,
    safety: 15,
    catatanHTML: "<strong>Cover baru</strong>"
  },
  {
    id: 3,
    kode: "BIOL4201",
    judul: "Biologi Umum (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
  },
  {
    id: 4,
    kode: "FISIP4001",
    judul: "Dasar-Dasar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Makassar",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 2,
    safety: 8,
    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
  },
  {
    id: 5,
    kode: "PAUD4201",
    judul: "Perkembangan & Konsep Dasar Anak Usia Dini",
    kategori: "MK Wajib",
    upbjj: "Padang",
    lokasiRak: "R2-D1",
    harga: 70000,
    qty: 0,
    safety: 10,
    catatanHTML: "<strong>Segera reorder!</strong>"
  },
  {
    id: 6,
    kode: "MKDK4002",
    judul: "Perkembangan Peserta Didik",
    kategori: "MK Wajib",
    upbjj: "Denpasar",
    lokasiRak: "R1-E2",
    harga: 60000,
    qty: 18,
    safety: 15,
    catatanHTML: ""
  },
  {
    id: 7,
    kode: "SKOM4101",
    judul: "Pengantar Ilmu Komunikasi",
    kategori: "MK Pilihan",
    upbjj: "Surabaya",
    lokasiRak: "R2-B5",
    harga: 58000,
    qty: 5,
    safety: 12,
    catatanHTML: "<em>Edisi revisi 2023</em>"
  },
  {
    id: 8,
    kode: "SKOM4201",
    judul: "Teori Komunikasi",
    kategori: "MK Pilihan",
    upbjj: "Jakarta",
    lokasiRak: "R2-A6",
    harga: 62000,
    qty: 30,
    safety: 20,
    catatanHTML: ""
  },
  {
    id: 9,
    kode: "EKMA4214",
    judul: "Manajemen Sumber Daya Manusia",
    kategori: "MK Wajib",
    upbjj: "Makassar",
    lokasiRak: "R1-C2",
    harga: 72000,
    qty: 3,
    safety: 10,
    catatanHTML: "Reorder segera"
  },
  {
    id: 10,
    kode: "BIOL4110",
    judul: "Biokimia",
    kategori: "Problem-Based",
    upbjj: "Denpasar",
    lokasiRak: "R4-F1",
    harga: 85000,
    qty: 0,
    safety: 5,
    catatanHTML: "<strong>Stok kosong</strong>"
  },
  {
    id: 11,
    kode: "HKUM4201",
    judul: "Hukum Perdata",
    kategori: "MK Wajib",
    upbjj: "Padang",
    lokasiRak: "R1-G3",
    harga: 68000,
    qty: 22,
    safety: 15,
    catatanHTML: ""
  },
  {
    id: 12,
    kode: "ADPU4341",
    judul: "Teori Organisasi",
    kategori: "Problem-Based",
    upbjj: "Jakarta",
    lokasiRak: "R3-A2",
    harga: 75000,
    qty: 9,
    safety: 10,
    catatanHTML: ""
  },
  {
    id: 13,
    kode: "FKIP4401",
    judul: "Strategi Pembelajaran di SD",
    kategori: "MK Wajib",
    upbjj: "Surabaya",
    lokasiRak: "R1-B3",
    harga: 67000,
    qty: 14,
    safety: 12,
    catatanHTML: ""
  },
  {
    id: 14,
    kode: "BIOL4312",
    judul: "Ekologi",
    kategori: "Praktikum",
    upbjj: "Makassar",
    lokasiRak: "R3-C4",
    harga: 78000,
    qty: 0,
    safety: 8,
    catatanHTML: "<em>Stok habis sejak Apr 2025</em>"
  },
  {
    id: 15,
    kode: "EKMA4312",
    judul: "Manajemen Keuangan",
    kategori: "MK Pilihan",
    upbjj: "Denpasar",
    lokasiRak: "R2-E5",
    harga: 70000,
    qty: 6,
    safety: 10,
    catatanHTML: ""
  }
];

const trackingData = {
  "DO2025-001": {
    nim: "123456789",
    nama: "Rina Wulandari",
    status: "Terkirim",
    ekspedisi: "REG",
    tanggalKirim: "2025-08-20",
    paket: "PAKET-UT-001",
    total: 120000,
    perjalanan: [
      { waktu: "2025-08-20 09:15:00", keterangan: "DO Dibuat & Dalam Proses" },
      { waktu: "2025-08-20 11:30:22", keterangan: "Penerimaan di Loket: TANGERANG SELATAN" },
      { waktu: "2025-08-21 06:44:01", keterangan: "Tiba di Hub: JAKARTA SELATAN" },
      { waktu: "2025-08-22 09:00:00", keterangan: "Diteruskan ke Kantor Tujuan" },
      { waktu: "2025-08-23 13:55:11", keterangan: "Paket Terkirim ke Penerima" }
    ]
  },
  "DO2025-002": {
    nim: "987654321",
    nama: "Budi Santoso",
    status: "Dalam Perjalanan",
    ekspedisi: "EXP",
    tanggalKirim: "2025-08-25",
    paket: "PAKET-UT-002",
    total: 140000,
    perjalanan: [
      { waktu: "2025-08-25 08:10:00", keterangan: "DO Dibuat & Dalam Proses" },
      { waktu: "2025-08-25 10:45:00", keterangan: "Penerimaan di Loket: SURABAYA PUSAT" },
      { waktu: "2025-08-25 16:20:00", keterangan: "Tiba di Hub: SURABAYA HUB" }
    ]
  },
  "DO2025-003": {
    nim: "112233445",
    nama: "Sari Dewi",
    status: "Diproses",
    ekspedisi: "REG",
    tanggalKirim: "2025-08-27",
    paket: "PAKET-UT-003",
    total: 125000,
    perjalanan: [
      { waktu: "2025-08-27 07:30:00", keterangan: "DO Dibuat & Dalam Proses" }
    ]
  }
};
