const app = new Vue({
  el: '#app',

  data: {
    // Reference lists from dataBahanAjar.js
    upbjjList: upbjjList,
    kategoriList: kategoriList,

    // Main data — deep copy to avoid mutating source
    stok: stokData.map(function (item) {
      return Object.assign({}, item);
    }),

    // ---- Filter state ----
    filterUpbjj: '',
    filterKategori: '',
    filterLowStock: false,
    filterEmptyStock: false,

    // ---- Sort state ----
    sortBy: '',
    sortDir: 'asc',

    // ---- Edit modal ----
    showEditModal: false,
    editingItem: null,

    // ---- Add form ----
    showAddForm: false,
    newItem: {
      kode: '',
      judul: '',
      kategori: '',
      upbjj: '',
      lokasiRak: '',
      harga: 0,
      qty: 0,
      safety: 0,
      catatanHTML: ''
    },
    addErrors: {},

    // Internal ID counter
    _nextId: stokData.length + 1
  },

  // ================================================================
  //  COMPUTED — all filtering/sorting in one cached computed prop
  //  Vue automatically re-evaluates only when dependencies change.
  // ================================================================
  computed: {

    /**
     * Categories that actually exist for the selected UT-Daerah.
     * Drives the dependent "Kategori MK" filter.
     */
    availableKategori: function () {
      var self = this;
      if (!self.filterUpbjj) return [];
      var seen = {};
      var result = [];
      self.stok.forEach(function (s) {
        if (s.upbjj === self.filterUpbjj && !seen[s.kategori]) {
          seen[s.kategori] = true;
          result.push(s.kategori);
        }
      });
      return result;
    },

    /**
     * Fully filtered + sorted stock list.
     * Computed — cached by Vue, no manual recompute needed.
     */
    filteredStok: function () {
      var self = this;
      var result = self.stok;

      // Filter by UT-Daerah
      if (self.filterUpbjj) {
        result = result.filter(function (s) { return s.upbjj === self.filterUpbjj; });
      }

      // Filter by Kategori (only meaningful after UPBJJ is chosen)
      if (self.filterKategori) {
        result = result.filter(function (s) { return s.kategori === self.filterKategori; });
      }

      // Filter: qty < safety (low stock — exclude 0 so it's distinct from "kosong")
      if (self.filterLowStock) {
        result = result.filter(function (s) { return s.qty > 0 && s.qty < s.safety; });
      }

      // Filter: qty === 0 (out of stock)
      if (self.filterEmptyStock) {
        result = result.filter(function (s) { return s.qty === 0; });
      }

      // Sort
      if (self.sortBy) {
        var field = self.sortBy;
        var dir = self.sortDir === 'asc' ? 1 : -1;
        result = result.slice().sort(function (a, b) {
          var va = typeof a[field] === 'string' ? a[field].toLowerCase() : a[field];
          var vb = typeof b[field] === 'string' ? b[field].toLowerCase() : b[field];
          if (va < vb) return -1 * dir;
          if (va > vb) return  1 * dir;
          return 0;
        });
      }

      return result;
    },

    /**
     * All items that need reorder (qty < safety OR qty === 0).
     * Used for the banner alert independent of active filters.
     */
    reorderList: function () {
      return this.stok.filter(function (s) { return s.qty < s.safety; });
    }
  },

  // ================================================================
  //  METHODS
  // ================================================================
  methods: {

    /** Return 'aman' | 'menipis' | 'kosong' for a stock item */
    getStatus: function (item) {
      if (item.qty === 0) return 'kosong';
      if (item.qty < item.safety) return 'menipis';
      return 'aman';
    },

    /** Count items by status in the current filtered list */
    countStatus: function (status) {
      var self = this;
      return self.filteredStok.filter(function (s) {
        return self.getStatus(s) === status;
      }).length;
    },

    // ---- Filter helpers ----

    /** Reset all filter and sort controls */
    resetFilter: function () {
      this.filterUpbjj    = '';
      this.filterKategori = '';
      this.filterLowStock  = false;
      this.filterEmptyStock = false;
      this.sortBy  = '';
      this.sortDir = 'asc';
    },

    /** When UT-Daerah changes, clear dependent Kategori filter */
    onUpbjjChange: function () {
      this.filterKategori = '';
    },

    /** Toggle sort column; flip direction if same column clicked again */
    toggleSort: function (field) {
      if (this.sortBy === field) {
        this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortBy  = field;
        this.sortDir = 'asc';
      }
    },

    // ---- Edit ----

    /** Open edit modal with a copy of the item */
    openEdit: function (item) {
      this.editingItem  = Object.assign({}, item);
      this.showEditModal = true;
    },

    /** Persist edit changes back into the main stok array */
    saveEdit: function () {
      var self = this;
      var idx  = self.stok.findIndex(function (s) { return s.id === self.editingItem.id; });
      if (idx !== -1) {
        Vue.set(self.stok, idx, Object.assign({}, self.editingItem));
      }
      self.showEditModal = false;
      self.editingItem   = null;
    },

    /** Close edit modal without saving */
    cancelEdit: function () {
      this.showEditModal = false;
      this.editingItem   = null;
    },

    // ---- Add ----

    /** Client-side validation for new item form */
    validateAdd: function () {
      var errors = {};
      if (!this.newItem.kode)                errors.kode      = 'Kode MK wajib diisi';
      if (!this.newItem.judul)               errors.judul     = 'Judul wajib diisi';
      if (!this.newItem.kategori)            errors.kategori  = 'Kategori wajib dipilih';
      if (!this.newItem.upbjj)               errors.upbjj     = 'UT-Daerah wajib dipilih';
      if (!this.newItem.lokasiRak)           errors.lokasiRak = 'Lokasi Rak wajib diisi';
      if (this.newItem.qty < 0)              errors.qty       = 'Stok tidak boleh negatif';
      if (this.newItem.safety < 0)           errors.safety    = 'Safety Stock tidak boleh negatif';
      if (!this.newItem.harga || this.newItem.harga <= 0)
                                             errors.harga     = 'Harga harus lebih dari 0';
      this.addErrors = errors;
      return Object.keys(errors).length === 0;
    },

    /** Add validated item to the stok array */
    addItem: function () {
      if (!this.validateAdd()) return;
      this.stok.push(Object.assign({}, this.newItem, { id: this._nextId++ }));
      this.resetNewItem();
      this.showAddForm = false;
    },

    /** Close add form without saving */
    cancelAdd: function () {
      this.resetNewItem();
      this.showAddForm = false;
    },

    /** Clear new-item form fields */
    resetNewItem: function () {
      this.newItem = {
        kode: '', judul: '', kategori: '', upbjj: '',
        lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: ''
      };
      this.addErrors = {};
    },

    // ---- Formatting ----

    /** Format number as IDR currency */
    formatCurrency: function (val) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency', currency: 'IDR', minimumFractionDigits: 0
      }).format(val);
    }
  }
});
