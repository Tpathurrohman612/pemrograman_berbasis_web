// ========== STATUS BADGE COMPONENT ==========
Vue.component("status-badge", {
  template: "#status-badge-template",
  props: {
    stok: {
      type: Number,
      required: true,
    },
    safetyStock: {
      type: Number,
      required: true,
    },
  },
  computed: {
    badgeStatus() {
      return this.stok >= this.safetyStock ? "Aman" : "Perlu Re-order";
    },
    badgeClass() {
      return this.stok >= this.safetyStock ? "badge-success" : "badge-danger";
    },
  },
});
