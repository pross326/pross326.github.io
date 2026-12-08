<template>
  <section id="work" class="section">
    <div class="wrap">
      <header class="section-head">
        <h2 class="section-title">Things I've built</h2>
      </header>

      <article v-for="(p, i) in studies" :id="p.id" :key="p.id" class="study" :class="{ flip: i % 2 === 1 }"
        :style="{ '--c': p.color }">
        <div class="study-top">
          <div class="study-text">
            <p class="kind"><v-icon :icon="p.icon" size="16" />{{ p.kind }}</p>
            <h3 class="study-title">{{ p.title }}</h3>
            <p class="summary">{{ p.summary }}</p>
            <p v-if="p.metric" class="metric"><strong>{{ p.metric.value }}</strong>{{ p.metric.label }}</p>

            <ul class="stack" aria-label="Built with">
              <li v-for="t in p.stack" :key="t">{{ t }}</li>
            </ul>

            <div class="actions">
              <a v-if="p.link" class="btn btn-quiet" :href="p.link.url" target="_blank" rel="noopener">
                {{ p.link.label }}
                <svg class="btn-icon nudge-up" viewBox="0 0 24 24" aria-hidden="true"><path :d="mdiArrowTopRight" fill="currentColor" /></svg>
                <span class="visually-hidden">(opens in a new tab)</span>
              </a>

              <!-- secondary call to action that reveals the story -->
              <button class="story-btn" type="button" :aria-expanded="String(!!open[p.id])"
                :aria-controls="`${p.id}-story`" @click="open[p.id] = !open[p.id]">
                <span class="sb-steps" aria-hidden="true">
                  <span v-for="d in details" :key="d.key" class="sb-dot" :style="{ '--d': d.color }">
                    <v-icon :icon="d.icon" size="14" />
                  </span>
                </span>
                <span class="sb-text">
                  <span class="sb-label">{{ open[p.id] ? "Hide the story" : "How I built it" }}</span>
                  <span class="sb-sub">Problem, approach and result</span>
                </span>
                <v-icon :icon="mdiChevronDown" size="22" class="sb-chevron" />
              </button>
            </div>
          </div>

          <div class="study-visual">
            <PatchWorkDemo v-if="p.id === 'patchwork'" />
            <div v-else class="frame">
              <img :src="p.image" :alt="p.imageAlt" class="shot" loading="lazy" />
            </div>
          </div>
        </div>

        <div :id="`${p.id}-story`" class="reveal" :class="{ open: open[p.id] }" :inert="!open[p.id] || null">
          <div class="reveal-inner">
            <ol class="story" :aria-label="`${p.title}: problem, approach and result`">
              <li v-for="(d, k) in details" :key="d.key" class="story-step" :style="{ '--d': d.color, '--k': k }">
                <div class="story-head">
                  <span class="story-node"><v-icon :icon="d.icon" size="20" /></span>
                  <span class="story-label">{{ d.label }}</span>
                </div>
                <p class="story-body">{{ p[d.key] }}</p>
              </li>
            </ol>
          </div>
        </div>
      </article>

      <div class="also">
        <h3 class="also-title">Also built</h3>
        <ul class="also-list">
          <li v-for="o in others" :key="o.title" :style="{ '--c': o.color }">
            <span class="also-icon"><v-icon :icon="o.icon" size="22" /></span>
            <div>
              <a :href="o.url" target="_blank" rel="noopener">{{ o.title }}</a>
              <p>{{ o.desc }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import {
  mdiFlagOutline, mdiLightbulbOnOutline, mdiCheckCircleOutline, mdiChevronDown,
  mdiArrowTopRight, mdiCreationOutline, mdiGoogleChrome, mdiHeartPulse, mdiSilverwareForkKnife,
  mdiHumanHandsup, mdiWeatherSunsetUp,
} from "@mdi/js";
import PatchWorkDemo from "../components/PatchWorkDemo.vue";
import shotHealth from "../assets/project-health-ai-dashboard.webp";
import shotClearvue from "../assets/project-clearvue.webp";

export default {
  name: "ProjectsView",
  components: { PatchWorkDemo },
  data() {
    return {
      mdiArrowTopRight,
      mdiChevronDown,
      open: {},
      details: [
        { key: "given", label: "Problem", icon: mdiFlagOutline, color: "var(--red-pen)" },
        { key: "approach", label: "Approach", icon: mdiLightbulbOnOutline, color: "var(--pen)" },
        { key: "result", label: "Result", icon: mdiCheckCircleOutline, color: "var(--green)" },
      ],
      studies: [
        {
          id: "patchwork",
          kind: "AI workflow tool",
          icon: mdiCreationOutline,
          color: "var(--highlighter)",
          title: "PatchWork",
          metric: { value: "~10 hrs", label: "a week saved for the team (estimated)" },
          summary: "An internal tool I designed and built. AI drafts website edits from team requests, and a developer approves them before they go live.",
          given: "Small website edits kept arriving as tickets. Each one meant a developer reading it, finding the file, making the edit and opening a pull request by hand.",
          approach: "PatchWork reads the request, uses an LLM to find the right file and draft the edit, and opens a pull request with a plain-language summary. A developer approves every change, and everything is logged.",
          result: "Routine edits become a quick review instead of a manual chore, saving the team an estimated 10 hours a week.",
          stack: ["Vue 3", "Vuetify", "Node.js", "Express", "SQLite", "Playwright", "Claude API"],
        },
        {
          id: "clearvue",
          kind: "Chrome extension",
          icon: mdiGoogleChrome,
          color: "var(--green)",
          title: "ClearVue",
          summary: "A Chrome extension that explains what a Vue app is doing, in plain English.",
          given: "DevTools show what a Vue app is doing, but not what it means. Newer developers, designers and testers get stuck.",
          approach: "A DevTools panel that explains each API call, component and error in plain language, and flags auth and accessibility problems. No permissions, no data collected.",
          result: "Published on the Chrome Web Store.",
          stack: ["JavaScript", "Chrome DevTools API"],
          image: shotClearvue,
          imageAlt: "ClearVue logo and tagline: Vue DevTools in plain English",
          link: { url: "https://chromewebstore.google.com/detail/ldkplcfnffeaeejclklfbfgfkaimpnod", label: "Get it on the Chrome Web Store" },
        },
        {
          id: "health-ai",
          kind: "AI dashboard",
          icon: mdiHeartPulse,
          color: "var(--red-pen)",
          title: "Health AI Dashboard",
          summary: "Ninety days of Apple Health data as clear charts, with a plain-language summary from Claude.",
          given: "Apple Health collects tons of data and offers very little insight about what changed or why.",
          approach: "A Vue 3 dashboard for activity, sleep, heart rate and body composition, with Claude writing the trend summaries through a small serverless proxy. Health data never leaves the device.",
          result: "A working demo anyone can try with sample data.",
          stack: ["Vue 3", "Vuetify", "Pinia", "ApexCharts", "Claude API", "Vercel"],
          image: shotHealth,
          imageAlt: "Health AI Dashboard showing daily steps, sleep, heart rate and an AI summary panel",
          link: { url: "https://health-ai-dashboard-eosin.vercel.app/#/", label: "Try the demo" },
        },
      ],
      others: [
        { title: "Restaurant Rater", url: "https://restaurant-rater-psi.vercel.app/", desc: "Check in, rate and share restaurants. Vue 3 and Supabase.", icon: mdiSilverwareForkKnife, color: "var(--red-pen)" },
        { title: "Accessibility Tool", url: "https://paulrossdev.github.io/index.html", desc: "Checks a page against WCAG and suggests fixes.", icon: mdiHumanHandsup, color: "var(--pen)" },
        { title: "Memento Mori", url: "https://paulross-memento-mori.netlify.app/", desc: "A small Vue app for daily reflection, inspired by the Stoics.", icon: mdiWeatherSunsetUp, color: "var(--highlighter)" },
      ],
    };
  },
};
</script>

<style scoped>
.study {
  padding: 72px 0;
}

.study:first-of-type {
  padding-top: 0;
}

.study + .study {
  border-top: 1px solid var(--rule);
}

.study-top {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: 64px;
  align-items: center;
  margin-bottom: 28px;
}

.flip .study-text {
  order: 2;
}

.kind {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--c);
  font-weight: 600;
  font-size: 0.95rem;
  padding: 4px 12px 4px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--c) 13%, transparent);
  margin-bottom: 12px;
}

