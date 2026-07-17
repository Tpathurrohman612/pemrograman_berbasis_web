var trackingApp = new Vue({
  el: '#tracking-app',

  data: {
    // Reference lists from dataBahanAjar.js
    pengirimanList: pengirimanList,
    paket: paket,
    stok: stokData,   // used for MK title lookup

    // Convert trackingData object → array, sorted by DO number desc
    doList: (function () {
      return Object.keys(trackingData)
        .sort()
        .map(function (noDO) {
          return Object.assign({ noDO: noDO }, trackingData[noDO]);
        });
    }()),

    // ---- UI state ----
    showAddForm: false,
    selectedPaket: null,

    // ---- Search / filter ----
    searchQuery: '',
    filterStatus: '',

    // ---- New DO form ----
    newDO: {
      noDO: '',
      nim: '',
      nama: '',
      ekspedisi: '',
      paketKode: '',
      tanggalKirim: '',
      total: 0
    },
    addErrors: {}
  },

  // ================================================================
  //  COMPUTED
  // ================================================================
  computed: {

    /**
     * Auto-generate the next DO number.
     * Format: DO{YEAR}-{SEQ padded to 3 digits}
     * e.g. DO2025-001, DO2025-002, ...
     */
    nextDONumber: function () {
      var year = new Date().getFullYear();
      var prefix = 'DO' + year + '-';
      var maxSeq = 0;
      this.doList.forEach(function (d) {
        if (d.noDO.startsWith(prefix)) {
          var seq = parseInt(d.noDO.replace(prefix, ''), 10);
          if (!isNaN(seq) && seq > maxSeq) maxSeq = seq;
        }
      });
      var nextSeq = maxSeq + 1;
      return prefix + String(nextSeq).padStart(3, '0');
    },

    /**
     * Filtered and searched DO list.
     * Computed — cached, no manual trigger needed.
     */
    filteredDO: function () {
      var self = this;
      var result = self.doList;

      // Search: NIM, Nama, Nomor DO
      if (self.searchQuery.trim()) {
        var q = self.searchQuery.trim().toLowerCase();
        result = result.filter(function (d) {
          return d.noDO.toLowerCase().includes(q) ||
                 d.nim.toLowerCase().includes(q) ||
                 d.nama.toLowerCase().includes(q);
        });
      }

      // Filter by status
      if (self.filterStatus) {
        result = result.filter(function (d) { return d.status === self.filterStatus; });
      }

      return result;
    }
  },

  // ================================================================
  //  METHODS
  // ================================================================
  methods: {

    // ---- Open / close form ----

    /** Open add form, pre-fill auto-generated DO number and today's date */
    openAddForm: function () {
      this.newDO = {
        noDO: this.nextDONumber,
        nim: '',
        nama: '',
        ekspedisi: '',
        paketKode: '',
        tanggalKirim: this.todayDate(),
        total: 0
      };
      this.selectedPaket = null;
      this.addErrors = {};
      this.showAddForm = true;
      // scroll to top of form
      this.$nextTick(function () {
        var el = document.querySelector('.add-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },

    /** Close add form without saving */
    cancelAdd: function () {
      this.showAddForm = false;
      this.selectedPaket = null;
    },

    // ---- Paket selection ----

    /** When user selects a paket, populate detail preview and total harga */
    onPaketChange: function () {
      var found = null;
      var self = this;
      self.paket.forEach(function (p) {
        if (p.kode === self.newDO.paketKode) found = p;
      });
      self.selectedPaket = found;
      self.newDO.total   = found ? found.harga : 0;
    },

    // ---- Validation ----

    validate: function () {
      var errors = {};
      if (!this.newDO.nim.trim())         errors.nim         = 'NIM wajib diisi';
      if (!this.newDO.nama.trim())        errors.nama        = 'Nama wajib diisi';
      if (!this.newDO.ekspedisi)          errors.ekspedisi   = 'Ekspedisi wajib dipilih';
      if (!this.newDO.paketKode)          errors.paketKode   = 'Paket bahan ajar wajib dipilih';
      if (!this.newDO.tanggalKirim)       errors.tanggalKirim = 'Tanggal kirim wajib diisi';
      this.addErrors = errors;
      return Object.keys(errors).length === 0;
    },

    // ---- Submit ----

    /** Submit new DO and push to list */
    submitDO: function () {
      if (!this.validate()) return;

      var now = new Date();
      var waktuStr = now.toLocaleDateString('id-ID', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        hour12: false
      }).replace(',', '');

      var newEntry = {
        noDO:         this.newDO.noDO,
        nim:          this.newDO.nim,
        nama:         this.newDO.nama,
        status:       'Diproses',
        ekspedisi:    this.newDO.ekspedisi,
        tanggalKirim: this.newDO.tanggalKirim,
        paket:        this.newDO.paketKode,
        total:        this.newDO.total,
        perjalanan: [
          { waktu: waktuStr, keterangan: 'DO Dibuat & Dalam Proses Verifikasi' }
        ]
      };

      this.doList.push(newEntry);
      this.showAddForm  = false;
      this.selectedPaket = null;
    },

    // ---- Lookup helpers ----

    /** Get paket object by kode */
    getPaketDetail: function (kode) {
      var found = null;
      this.paket.forEach(function (p) { if (p.kode === kode) found = p; });
      return found;
    },

    /** Get ekspedisi name by kode */
    getEkspedisiNama: function (kode) {
      var found = null;
      this.pengirimanList.forEach(function (e) { if (e.kode === kode) found = e; });
      return found ? found.nama : kode;
    },

    /** Get MK judul by kode from stok data */
    getMKJudul: function (kodeMK) {
      var found = null;
      this.stok.forEach(function (s) { if (s.kode === kodeMK) found = s; });
      return found ? found.judul : '';
    },

    // ---- Count by status (for summary footer) ----
    countDOStatus: function (status) {
      return this.doList.filter(function (d) { return d.status === status; }).length;
    },

    // ---- Formatting ----

    /** Format YYYY-MM-DD to Indonesian date string */
    formatTanggal: function (dateStr) {
      if (!dateStr) return '—';
      var d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    },

    /** Format number as IDR currency */
    formatCurrency: function (val) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency', currency: 'IDR', minimumFractionDigits: 0
      }).format(val);
    },

    /** Return today's date as YYYY-MM-DD string */
    todayDate: function () {
      var d = new Date();
      var mm = String(d.getMonth() + 1).padStart(2, '0');
      var dd = String(d.getDate()).padStart(2, '0');
      return d.getFullYear() + '-' + mm + '-' + dd;
    }
  }
});
