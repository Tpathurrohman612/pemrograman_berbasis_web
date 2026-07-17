// ========== VUE FILTERS (IC 7 - Formatting data teks menggunakan konsep filter) ==========

/**
 * Filter: rupiah
 * Mengubah angka menjadi format mata uang Rupiah Indonesia
 * Contoh penggunaan: {{ stok.harga | rupiah }}
 */
Vue.filter("rupiah", function (value) {
  if (!value && value !== 0) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
});

/**
 * Filter: tanggalIndo
 * Mengubah string tanggal menjadi format tanggal Indonesia lengkap
 * Contoh penggunaan: {{ tracking.tanggalKirim | tanggalIndo }}
 */
Vue.filter("tanggalIndo", function (value) {
  if (!value) return "-";
  const date = new Date(value);
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});

/**
 * Filter: uppercase
 * Mengubah teks menjadi huruf kapital semua
 * Contoh penggunaan: {{ stok.kode | uppercase }}
 */
Vue.filter("uppercase", function (value) {
  if (!value) return "";
  return value.toString().toUpperCase();
});

/**
 * Filter: truncate
 * Memotong teks jika melebihi panjang tertentu
 * Contoh penggunaan: {{ stok.judul | truncate(30) }}
 */
Vue.filter("truncate", function (value, length = 50) {
  if (!value) return "";
  if (value.length <= length) return value;
  return value.substring(0, length) + "...";
});

/**
 * Filter: statusLabel
 * Mengubah kode status menjadi label yang lebih ramah
 * Contoh penggunaan: {{ tracking.status | statusLabel }}
 */
Vue.filter("statusLabel", function (value) {
  const statusMap = {
    Disiapkan: "📦 Disiapkan",
    Dikirim: "🚚 Dikirim",
    "Dalam Perjalanan": "🛣️ Dalam Perjalanan",
    Tiba: "📍 Tiba",
    Diterima: "✅ Diterima",
  };
  return statusMap[value] || value;
});