.study-title {
  font-size: clamp(2rem, 4vw, 2.8rem);
  line-height: 1.08;
  letter-spacing: -0.006em;
  font-weight: 700;
  margin-bottom: 10px;
}

.summary {
  font-size: 1.125rem;
  line-height: 1.6;
  margin-bottom: 22px;
  max-width: 46ch;
}

.metric {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  margin: -6px 0 20px;
  padding: 8px 14px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--c) 10%, rgba(18, 26, 44, 0.6));
  border: 1px solid color-mix(in srgb, var(--c) 35%, var(--glass-line));
  color: var(--graphite);
  font-size: 0.95rem;
}

.metric strong {
  white-space: nowrap;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--c);
  letter-spacing: -0.01em;
}

.stack {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 24px;
}

.stack li {
  font-size: 0.85rem;
  font-weight: 500;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid var(--glass-line);
  background: rgba(255, 255, 255, 0.04);
  color: var(--graphite);
}

/* every project image sits in the same 4:3 frame, so rows stay balanced */
.frame {
  aspect-ratio: 4 / 3;
  display: grid;
  place-items: center;
  padding: 28px;
  border-radius: var(--card-radius);
  border: 1px solid var(--glass-line);
  background:
    radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, var(--c) 20%, transparent), transparent 60%),
    var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 28px 50px -28px color-mix(in srgb, var(--c) 50%, transparent);
}

.shot {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
  border: 1px solid var(--rule);
  box-shadow: 0 18px 36px -18px rgba(0, 0, 0, 0.8);
}

.actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 14px;
  max-width: 420px;
}

/* both actions share one width and one height, so they read as a set */
.actions .btn,
.actions .story-btn {
  width: 100%;
  min-height: 58px;
}

