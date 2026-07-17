// ========== ORDER FORM COMPONENT ==========
Vue.component("order-form", {
  template: "#order-form-template",
  data() {
    return {
      orderForm: {
        DO: "",
        nim: "",
        nama: "",
        ekspedisi: "REG",
        paketKode: "",
        tanggalKirim: "",
        total: 0,
      },
      paketList: [],
      selectedPaket: null,
      paketDetail: [],
      pengirimanList: [],
      ordersList: [],
      formSubmitted: false,
    };
  },
  computed: {
    isFormValid() {
      return (
        this.orderForm.nim &&
        this.orderForm.nama &&
        this.orderForm.paketKode &&
        this.orderForm.tanggalKirim
      );
    },
    displayTanggalKirim() {
      if (!this.orderForm.tanggalKirim) return "";
      const date = new Date(this.orderForm.tanggalKirim);
      const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      return date.toLocaleDateString("id-ID", options);
    },
  },
  methods: {
    async loadPaketData() {
      try {
        this.paketList = await apiService.getPaketList();
        const data = await apiService.loadData();
        this.pengirimanList = data.pengirimanList || [];
      } catch (error) {
        console.error("Error loading paket data:", error);
      }
    },

    async generateNoDO() {
      try {
        this.orderForm.DO = await apiService.generateNoDO();
      } catch (error) {
        console.error("Error generating NO DO:", error);
      }
    },

    // Handle paket selection
    async selectPaket(paketKode) {
      this.orderForm.paketKode = paketKode;
      const paket = this.paketList.find((p) => p.kode === paketKode);

      if (paket) {
        this.selectedPaket = paket;
        this.orderForm.total = paket.harga;

        // Load detail paket items
        this.paketDetail = [];
        try {
          if (paket.isi && Array.isArray(paket.isi)) {
            for (const kodeItem of paket.isi) {
              const stok = await apiService.getStokByKode(kodeItem);
              if (stok) {
                this.paketDetail.push({
                  kode: kodeItem,
                  judul: stok.judul,
                  harga: stok.harga,
                  subTotal: stok.harga,
                });
              }
            }
          }
        } catch (error) {
          console.error("Error loading paket detail:", error);
        }
      }
    },

    // Set tanggal hari ini
    setTodayDate() {
      const today = new Date().toISOString().split("T")[0];
      this.orderForm.tanggalKirim = today;
    },

    // Submit form
    submitOrder() {
      this.formSubmitted = true;

      if (!this.isFormValid) {
        this.$root.showModal(
          "Validasi",
          "Silakan lengkapi semua field yang diperlukan",
          "warning",
        );
        return;
      }

      // Create tracking object
      const newTracking = {
        DO: this.orderForm.DO,
        nim: this.orderForm.nim,
        nama: this.orderForm.nama,
        status: "Disiapkan",
        ekspedisi: this.orderForm.ekspedisi,
        tanggalKirim: this.orderForm.tanggalKirim,
        paket: this.orderForm.paketKode,
        total: this.orderForm.total,
        perjalanan: [
          {
            waktu: this.getCurrentTime(),
            keterangan: "Pesanan telah diterima dan sedang disiapkan",
          },
        ],
      };

      // Save to tracking localStorage
      apiService.addNewTracking(newTracking);

      // Also save to orders list for display
      const orderObj = {
        [this.orderForm.DO]: {
          nim: this.orderForm.nim,
          nama: this.orderForm.nama,
          status: "Disiapkan",
          ekspedisi: this.orderForm.ekspedisi,
          tanggalKirim: this.orderForm.tanggalKirim,
          paket: this.orderForm.paketKode,
          total: this.orderForm.total,
        },
      };
      this.ordersList.push(orderObj);

      this.$root.showModal(
        "Sukses",
        `Pesanan berhasil dibuat dengan NO: ${this.orderForm.DO}\n\nPesanan akan muncul di halaman Tracking DO`,
        "success",
      );
      this.resetForm();
    },

    // Reset form
    resetForm() {
      this.orderForm = {
        DO: "",
        nim: "",
        nama: "",
        ekspedisi: "REG",
        paketKode: "",
        tanggalKirim: "",
        total: 0,
      };
      this.selectedPaket = null;
      this.paketDetail = [];
      this.formSubmitted = false;
      this.generateNoDO();
      this.setTodayDate();
    },

    // Get current time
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

    // Format currency
    formatCurrency(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(value);
    },

    // Get pengiriman name
    getPengirimanName(kode) {
      const item = this.pengirimanList.find((p) => p.kode === kode);
      return item ? item.nama : kode;
    },
  },
  mounted() {
    this.loadPaketData();
    this.generateNoDO();
    this.setTodayDate();
  },
});
