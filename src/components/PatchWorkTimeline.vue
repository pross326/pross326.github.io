<template>
  <figure ref="root" class="tl" :class="{ on }">
    <ol class="steps">
      <li v-for="(s, i) in steps" :key="s.title" class="step" :style="{ '--c': s.color, '--i': i }">
        <span class="node"><v-icon :icon="s.icon" size="20" /></span>
        <div class="step-text">
          <p class="step-title">{{ s.title }}</p>
          <p class="step-body">{{ s.body }}</p>
        </div>
      </li>
    </ol>
    <figcaption class="cap">How a request moves through PatchWork</figcaption>
  </figure>
</template>

<script>
import { mdiTicketOutline, mdiCreationOutline, mdiFileCompare, mdiAccountCheckOutline, mdiRocketLaunchOutline } from "@mdi/js";

export default {
  name: "PatchWorkTimeline",
  data() {
    return {
      on: false,
      steps: [
        { title: "A request comes in", body: "A team asks for a website change, like a new date or link.", icon: mdiTicketOutline, color: "var(--red-pen)" },
        { title: "AI drafts the change", body: "PatchWork finds the right page and line, and writes the edit.", icon: mdiCreationOutline, color: "var(--highlighter)" },
        { title: "A developer reviews it", body: "The change is explained in plain language, next to the code.", icon: mdiFileCompare, color: "var(--lilac)" },
        { title: "Approved and merged", body: "Nothing ships until a person signs off.", icon: mdiAccountCheckOutline, color: "var(--pen)" },
        { title: "Live, with a full record", body: "Every step is logged, so anyone can see what changed and why.", icon: mdiRocketLaunchOutline, color: "var(--green)" },
      ],
    };
  },
  mounted() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      this.on = true;
      return;
    }
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        this.on = true;
        this.io.disconnect();
      }
    }, { threshold: 0.35 });
    this.io.observe(this.$refs.root);
  },
  beforeUnmount() {
    if (this.io) this.io.disconnect();
  },
};
</script>

<style scoped>
.tl {
  margin: 0;
  background: var(--sheet);
  border: 1px solid var(--rule);
  border-radius: var(--card-radius);
  padding: 28px 28px 20px;
  box-shadow: 8px 8px 0 color-mix(in srgb, var(--highlighter) 30%, var(--stack));
}

.steps {
  list-style: none;
  position: relative;
}

/* the track, and a colored line that fills down it once */
.steps::before,
.steps::after {
  content: "";
  position: absolute;
  left: 21px;
  top: 22px;
  bottom: 22px;
  width: 2px;
  border-radius: 2px;
}

.steps::before {
  background: var(--rule);
}

.steps::after {
  background: linear-gradient(var(--red-pen), var(--highlighter), var(--lilac), var(--pen), var(--green));
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 1.6s cubic-bezier(0.65, 0, 0.35, 1);
}

.on .steps::after {
  transform: scaleY(1);
}

.step {
  position: relative;
  display: flex;
  gap: 18px;
  align-items: flex-start;
  padding-bottom: 20px;
}

.step:last-child {
  padding-bottom: 0;
}

.node {
  position: relative;
  z-index: 1;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: var(--c);
  background: var(--sheet);
  border: 2px solid var(--rule);
  transition: border-color 0.3s ease, background-color 0.3s ease;
  transition-delay: calc(var(--i) * 0.3s);
}

.on .node {
  border-color: var(--c);
  background: color-mix(in srgb, var(--c) 14%, var(--sheet));
}

.step-text {
  padding-top: 2px;
}

.step-title {
  font-weight: 700;
  font-size: 1.05rem;
}

.step-body {
  color: var(--graphite);
  font-size: 0.95rem;
}

.cap {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px dashed var(--rule);
  color: var(--graphite);
  font-size: 0.88rem;
}

@media (max-width: 600px) {
  .tl {
    padding: 22px 18px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .steps::after {
    transform: scaleY(1);
  }
}
</style>
