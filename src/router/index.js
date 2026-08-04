import { createRouter, createWebHashHistory } from "vue-router";
import Home from "../views/Home.vue";
import Review from "../views/Review.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/reviews",
    name: "Review",
    component: Review,
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// Send a GA4 page_view on every route change (automatic page_view tracking
// is disabled in index.html since gtag can't see SPA hash navigation on its own)
router.afterEach((to) => {
  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_title: document.title,
      page_path: to.fullPath,
      page_location: window.location.href,
    });
  }
});

export default router;
