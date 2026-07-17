// ========== ROOT VUE INSTANCE ==========
new Vue({
  el: "#app",
  data: {
    activeTab: "stok",
    modalData: {
      isOpen: false,
      title: "",
      message: "",
      type: "info",
      callback: null,
    },
  },
  methods: {
    /**
     * Show modal dialog
     * @param {string} title - Modal title
     * @param {string} message - Modal message
     * @param {string} type - Modal type: 'info', 'success', 'warning', 'danger'
     * @param {function} callback - Callback function when confirmed
     */
    showModal(title, message, type = "info", callback = null) {
      this.modalData = {
        isOpen: true,
        title: title,
        message: message,
        type: type,
        callback: callback,
      };
    },

    handleModalConfirm() {
      if (
        this.modalData.callback &&
        typeof this.modalData.callback === "function"
      ) {
        this.modalData.callback();
      }
    },

    closeModal() {
      this.modalData.isOpen = false;
    },
  },
  mounted() {
    console.log("Vue App initialized successfully!");
    // Load initial data
    apiService.loadData().then(() => {
      console.log("Data loaded from API");
    });
  },
});
