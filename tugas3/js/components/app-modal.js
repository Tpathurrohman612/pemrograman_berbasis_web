// ========== APP MODAL COMPONENT ==========
Vue.component("app-modal", {
  template: "#app-modal-template",
  props: {
    isOpen: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "Konfirmasi",
    },
    message: {
      type: String,
      default: "",
    },
    type: {
      type: String,
      default: "info", // 'info', 'success', 'warning', 'danger'
    },
  },
  methods: {
    confirm() {
      this.$emit("confirm");
      this.close();
    },
    close() {
      this.$emit("close");
    },
  },
});