.actions .btn {
  justify-content: space-between;
  padding: 0 20px;
}

.actions .story-btn .sb-chevron {
  margin-left: auto;
}

/* "How I built it": a secondary call to action, quieter than the main buttons */
.story-btn {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 8px 14px 8px 10px;
  border-radius: var(--card-radius);
  border: 1px solid color-mix(in srgb, var(--c) 35%, var(--glass-line));
  background:
    linear-gradient(155deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.015)),
    color-mix(in srgb, var(--c) 7%, rgba(18, 26, 44, 0.6));
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 12px 28px -18px rgba(0, 0, 0, 0.9);
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.story-btn:hover {
  transform: translateY(-2px);
  background: color-mix(in srgb, var(--c) 11%, transparent);
}

.story-btn:active {
  transform: translateY(1px);
}

.story-btn:focus-visible {
  outline: 3px solid var(--highlighter);
  outline-offset: 3px;
}

.story-btn[aria-expanded="true"] {
  background: color-mix(in srgb, var(--c) 11%, transparent);
}

.sb-steps {
  display: inline-flex;
}

.sb-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  color: var(--d);
  background: color-mix(in srgb, var(--d) 18%, var(--paper));
  border: 2px solid var(--paper);
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sb-dot + .sb-dot {
  margin-left: -8px;
}

/* the three steps fan out a little on hover */
.story-btn:hover .sb-dot:nth-child(2) { transform: translateX(4px); }
.story-btn:hover .sb-dot:nth-child(3) { transform: translateX(8px); }
.story-btn:hover .sb-text { transform: translateX(8px); }

.sb-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sb-label {
  font-weight: 700;
  font-size: 1rem;
}

.sb-sub {
  font-size: 0.85rem;
  color: var(--graphite);
}

.sb-chevron {
  margin-left: 6px;
  color: var(--c);
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.story-btn[aria-expanded="true"] .sb-chevron {
  transform: rotate(180deg);
}

/* reveal */
.reveal {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.reveal.open {
  grid-template-rows: 1fr;
}

.reveal-inner {
  overflow: hidden;
}

.reveal.open .reveal-inner {
  padding-top: 8px;
}

/* the story: one panel, three steps on a connected track */
.story {
  position: relative;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px;
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  border-radius: var(--card-radius);
  padding: 28px 30px 30px;
  box-shadow: var(--card-shadow);
}

.story::before {
  content: "";
  position: absolute;
  top: 50px;
  left: 52px;
  right: calc(33.33% - 36px);
  height: 2px;
  background: linear-gradient(90deg, var(--red-pen), var(--pen), var(--green));
  opacity: 0.6;
}

.story-step {
  position: relative;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.reveal.open .story-step {
  opacity: 1;
  transform: none;
  transition-delay: calc(0.12s + var(--k) * 0.09s);
}

.story-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 10px;
}

.story-node {
  position: relative;
  z-index: 1;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: var(--d);
  background: color-mix(in srgb, var(--d) 18%, #131B2D);
  border: 2px solid var(--d);
}

.story-label {
  position: relative;
  z-index: 1;
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--d);
}

.story-body {
  color: var(--ink);
  line-height: 1.65;
}

/* Also built */
.also {
  margin-top: 40px;
  padding-top: 48px;
  border-top: 1px dashed var(--rule);
}

.also-title {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.also-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.also-list li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  border-radius: var(--card-radius);
  padding: 18px;
  box-shadow: var(--card-shadow);
}

.also-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: 12px;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 14%, transparent);
}

.also-list a {
  font-weight: 700;
  display: inline-block;
  padding: 2px 0;
}

.also-list p {
  color: var(--graphite);
  font-size: 0.95rem;
}

@media (prefers-reduced-motion: reduce) {
  .story-step,
  .reveal.open .story-step {
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 960px) {
  .study {
    padding: 40px 0;
  }

  /* on phones, frames hug their image instead of holding a fixed 4:3 box */
  .frame {
    aspect-ratio: auto;
    padding: 18px;
  }

  .also {
    margin-top: 16px;
    padding-top: 36px;
  }

  .study-top {
    grid-template-columns: 1fr;
    gap: 32px;
    margin-bottom: 28px;
  }

  .flip .study-text {
    order: 0;
  }

  /* on phones the visual comes first, so the story opens right under its button */
  .study-visual {
    order: -1;
  }

  .story {
    grid-template-columns: 1fr;
    gap: 22px;
    padding: 22px 20px 24px;
  }

  .story::before {
    top: 44px;
    bottom: 60px;
    left: 41px;
    right: auto;
    width: 2px;
    height: auto;
    background: linear-gradient(var(--red-pen), var(--pen), var(--green));
  }

  .story-body {
    padding-left: 56px;
  }

  .story-head {
    flex-direction: row;
    align-items: center;
    gap: 12px;
    margin-bottom: 4px;
  }

  .story-head {
    margin-bottom: 4px;
  }

  .story-btn {
    width: 100%;
  }

  .sb-chevron {
    margin-left: auto;
  }

  .also-list {
    grid-template-columns: 1fr;
  }
}
</style>
