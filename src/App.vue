<template>
  <v-app>
    <a href="#work" class="skip-link">Skip to work</a>
    <HeaderVue />
    <v-main>
      <Home />
      <WhatIDo />
      <Projects />
      <DesignWork />
      <About />
      <Experience />
      <Contact />
    </v-main>
    <FooterVue />
  </v-app>
</template>

<script>
import HeaderVue from "./components/HeaderVue.vue";
import FooterVue from "./components/FooterVue.vue";
import Home from "./views/Home.vue";
import Projects from "./views/Projects.vue";
import WhatIDo from "./views/WhatIDo.vue";
import DesignWork from "./views/DesignWork.vue";
import About from "./views/About.vue";
import Experience from "./views/Experience.vue";
import Contact from "./views/Contact.vue";

export default {
  components: { HeaderVue, FooterVue, Home, WhatIDo, Projects, DesignWork, About, Experience, Contact },
};
</script>

<style>
.skip-link {
  position: absolute;
  left: 16px;
  top: -48px;
  z-index: 200;
  padding: 10px 14px;
  background: var(--pen);
  color: var(--on-pen);
  border-radius: 4px;
}

.skip-link:focus {
  top: 12px;
  color: var(--on-pen);
}
</style>
