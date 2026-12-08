<template>
  <header class="site-header" :class="{ scrolled: isScrolled }">
    <div class="wrap header-inner">
      <a href="#home" class="logo">PR<span class="logo-dot" aria-hidden="true">.</span><span class="visually-hidden"> Paul Ross, back to top</span></a>

      <span v-if="visitorCount !== null" class="visits" :title="`${visitorCount.toLocaleString()} site visits`">
        {{ visitorCount.toLocaleString() }} visits
      </span>

      <nav class="nav desktop" aria-label="Sections">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`"
          :class="{ active: activeSection === item.id }"
          :aria-current="activeSection === item.id ? 'true' : null">{{ item.label }}</a>
      </nav>

      <a class="btn btn-primary btn-sm desktop" href="mailto:pross326@gmail.com">Email me</a>

      <button class="menu-btn" type="button" :aria-expanded="String(mobileMenu)" aria-controls="mobile-nav"
        @click="mobileMenu = !mobileMenu">
        <v-icon :icon="mobileMenu ? mdiClose : mdiMenu" />
        <span class="visually-hidden">Menu</span>
      </button>
    </div>

    <nav v-if="mobileMenu" id="mobile-nav" class="mobile-nav" aria-label="Sections">
      <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" @click="mobileMenu = false">{{ item.label }}</a>
    </nav>
  </header>

  <!-- Phones: the three things a recruiter wants, always one tap away -->
  <nav class="action-bar" aria-label="Quick contact">
    <a href="mailto:pross326@gmail.com"><v-icon :icon="mdiEmailOutline" size="20" />Email</a>
    <a :href="resumeUrl" target="_blank" rel="noopener"><v-icon :icon="mdiFileDocumentOutline" size="20" />Resume</a>
    <a href="https://www.linkedin.com/in/paul-ross-ny-nc/" target="_blank" rel="noopener"><v-icon :icon="mdiLinkedin" size="20" />LinkedIn</a>
  </nav>
</template>

<script>
import { mdiMenu, mdiClose, mdiEmailOutline, mdiFileDocumentOutline, mdiLinkedin } from "@mdi/js";
import resumeUrl from "../assets/PaulRossResume2026.pdf?url";

// Public visitor counter (free Abacus API, https://abacus.jasoncameron.dev).
// Only the live site adds a visit; local development just reads the count.
const COUNTER = "https://abacus.jasoncameron.dev/{action}/paulrossdev.com/site-visits";
const IS_LIVE = ["paulrossdev.com", "www.paulrossdev.com"].includes(window.location.hostname);

export default {
  name: "HeaderVue",
  data() {
    return {
      mdiMenu,
      mdiClose,
      mdiEmailOutline,
      mdiFileDocumentOutline,
      mdiLinkedin,
      resumeUrl,
      isScrolled: false,
      activeSection: "home",
      mobileMenu: false,
      visitorCount: null,
      navItems: [
        { id: "work", label: "Work" },
        { id: "design", label: "Design" },
        { id: "about", label: "About" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
      ],
    };
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    this.handleScroll();

    fetch(COUNTER.replace("{action}", IS_LIVE ? "hit" : "get"))
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.value === "number") this.visitorCount = data.value;
      })
      .catch(() => {});
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
  methods: {
    handleScroll() {
      const y = window.scrollY;
      this.isScrolled = y > 12;
      let current = "home";
      for (const item of this.navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop - 160 <= y) current = item.id;
      }
      this.activeSection = current;
    },
  },
};
</script>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  background: rgba(14, 21, 36, 0.86);
  backdrop-filter: saturate(1.4) blur(10px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease;
}

.site-header.scrolled {
  border-bottom-color: var(--rule);
}

.header-inner {
  height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  font-weight: 700;
  font-size: 1.25rem;
  letter-spacing: -0.02em;
  color: var(--ink);
  text-decoration: none;
  padding: 6px 0;
}

.logo-dot {
  color: var(--pen);
}

.btn-sm {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 0.95rem;
}

.visits {
  font-size: 0.85rem;
  color: var(--graphite);
  font-variant-numeric: tabular-nums;
}

.nav {
  margin-left: auto;
  display: flex;
  gap: 4px;
}

.nav a {
  color: var(--graphite);
  text-decoration: none;
  font-weight: 500;
  padding: 8px 12px;
  border-radius: 4px;
}

.nav a:hover {
  color: var(--ink);
}

.nav a.active {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--red-pen);
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
}

.menu-btn {
  display: none;
  margin-left: auto;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  background: none;
  border: 0;
  color: var(--ink);
  cursor: pointer;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  padding: 8px 24px 16px;
  border-top: 1px solid var(--rule);
  background: var(--paper);
}

.mobile-nav a {
  padding: 12px 0;
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid var(--rule);
}

.action-bar {
  display: none;
}

@media (max-width: 860px) {
  .desktop {
    display: none !important;
  }

  .menu-btn {
    display: inline-flex;
  }

  .action-bar {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    position: fixed;
    inset: auto 0 0;
    z-index: 100;
    background: var(--sheet);
    border-top: 1px solid var(--rule);
    padding-bottom: env(safe-area-inset-bottom);
    box-shadow: 0 -8px 24px -12px rgba(0, 0, 0, 0.6);
  }

  .action-bar a {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: 60px;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--pen);
    text-decoration: none;
  }

  .action-bar a + a {
    border-left: 1px solid var(--rule);
  }
}
</style>
