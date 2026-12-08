<template>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <p>&copy; {{ year }} Paul Ross. Designed and built by me with Vue 3 and Vuetify.</p>
      <p><a href="#home">Back to top</a></p>
    </div>
  </footer>
</template>

<script>
export default {
  name: "FooterVue",
  data() {
    return { year: new Date().getFullYear() };
  },
};
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--rule);
  padding: 32px 0;
  font-size: 0.95rem;
  color: var(--graphite);
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 860px) {
  /* room for the phone action bar */
  .site-footer {
    padding-bottom: calc(96px + env(safe-area-inset-bottom));
  }
}
</style>
