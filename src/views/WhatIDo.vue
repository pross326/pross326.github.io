<template>
  <section id="what-i-do" class="section">
    <div class="wrap">
      <header class="section-head">
        <h2 class="section-title">What I bring to a team</h2>
      </header>

      <ul class="cards">
        <li v-for="c in cards" :key="c.title" class="card" :style="{ '--c': c.color }">
          <span class="badge"><v-icon :icon="c.icon" size="24" /></span>
          <h3>{{ c.title }}</h3>
          <p class="body">{{ c.body }}</p>
          <p class="proof">
            <v-icon :icon="mdiCheckCircle" size="18" class="proof-icon" />
            <span>{{ c.proof }}</span>
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import { mdiAccountGroupOutline, mdiPaletteSwatchOutline, mdiEarth, mdiCreationOutline, mdiCheckCircle } from "@mdi/js";

export default {
  name: "WhatIDo",
  data() {
    return {
      mdiCheckCircle,
      cards: [
        {
          title: "I turn requests into the right thing to build",
          body: "I dig into who a request is for and what they actually need, and push back when it won't help.",
          proof: "Partner to business units across the company",
          icon: mdiAccountGroupOutline,
          color: "var(--green)",
        },
        {
          title: "Interfaces people get on the first try",
          body: "From Figma sketch to accessible, responsive Vue app.",
          proof: "UI/UX expert for AI training at Mercor",
          icon: mdiPaletteSwatchOutline,
          color: "var(--red-pen)",
        },
        {
          title: "Internal tools used around the world",
          body: "Vue and Vuetify up front, Node, .NET and SQL behind.",
          proof: "Designed, built and shipped end to end",
          icon: mdiEarth,
          color: "var(--pen)",
        },
        {
          title: "AI tools with a person in charge",
          body: "I build AI tools that speed up the work, with a developer approving everything that ships.",
          proof: "PatchWork saves the team an estimated 10 hours a week",
          icon: mdiCreationOutline,
          color: "var(--highlighter)",
        },
      ],
    };
  },
};
</script>

<style scoped>
.cards {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  border-radius: var(--card-radius);
  padding: 24px 22px 20px;
  box-shadow: var(--card-shadow);
  transition: transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.22s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.22s ease;
}

.card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--c) 55%, transparent);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 28px 50px -26px color-mix(in srgb, var(--c) 55%, transparent);
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 10px;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 15%, transparent);
  margin-bottom: 18px;
}

.card h3 {
  font-size: 1.2rem;
  line-height: 1.3;
  font-weight: 700;
  margin-bottom: 10px;
}

.body {
  color: var(--graphite);
  font-size: 0.98rem;
  margin-bottom: 18px;
}

.proof {
  margin-top: auto;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding-top: 14px;
  border-top: 1px dashed var(--rule);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ink);
}

.proof-icon {
  color: var(--c);
  flex: none;
  margin-top: 1px;
}

@media (max-width: 1080px) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .cards {
    grid-template-columns: 1fr;
  }

  .card:hover {
    transform: none;
  }
}
</style>
