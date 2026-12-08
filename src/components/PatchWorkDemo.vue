<template>
  <figure ref="root" class="demo">
    <div class="pw" aria-hidden="true">
      <div class="pw-bar">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="pw-name">PatchWork</span>
        <span class="pw-req">New request</span>
      </div>

      <div class="pw-block">
        <p class="pw-label"><v-icon :icon="mdiTicketOutline" size="15" /> Request</p>
        <p class="pw-ticket">{{ typedTicket }}<span v-if="step === 1" class="caret"></span></p>
      </div>

      <div class="pw-block" :class="{ show: step >= 2 }">
        <p class="pw-label"><v-icon :icon="mdiCodeTags" size="15" /> Proposed change</p>
        <pre class="pw-diff"><code><span class="del" :class="{ show: step >= 3 }">- &lt;p class="rev"&gt;Revised 09/2026&lt;/p&gt;</span><span class="add" :class="{ show: step >= 3 }">+ &lt;p class="rev"&gt;Revised 12/2026&lt;/p&gt;</span></code></pre>
      </div>

      <ol class="pw-steps">
        <li v-for="(s, i) in statusSteps" :key="s.text" :class="{ show: step >= i + 4, final: i === statusSteps.length - 1 }">
          <span class="pw-check"><v-icon :icon="s.icon" size="14" /></span>
          {{ s.text }}
        </li>
      </ol>
    </div>

    <figcaption class="demo-caption">
      <span>Recreated for the portfolio.</span>
      <button v-if="!reducedMotion" class="replay" :class="{ ready: step >= 7 }" type="button" :disabled="step < 7" @click="play">
        <v-icon :icon="mdiReplay" size="16" /> Replay
      </button>
    </figcaption>
    <p class="visually-hidden">
      Animation: a request to update a revision date arrives, PatchWork proposes a one-line code
      change, a pull request is opened and approved, and the change is published.
    </p>
  </figure>
</template>

<script>
import { mdiTicketOutline, mdiCodeTags, mdiReplay, mdiMagnify, mdiSourcePull, mdiAccountCheckOutline, mdiRocketLaunchOutline } from "@mdi/js";

const TICKET = "Please update the revision date on the product page to 12/2026.";

export default {
  name: "PatchWorkDemo",
  data() {
    return {
      mdiTicketOutline,
      mdiCodeTags,
      mdiReplay,
      step: 0,
      typed: 0,
      timers: [],
      typer: null,
      reducedMotion: false,
      statusSteps: [
        { text: "Found the page and the line to change", icon: mdiMagnify },
        { text: "Opened a pull request", icon: mdiSourcePull },
        { text: "Approved by a developer", icon: mdiAccountCheckOutline },
        { text: "Published to the live site", icon: mdiRocketLaunchOutline },
      ],
    };
  },
  computed: {
    typedTicket() {
      return TICKET.slice(0, this.typed);
    },
  },
  mounted() {
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (this.reducedMotion || !("IntersectionObserver" in window)) {
      this.typed = TICKET.length;
      this.step = 7;
      return;
    }
    // Play once, when the window scrolls into view
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.play();
        this.observer.disconnect();
      }
    }, { threshold: 0.4 });
    this.observer.observe(this.$refs.root);
  },
  beforeUnmount() {
    this.clear();
    if (this.observer) this.observer.disconnect();
  },
  methods: {
    clear() {
      this.timers.forEach(clearTimeout);
      clearInterval(this.typer);
      this.timers = [];
    },
    at(ms, fn) {
      this.timers.push(setTimeout(fn, ms));
    },
    play() {
      this.clear();
      this.step = 0;
      this.typed = 0;
      this.at(300, () => {
        this.step = 1;
        this.typer = setInterval(() => {
          this.typed += 1;
          if (this.typed >= TICKET.length) clearInterval(this.typer);
        }, 22);
      });
      const t = 300 + TICKET.length * 22;
      this.at(t + 400, () => (this.step = 2));
      this.at(t + 900, () => (this.step = 3));
      this.at(t + 1700, () => (this.step = 4));
      this.at(t + 2300, () => (this.step = 5));
      this.at(t + 2900, () => (this.step = 6));
      this.at(t + 3600, () => (this.step = 7));
    },
  },
};
</script>

<style scoped>
.demo {
  margin: 0;
}

.pw {
  background:
    linear-gradient(155deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.01) 50%),
    rgba(8, 13, 24, 0.78);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  color: #E6EAF2;
  border: 1px solid var(--glass-line);
  border-radius: var(--card-radius);
  padding-bottom: 20px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 30px 60px -30px rgba(0, 0, 0, 0.9),
    0 30px 60px -40px rgba(255, 211, 110, 0.35);
  font-size: 0.9rem;
  min-height: 372px;
}

.pw-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 16px;
}

.dots {
  display: inline-flex;
  gap: 6px;
}

.dots i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--red-pen);
}

.dots i:nth-child(2) {
  background: var(--highlighter);
}

.dots i:nth-child(3) {
  background: var(--green);
}

.pw-name {
  font-weight: 700;
}

.pw-req {
  margin-left: auto;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--on-pen);
  background: var(--highlighter);
  padding: 2px 8px;
  border-radius: 999px;
}

.pw-block {
  padding: 0 18px;
  margin-bottom: 16px;
}

.pw-block + .pw-block {
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.pw-block.show {
  opacity: 1;
  transform: none;
}

.pw-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: #A9B4C8;
  margin-bottom: 4px;
}

.pw-ticket {
  font-size: 1rem;
  line-height: 1.5;
  min-height: 3em;
}

.caret {
  display: inline-block;
  width: 2px;
  height: 1.05em;
  background: var(--highlighter);
  vertical-align: text-bottom;
  margin-left: 1px;
  animation: blink 0.9s steps(1) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.pw-diff {
  font-family: var(--mono);
  font-size: 0.82rem;
  line-height: 1.7;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 8px 0;
  overflow-x: auto;
  white-space: pre;
}

.pw-diff span {
  display: block;
  padding: 0 12px;
  opacity: 0;
  transition: opacity 0.35s ease, background 0.35s ease;
}

.pw-diff .del.show {
  opacity: 1;
  background: rgba(240, 82, 82, 0.16);
  color: #FFB4AB;
  text-decoration: line-through;
  text-decoration-color: rgba(255, 180, 171, 0.6);
}

.pw-diff .add.show {
  opacity: 1;
  background: rgba(46, 160, 98, 0.18);
  color: #A6E9C1;
  transition-delay: 0.25s;
}

.pw-steps {
  list-style: none;
  padding: 0 18px;
  display: grid;
  gap: 8px;
}

.pw-steps li {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #C7D0E0;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.pw-steps li.show {
  opacity: 1;
  transform: none;
}

.pw-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(110, 211, 158, 0.14);
  color: var(--green);
  flex: none;
}

.pw-steps li.final.show {
  color: #fff;
  font-weight: 600;
}

.pw-steps li.final .pw-check {
  background: var(--green);
  color: var(--on-pen);
}

.demo-caption {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
  font-size: 0.88rem;
  color: var(--graphite);
}

.replay {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font: inherit;
  font-weight: 600;
  color: var(--pen);
  background: none;
  border: 0;
  cursor: pointer;
  padding: 8px 2px;
  flex: none;
}

.replay:not(.ready) {
  visibility: hidden;
}

.replay:hover {
  text-decoration: underline;
}

@media (max-width: 600px) {
  .pw {
    min-height: 0;
    font-size: 0.85rem;
  }

  .pw-diff {
    font-size: 0.72rem;
  }
}
</style>
