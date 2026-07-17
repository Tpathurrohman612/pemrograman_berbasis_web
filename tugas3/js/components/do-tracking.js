// ========== DO TRACKING COMPONENT ==========
Vue.component("do-tracking", {
  template: "#do-tracking-template",
  data() {
    return {
      trackingList: [],
      searchQuery: "",
      searchType: "DO", // 'DO' or 'nim'
      selectedTracking: null,
      showProgressForm: false,
      searchNotFound: false, // dikelola oleh watcher searchQuery
      newProgressItem: {
        waktu: "",
        keterangan: "",
      },
    };
  },
  computed: {
    filteredTracking() {
      if (!this.searchQuery) return this.trackingList;

      return this.trackingList.filter((item) => {
        if (this.searchType === "DO") {
          return (
            item.DO &&
            item.DO.toLowerCase().includes(this.searchQuery.toLowerCase())
          );
        } else if (this.searchType === "nim") {
          return item.nim && item.nim.includes(this.searchQuery);
        }
        return true;
      });
    },
  },

  // ===== WATCHER (IC 5) =====
  watch: {
    /**
     * Watcher: searchQuery
     * Memantau perubahan input pencarian.
     * Otomatis mereset selectedTracking jika query dikosongkan,
     * dan menampilkan peringatan jika hasil pencarian kosong.
     */
    searchQuery(newVal, oldVal) {
      // Reset detail tracking saat query berubah
      this.selectedTracking = null;
      this.showProgressForm = false;

      // Tampilkan info ke konsol jika hasil kosong
      if (newVal && this.filteredTracking.length === 0) {
        console.warn(
          `[Watcher searchQuery] Tidak ada hasil untuk pencarian: "${newVal}"`
        );
        this.searchNotFound = true;
      } else {
        this.searchNotFound = false;
      }
    },

    /**
     * Watcher: searchType
     * Memantau perubahan jenis pencarian (DO / NIM).
     * Otomatis mereset query dan hasil saat tipe pencarian diganti.
     */
    searchType(newVal, oldVal) {
      this.searchQuery = "";
      this.selectedTracking = null;
      this.searchNotFound = false;
      console.log(
        `[Watcher searchType] Jenis pencarian diubah dari "${oldVal}" ke "${newVal}"`
      );
    },
  },
  methods: {
    async loadTrackingData() {
      try {
        this.trackingList = await apiService.getTracking();
      } catch (error) {
        console.error("Error loading tracking data:", error);
      }
    },

    // Handle search
    handleSearch(event) {
      if (event.key === "Enter") {
        // Search sudah otomatis via computed property
      } else if (event.key === "Escape") {
        this.resetSearch();
      }
    },

    resetSearch() {
      this.searchQuery = "";
      this.selectedTracking = null;
    },

    // Select tracking untuk lihat detail
    selectTracking(tracking) {
      this.selectedTracking = tracking;
      this.showProgressForm = false;
      this.newProgressItem = {
        waktu: this.getCurrentTime(),
        keterangan: "",
      };
    },

    // Get current time format
    getCurrentTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const date = String(now.getDate()).padStart(2, "0");
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${date} ${hours}:${minutes}:${seconds}`;
    },

    // Add progress item
    addProgress() {
      if (!this.newProgressItem.keterangan) {
        this.$root.showModal("Validasi", "Keterangan harus diisi", "warning");
        return;
      }

      if (this.selectedTracking) {
        if (!this.selectedTracking.perjalanan) {
          this.selectedTracking.perjalanan = [];
        }
        this.selectedTracking.perjalanan.push({
          waktu: this.newProgressItem.waktu || this.getCurrentTime(),
          keterangan: this.newProgressItem.keterangan,
        });

        // Update tracking in localStorage if it came from storage
        apiService.updateTrackingInStorage(this.selectedTracking);

        // Update tracking list
        const index = this.trackingList.findIndex(
          (t) => t.DO === this.selectedTracking.DO,
        );
        if (index !== -1) {
          this.trackingList[index] = this.selectedTracking;
        }

        this.$root.showModal(
          "Sukses",
          "Progress berhasil ditambahkan",
          "success",
        );
        this.showProgressForm = false;
        this.newProgressItem = {
          waktu: this.getCurrentTime(),
          keterangan: "",
        };
      }
    },

    // Format tanggal
    formatTanggal(dateStr) {
      const date = new Date(dateStr);
      const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      return date.toLocaleDateString("id-ID", options);
    },

    // Format currency
    formatCurrency(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(value);
    },

    // Get status badge class
    getStatusBadgeClass(status) {
      const statusMap = {
        Disiapkan: "badge-info",
        Dikirim: "badge-warning",
        "Dalam Perjalanan": "badge-warning",
        Tiba: "badge-success",
        Diterima: "badge-success",
      };
      return statusMap[status] || "badge-info";
    },
  },
  mounted() {
    this.loadTrackingData();
  },
});
