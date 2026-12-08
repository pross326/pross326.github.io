<template>
  <section id="home" class="hero" :class="{ ready }">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="hello">
          Hi, I'm
        </p>
        <h1 class="name">Paul Ross.</h1>
        <p class="lede">
          I figure out what users need, then design and build it. Lately I'm building AI tools to
          show my team what AI-first development looks like.
        </p>

        <ul class="chips" aria-label="What I do">
          <li style="--c: var(--red-pen)">
            <span class="chip-icon"><v-icon :icon="mdiPaletteOutline" size="18" /></span>UI/UX design
          </li>
          <li style="--c: var(--pen)">
            <span class="chip-icon"><v-icon :icon="mdiVuejs" size="18" /></span>Vue and Vuetify
          </li>
          <li style="--c: var(--highlighter)">
            <span class="chip-icon"><v-icon :icon="mdiCreationOutline" size="18" /></span>AI workflows
          </li>
        </ul>

        <div class="actions">
          <a class="btn btn-primary" href="#work">
            See my work
            <svg class="btn-icon nudge-down" viewBox="0 0 24 24" aria-hidden="true"><path :d="mdiArrowDown" fill="currentColor" /></svg>
          </a>
          <a class="btn btn-quiet" :href="resumeUrl" target="_blank" rel="noopener">
            <svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="mdiFileDocumentOutline" fill="currentColor" /></svg>
            Resume (PDF)
          </a>
        </div>

        <p class="status"><span class="dot" aria-hidden="true"></span>Available for opportunities</p>
      </div>

      <div class="photo-col">
        <div class="polaroid">
          <span class="tape" aria-hidden="true"></span>
          <img :src="photo" alt="Paul Ross smiling, in a light suit in front of greenery" width="560" height="602" />
          <p class="polaroid-caption">Rolesville, NC</p>
        </div>

      </div>
    </div>
  </section>
</template>

<script>
import {
  mdiFileDocumentOutline, mdiArrowDown, mdiVuejs, mdiPaletteOutline, mdiCreationOutline,
} from "@mdi/js";
import photo from "../assets/about-photo.webp";
import resumeUrl from "../assets/PaulRossResume2026.pdf?url";

export default {
  name: "HomeView",
  data() {
    return {
      mdiFileDocumentOutline,
      mdiArrowDown,
      mdiVuejs,
      mdiPaletteOutline,
      mdiCreationOutline,
      photo,
      resumeUrl,
      ready: false,

    };
  },
  mounted() {
    // next frame, so the load sequence transitions from its start state
    requestAnimationFrame(() => requestAnimationFrame(() => (this.ready = true)));
  },
};
</script>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  padding: calc(var(--header-h) + 72px) 0 96px;
  overflow: hidden;
}

.hero-grid {
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.9fr);
  gap: 64px;
  align-items: center;
}

.hello {
  font-size: clamp(1.25rem, 2.2vw, 1.6rem);
  color: var(--graphite);
  font-weight: 500;
}


.name {
  font-size: clamp(3.4rem, 9vw, 7.25rem);
  line-height: 0.95;
  letter-spacing: -0.012em;
  font-weight: 700;
  margin: 4px 0 24px;
}

.lede {
  font-size: clamp(1.15rem, 1.8vw, 1.375rem);
  line-height: 1.55;
  max-width: 36ch;
  margin-bottom: 24px;
}

.chips {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 38px;
}

.chips li {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 16px 6px 6px;
  border-radius: 14px;
  background: var(--glass);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  border: 1px solid var(--glass-line);
  color: var(--ink);
  font-weight: 600;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 8px 20px -12px rgba(0, 0, 0, 0.8);
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.25s ease;
}

.chips li:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--c) 60%, transparent);
}

.chip-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-bottom: 32px;
}

.actions .btn {
  min-height: 56px;
  padding: 0 30px;
  font-size: 1.0625rem;
  gap: 12px;
}

.status {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--green);
  font-weight: 600;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 0 4px rgba(110, 211, 158, 0.18);
}

/* ---------- taped photo ---------- */
.photo-col {
  position: relative;
  justify-self: center;
  width: min(100%, 360px);
}


.polaroid {
  position: relative;
  background: #F2F4F8;
  padding: 14px 14px 0;
  border-radius: 4px;
  transform: rotate(2.5deg) translateY(16px);
  opacity: 0;
  box-shadow: 0 30px 60px -24px rgba(0, 0, 0, 0.8);
  transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.15s, opacity 0.6s ease 0.15s;
}

.ready .polaroid {
  opacity: 1;
  transform: rotate(2.5deg);
}

.polaroid img {
  width: 100%;
  height: auto;
  border-radius: 2px;
}

.polaroid-caption {
  color: #243049;
  font-style: italic;
  font-weight: 500;
  text-align: center;
  padding: 12px 0 14px;
}

.tape {
  position: absolute;
  top: -14px;
  left: 50%;
  width: 110px;
  height: 30px;
  margin-left: -55px;
  background: rgba(255, 211, 110, 0.78);
  transform: rotate(-3deg);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  z-index: 1;
}


@media (max-width: 960px) {
  .hero {
    min-height: 0;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  .photo-col {
    width: min(74%, 320px);
    justify-self: start;
    margin-left: 4%;
  }

}

@media (max-width: 600px) {
  .actions .btn {
    flex: 1 1 100%;
  }

  .chips {
    gap: 8px;
    margin-bottom: 28px;
  }

  /* compact chips so they sit side by side instead of one per line */
  .chips li {
    font-size: 0.88rem;
    gap: 7px;
    padding: 4px 11px 4px 4px;
    border-radius: 12px;
  }

  .chip-icon {
    width: 26px;
    height: 26px;
    border-radius: 8px;
  }

  .hero {
    padding: calc(var(--header-h) + 28px) 0 48px;
  }

  .name {
    margin-bottom: 18px;
  }

  .lede {
    margin-bottom: 20px;
  }

  .actions {
    margin-bottom: 22px;
  }

  .photo-col {
    width: 68%;
    justify-self: center;
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {

  .polaroid,
  .ready .polaroid {
    opacity: 1;
    transform: rotate(2.5deg);
  }

}
</style>
