// ========== API SERVICE - Data Management ==========
// Service untuk mengakses data dari dataBahanAjar.json
// Kompatibel dengan struktur data asli + LocalStorage support

class ApiService {
  constructor() {
    this.baseUrl = "data/dataBahanAjar.json";
    this.data = null;
    this.stokNormalized = [];
    this.trackingFromStorage = [];
  }

  /**
   * LocalStorage Keys
   */
  get STORAGE_KEYS() {
    return {
      STOK: "bahan_ajar_stok",
      TRACKING: "bahan_ajar_tracking",
      ORDERS: "bahan_ajar_orders",
    };
  }

  /**
   * Save stok ke localStorage
   */
  saveStokToStorage(stok) {
    try {
      localStorage.setItem(this.STORAGE_KEYS.STOK, JSON.stringify(stok));
    } catch (error) {
      console.error("Error saving stok to storage:", error);
    }
  }

  /**
   * Load stok dari localStorage
   */
  loadStokFromStorage() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEYS.STOK);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error loading stok from storage:", error);
      return null;
    }
  }

  /**
   * Save tracking ke localStorage
   */
  saveTrackingToStorage(tracking) {
    try {
      localStorage.setItem(
        this.STORAGE_KEYS.TRACKING,
        JSON.stringify(tracking),
      );
    } catch (error) {
      console.error("Error saving tracking to storage:", error);
    }
  }

  /**
   * Load tracking dari localStorage
   */
  loadTrackingFromStorage() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEYS.TRACKING);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error loading tracking from storage:", error);
      return null;
    }
  }

  /**
   * Tambah tracking baru (pesanan)
   */
  addNewTracking(tracking) {
    try {
      const existingTracking = this.loadTrackingFromStorage() || [];
      existingTracking.push(tracking);
      this.saveTrackingToStorage(existingTracking);
      this.trackingFromStorage = existingTracking;
      return true;
    } catch (error) {
      console.error("Error adding tracking:", error);
      return false;
    }
  }

  /**
   * Update tracking yang sudah ada di storage
   */
  updateTrackingInStorage(updatedTracking) {
    try {
      const existingTracking = this.loadTrackingFromStorage() || [];
      const index = existingTracking.findIndex(
        (t) => t.DO === updatedTracking.DO,
      );
      if (index !== -1) {
        existingTracking[index] = updatedTracking;
        this.saveTrackingToStorage(existingTracking);
        this.trackingFromStorage = existingTracking;
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error updating tracking:", error);
      return false;
    }
  }

  /**
   * Fetch data dari JSON file
   */
  async loadData() {
    try {
      if (this.data) return this.data;

      const response = await fetch(this.baseUrl);
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      this.data = await response.json();

      // Load tracking dari storage
      const storageTracking = this.loadTrackingFromStorage();
      if (storageTracking && storageTracking.length > 0) {
        this.trackingFromStorage = storageTracking;
      }

      this.normalizeStok(); // Normalize stok data with ID
      return this.data;
    } catch (error) {
      console.error("Error loading data:", error);
      return this.getDefaultData();
    }
  }

  /**
   * Normalize stok data - add ID jika belum ada
   */
  normalizeStok() {
    if (this.data && this.data.stok) {
      this.stokNormalized = this.data.stok.map((item, index) => ({
        id: index + 1,
        ...item,
      }));
    }
  }

  /**
   * Get default data structure (fallback)
   */
  getDefaultData() {
    return {
      upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
      kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
      pengirimanList: [
        { kode: "REG", nama: "Reguler (3-5 hari)" },
        { kode: "EXP", nama: "Ekspres (1-2 hari)" },
      ],
      paket: [],
      stok: [],
      tracking: [],
    };
  }

  /**
   * Get semua data stok (dengan ID normalization)
   */
  async getStok() {
    const data = await this.loadData();
    return this.stokNormalized.length > 0
      ? this.stokNormalized
      : data.stok || [];
  }

  /**
   * Get satu stok by ID
   */
  async getStokById(id) {
    const stok = await this.getStok();
    return stok.find((item) => item.id === id);
  }

  /**
   * Get stok by kode
   */
  async getStokByKode(kode) {
    const stok = await this.getStok();
    return stok.find((item) => item.kode === kode);
  }

  /**
   * Get list UT Daerah
   */
  async getUtDaerahList() {
    const data = await this.loadData();
    return data.upbjjList || data.upbjjList || [];
  }

  /**
   * Get list Kategori
   */
  async getKategoriList() {
    const data = await this.loadData();
    return data.kategoriList || [];
  }

  /**
   * Get paket list
   */
  async getPaketList() {
    const data = await this.loadData();
    return data.paket || [];
  }

  /**
   * Get paket by kode
   */
  async getPaketByKode(kode) {
    const paket = await this.getPaketList();
    return paket.find((p) => p.kode === kode);
  }

  /**
   * Get tracking data (normalize format + combine with storage)
   */
  async getTracking() {
    const data = await this.loadData();
    let trackingArray = [];

    // Get dari JSON file
    if (data.tracking) {
      data.tracking.forEach((trackingObj) => {
        Object.keys(trackingObj).forEach((doNo) => {
          trackingArray.push({
            DO: doNo,
            ...trackingObj[doNo],
          });
        });
      });
    }

    // Combine dengan tracking dari localStorage
    if (this.trackingFromStorage && this.trackingFromStorage.length > 0) {
      trackingArray = [...trackingArray, ...this.trackingFromStorage];
    }

    return trackingArray;
  }

  /**
   * Get tracking by NO
   */
  async getTrackingByNo(doNo) {
    const tracking = await this.getTracking();
    return tracking.find((t) => t.DO === doNo);
  }

  /**
   * Get tracking by NIM
   */
  async getTrackingByNim(nim) {
    const tracking = await this.getTracking();
    return tracking.filter((t) => t.nim && t.nim.includes(nim));
  }

  /**
   * Generate NO DO otomatis
   */
  async generateNoDO() {
    const tracking = await this.getTracking();
    const year = new Date().getFullYear();
    const lastSequence = tracking.filter(
      (t) => t.DO && t.DO.includes(year.toString()),
    ).length;
    const newSequence = String(lastSequence + 1).padStart(4, "0");
    return `DO${year}-${newSequence}`;
  }
}

// Create global instance
const apiService = new ApiService();
