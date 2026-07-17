// ========== STOCK TABLE COMPONENT ==========
Vue.component("ba-stock-table", {
  template: "#stock-table-template",
  data() {
    return {
      stokList: [],
      filterUtDaerah: "",
      filterKategori: "",
      filterReorder: false,
      formMode: "create", // 'create' or 'edit'
      editingId: null,
      newStokForm: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: "",
        qty: "",
        safety: "",
      },
      utDaerahList: [],
      kategoriList: [],
      sortField: "",
      sortDirection: "asc",
    };
  },
  computed: {
    // Get semua UT Daerah dari data API
    uniqueUtDaerah() {
      return this.utDaerahList.length > 0
        ? this.utDaerahList
        : [...new Set(this.stokList.map((item) => item.upbjj))].sort();
    },
    // Get kategori filtered berdasarkan UT Daerah yang dipilih
    filteredKategori() {
      if (!this.filterUtDaerah) return [];
      return [
        ...new Set(
          this.stokList
            .filter((item) => item.upbjj === this.filterUtDaerah)
            .map((item) => item.kategori),
        ),
      ].sort();
    },
    // Filter & sort tabel
    filteredStokTable() {
      let filtered = this.stokList;

      // Filter UT Daerah
      if (this.filterUtDaerah) {
        filtered = filtered.filter(
          (item) => item.upbjj === this.filterUtDaerah,
        );
      }

      // Filter Kategori
      if (this.filterKategori) {
        filtered = filtered.filter(
          (item) => item.kategori === this.filterKategori,
        );
      }

      // Filter Re-order (hanya yang status Perlu Re-order)
      if (this.filterReorder) {
        filtered = filtered.filter((item) => item.qty < item.safety);
      }

      // Sort
      if (this.sortField) {
        filtered.sort((a, b) => {
          let aVal = a[this.sortField];
          let bVal = b[this.sortField];

          if (typeof aVal === "string") {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
          }

          if (this.sortDirection === "asc") {
            return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
          } else {
            return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
          }
        });
      }

      return filtered;
    },
  },
  // ===== WATCHER (IC 5) =====
  watch: {
    /**
     * Watcher: filterUtDaerah
     * Memantau perubahan filter UT Daerah.
     * Otomatis mereset filterKategori dan sortField saat UT Daerah berubah.
     */
    filterUtDaerah(newVal, oldVal) {
      this.filterKategori = "";
      this.sortField = "";
      this.sortDirection = "asc";
      console.log(
        `[Watcher filterUtDaerah] Filter berubah dari "${oldVal}" ke "${newVal}"`
      );
    },

    /**
     * Watcher: filterReorder (deep watch dengan immediate)
     * Memantau perubahan checkbox re-order.
     * Menampilkan log jumlah item yang perlu re-order.
     */
    filterReorder(newVal) {
      if (newVal) {
        const jumlah = this.stokList.filter(
          (item) => item.qty < item.safety
        ).length;
        console.log(
          `[Watcher filterReorder] Ditemukan ${jumlah} item perlu re-order`
        );
      }
    },
  },

  methods: {
    async loadStokData() {
      try {
        this.stokList = await apiService.getStok();
      } catch (error) {
        console.error("Error loading stok data:", error);
      }
    },

    // Reset form
    resetForm() {
      this.newStokForm = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: "",
        qty: "",
        safety: "",
      };
      this.formMode = "create";
      this.editingId = null;
    },

    // Edit stok
    editStok(id) {
      const stok = this.stokList.find((item) => item.id === id);
      if (stok) {
        this.newStokForm = { ...stok };
        this.formMode = "edit";
        this.editingId = id;
        // Scroll to form
        setTimeout(() => {
          document
            .querySelector(".stok-form-section")
            .scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    },

    // Save stok (Create or Update)
    saveStok() {
      // Validasi
      if (
        !this.newStokForm.kode ||
        !this.newStokForm.judul ||
        !this.newStokForm.kategori
      ) {
        this.$root.showModal(
          "Validasi",
          "Kode, Judul, dan Kategori harus diisi",
          "warning",
        );
        return;
      }

      if (this.formMode === "create") {
        // Create new
        const newStok = {
          id: Math.max(...this.stokList.map((s) => s.id), 0) + 1,
          ...this.newStokForm,
          harga: parseInt(this.newStokForm.harga) || 0,
          qty: parseInt(this.newStokForm.qty) || 0,
          safety: parseInt(this.newStokForm.safety) || 0,
        };
        this.stokList.push(newStok);
        this.$root.showModal(
          "Sukses",
          "Data stok berhasil ditambahkan",
          "success",
        );
      } else {
        // Update existing
        const index = this.stokList.findIndex(
          (item) => item.id === this.editingId,
        );
        if (index !== -1) {
          this.stokList[index] = {
            ...this.stokList[index],
            ...this.newStokForm,
            harga: parseInt(this.newStokForm.harga) || 0,
            qty: parseInt(this.newStokForm.qty) || 0,
            safety: parseInt(this.newStokForm.safety) || 0,
          };
          this.$root.showModal(
            "Sukses",
            "Data stok berhasil diperbarui",
            "success",
          );
        }
      }
      // Save to localStorage
      this.saveStokToLocalStorage();
      this.resetForm();
    },

    // Delete stok
    deleteStok(id) {
      this.$root.modalData = {
        isOpen: true,
        title: "Konfirmasi Hapus",
        message: "Apakah Anda yakin ingin menghapus data stok ini?",
        type: "danger",
        callback: () => {
          this.stokList = this.stokList.filter((item) => item.id !== id);
          // Save to localStorage
          this.saveStokToLocalStorage();
          this.$root.showModal(
            "Sukses",
            "Data stok berhasil dihapus",
            "success",
          );
        },
      };
    },

    // Handle Enter key on form
    handleFormKeydown(event) {
      if (event.key === "Enter") {
        this.saveStok();
      }
    },

    // Format currency
    formatCurrency(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(value);
    },

    // Sort handler
    setSortField(field) {
      if (this.sortField === field) {
        this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
      } else {
        this.sortField = field;
        this.sortDirection = "asc";
      }
    },

    // Load UT Daerah list from API
    async loadUtDaerahList() {
      try {
        this.utDaerahList = await apiService.getUtDaerahList();
      } catch (error) {
        console.error("Error loading UT Daerah list:", error);
      }
    },

    // Save stok to localStorage
    saveStokToLocalStorage() {
      apiService.saveStokToStorage(this.stokList);
    },
  },
  mounted() {
    this.loadStokData();
    this.loadUtDaerahList();
  },
});
