<template>
  <section id="about" class="section">
    <div class="wrap about-grid">
      <div class="about-text">
        <h2 class="section-title">From the classroom to AI-first development</h2>
        <p>
          I taught high school math for six years, then taught myself to code. The classroom never
          really left: I'm at my best explaining a hard idea simply and making sure everyone in the
          room is on the same page.
        </p>
        <p>
          Next, I want to lead AI-first development. I'm getting there by building the tools myself
          and training in situational leadership.
        </p>

        <figure class="quote">
          <v-icon :icon="mdiFormatQuoteOpen" size="36" class="quote-mark" />
          <blockquote>
            While Paul is a young teacher, he displays professionalism and conscientiousness of a
            seasoned veteran. His willingness to take on new challenges has made him even more versatile.
          </blockquote>
          <figcaption>Matthew Hittenmark, Director, Hyde Leadership Charter School</figcaption>
        </figure>
      </div>

      <div class="toolbox">
        <h3 class="toolbox-title"><v-icon :icon="mdiToolboxOutline" size="22" />My toolbox</h3>
        <div v-for="g in skills" :key="g.area" class="group" :style="{ '--c': g.color }">
          <p class="group-name">{{ g.area }}</p>
          <ul>
            <li v-for="s in g.list" :key="s">{{ s }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { mdiFormatQuoteOpen, mdiToolboxOutline } from "@mdi/js";

export default {
  name: "AboutView",
  data() {
    return {
      mdiFormatQuoteOpen,
      mdiToolboxOutline,
      skills: [
        { area: "Front end", color: "var(--pen)", list: ["Vue 3", "Vuetify", "TypeScript", "JavaScript", "Pinia", "HTML", "CSS"] },
        { area: "Back end", color: "var(--green)", list: ["Node.js", "Express", "C#", ".NET", "SQL Server", "SQLite", "REST APIs"] },
        { area: "AI", color: "var(--highlighter)", list: ["Claude", "Copilot Studio", "LLM workflows", "Prompt design"] },
        { area: "Design", color: "var(--red-pen)", list: ["UI/UX", "Figma", "Design systems", "WCAG 2.1 AA", "Screen reader testing"] },
        { area: "Tooling", color: "var(--graphite)", list: ["Git", "Bitbucket", "GitHub", "Playwright", "Azure", "Vite", "Jira"] },
      ],
    };
  },
};
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 72px;
  align-items: start;
}

.about-text > p {
  font-size: 1.125rem;
  max-width: 54ch;
  margin-bottom: 18px;
}

.quote {
  position: relative;
  margin-top: 36px;
  padding: 26px 26px 22px 30px;
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  border-left: 3px solid var(--red-pen);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
  max-width: 56ch;
}

.quote-mark {
  color: var(--red-pen);
  margin-bottom: 4px;
}

.quote blockquote {
  font-size: 1.1rem;
  font-style: italic;
  margin-bottom: 10px;
}

.quote figcaption {
  color: var(--graphite);
  font-size: 0.95rem;
}

.toolbox {
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  border-radius: var(--card-radius);
  padding: 26px;
  box-shadow: var(--card-shadow);
}

.toolbox-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 18px;
}

.group + .group {
  margin-top: 16px;
}

.group-name {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--c);
  margin-bottom: 6px;
}

.group ul {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.group li {
  font-size: 0.88rem;
  padding: 3px 10px;
  border-radius: 999px;
  color: var(--ink);
  background: color-mix(in srgb, var(--c) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
}

@media (max-width: 900px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
