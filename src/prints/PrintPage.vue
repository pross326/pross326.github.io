<template>
  <v-app>
    <header class="bar">
      <div class="wrap bar-inner">
        <a href="#top" class="brand">Paul's 3D prints</a>
        <nav aria-label="Page">
          <a v-if="showGallery" href="#gallery" class="bar-link">Gallery</a>
          <a href="#printers" class="bar-link">Printers</a>
          <a href="#new" class="bar-link">Questions</a>
          <a href="#request" class="btn btn-quiet bar-btn">Request a print</a>
        </nav>
      </div>
    </header>

    <v-main>
      <section id="top" class="hero">
        <div class="wrap hero-grid">
          <div>
            <h1>Tell me what you need. I'll 3D print it.</h1>
            <p class="lede">
              You'll get a price before anything is printed. Pick it up near Rolesville, NC, or have it shipped.
            </p>
            <ul class="starts" aria-label="Start a request">
              <li v-for="s in starts" :key="s.value">
                <a href="#request" @click="$refs.form.pickStart(s.value)">
                  <v-icon :icon="s.icon" size="26" class="start-icon" />
                  <span><strong>{{ s.label }}</strong>{{ s.hint }}</span>
                  <v-icon :icon="mdiChevronRight" class="start-arrow" />
                </a>
              </li>
            </ul>
            <p class="newbie">New to 3D printing? <a href="#new">Read the basics</a>.</p>
          </div>

          <div class="estimator">
            <PrintBed :inches="size.inches" />
            <ChoiceGroup v-model="sizeId" name="hero-size" legend="How big do you need it?" :options="sizeOptions" />
            <p class="note">About {{ size.inches }} inches, like {{ size.like }}. A rough guess is fine.</p>
            <a href="#request" class="btn btn-quiet use-size" @click="useSize">Request this size</a>
          </div>
        </div>
      </section>

      <section class="section how">
        <div class="wrap">
          <h2 class="section-title">How it works</h2>
          <ol v-reveal class="steps">
            <li><strong>Send a request</strong>A link, a file or a description is enough.</li>
            <li><strong>Get your price</strong>I'll text or email you within a day or two. There's no charge to ask.</li>
            <li><strong>Say yes and I print it</strong>You pay, I print it, then we meet up or I ship it.</li>
          </ol>
        </div>
      </section>

      <section v-if="showGallery" id="gallery" class="section">
        <div class="wrap">
          <h2 class="section-title">Finished prints</h2>
          <p class="section-lede">Off my printers. Pick one for a closer look.</p>
          <PrintGallery @want="wantLike" />
          <div class="custom">
            <div>
              <h3>Don't see what you need?</h3>
              <p>Just about anything can be made with the right measurements. Tell me the size and what it has to fit.</p>
            </div>
            <a href="#request" class="btn btn-quiet" @click="$refs.form.pickStart('idea')">Describe your idea</a>
          </div>
        </div>
      </section>

      <section id="printers" class="section">
        <div class="wrap">
          <h2 class="section-title">What I print with</h2>
          <ul class="printers">
            <li>
              <WorkshopVideo />
              <h3>The workshop</h3>
              <p>Both printers share one bench, so I can run two jobs at once. The red and black wall behind them is 3D printed too.</p>
            </li>
            <li v-for="p in printers" :key="p.name">
              <PrinterPhoto :photo="p.photo" :name="p.name" :enclosed="p.enclosed" />
              <h3>{{ p.name }}</h3>
              <p>{{ p.desc }}</p>
            </li>
          </ul>
          <div class="split supplies">
            <div>
              <dl class="gear">
                <template v-for="g in filaments" :key="g.name">
                  <dt>{{ g.name }}</dt>
                  <dd>{{ g.desc }}</dd>
                </template>
              </dl>
              <p>Both printers fit pieces up to 10 inches each way.</p>
            </div>
            <div>
              <h3 class="stock-title">Colors I have</h3>
              <ul class="stock">
                <li v-for="c in colors" :key="c.name"><span :style="{ background: c.hex }"></span>{{ c.name }}</li>
              </ul>
              <p class="more">Want a different color? Ask for it in your request and I'll buy it for you.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="new" class="section">
        <div class="wrap faq">
          <h2 class="section-title">New to 3D printing?</h2>
          <details v-for="item in questions" :key="item.q">
            <summary>{{ item.q }}<v-icon :icon="mdiChevronDown" class="chevron" /></summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
      </section>

      <section id="request" class="section">
        <div class="wrap request">
          <h2 class="section-title">Request a print</h2>
          <RequestForm ref="form" />
        </div>
      </section>
    </v-main>

    <footer class="foot">
      <div class="wrap">Questions? Email <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>.</div>
    </footer>
  </v-app>
</template>

<script>
import { mdiChevronDown, mdiChevronRight } from "@mdi/js";
import PrintBed from "./PrintBed.vue";
import PrintGallery from "./PrintGallery.vue";
import { PHOTOS } from "./gallery.js";
import reveal from "./reveal.js";
import WorkshopVideo from "./WorkshopVideo.vue";
import PrinterPhoto from "./PrinterPhoto.vue";
import ChoiceGroup from "./ChoiceGroup.vue";
import RequestForm from "./RequestForm.vue";
import {
  COLORS, EMAIL, FILAMENTS, ITEMS, PRINTERS, QUESTIONS, SIZES, STARTS,
} from "./shop.js";

export default {
  name: "PrintPage",
  directives: { reveal },
  components: { PrintBed, PrintGallery, PrinterPhoto, WorkshopVideo, ChoiceGroup, RequestForm },
  data() {
    return {
      EMAIL,
      mdiChevronDown,
      mdiChevronRight,
      starts: STARTS,
      // empty galleries only show on your computer, never to visitors
      showGallery: PHOTOS.length > 0 || import.meta.env.DEV,
      questions: QUESTIONS,
      sizeId: "large",
      sizeOptions: SIZES.map((s) => ({ value: s.id, label: s.label })),
      printers: PRINTERS,
      filaments: FILAMENTS,
      colors: COLORS,
    };
  },
  computed: {
    size() {
      return SIZES.find((s) => s.id === this.sizeId);
    },
  },
  mounted() {
    // Marketplace listings can link straight to an item: /3d-printing/?item=bins
    const id = new URLSearchParams(window.location.search).get("item");
    const item = ITEMS.find((i) => i.id === id);
    if (item) this.pickItem(item);
    // The browser looks for #request before Vue has drawn it
    if (item || window.location.hash === "#request") document.getElementById("request").scrollIntoView({ behavior: "instant" });
  },
  methods: {
    pickItem(item) {
      this.$refs.form.pickItem(item);
    },
    wantLike(caption) {
      this.$refs.form.pickStart("idea", caption ? `Something like your "${caption}" photo. ` : "Something like a photo in your gallery. ");
      document.getElementById("request").scrollIntoView();
    },
    useSize() {
      this.$refs.form.pickSize(this.sizeId);
    },
  },
};
</script>

<style scoped>
.bar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  background: var(--paper);
  border-bottom: 1px solid var(--rule);
}

.bar-inner { height: var(--header-h); display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.brand { padding: 10px 0; color: var(--ink); font-weight: 700; font-size: 1.125rem; text-decoration: none; }
nav { display: flex; align-items: center; gap: 8px; }
.bar-link { display: flex; align-items: center; min-height: 44px; padding: 0 12px; color: var(--ink); text-decoration: none; }
.bar-link:hover { color: var(--pen-dark); }
.bar-btn { margin-left: 8px; min-height: 44px; padding: 0 16px; }

.hero { padding: calc(var(--header-h) + 64px) 0 80px; }
.hero-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 64px; align-items: center; }
h1 { font-size: clamp(2.5rem, 5.2vw, 4rem); line-height: 1.04; letter-spacing: -0.02em; font-weight: 700; margin-bottom: 24px; text-wrap: balance; }
.lede { font-size: 1.2rem; max-width: 46ch; margin-bottom: 28px; }
.starts { list-style: none; display: grid; gap: 10px; max-width: 480px; }
.starts a { display: grid; grid-template-columns: 26px 1fr 24px; gap: 16px; align-items: center; min-height: 68px; padding: 10px 14px 10px 18px; border: 1px solid #55627D; border-radius: 14px; background: var(--sheet); color: var(--graphite); line-height: 1.4; text-decoration: none; }
.starts a:hover { border-color: var(--pen); background: var(--pen-tint); }
.starts strong { display: block; color: var(--ink); font-size: 1.125rem; }
.start-icon, .start-arrow { color: var(--pen); }
.newbie { margin-top: 14px; color: var(--graphite); }
/* taller tap area for links that sit in a line of text */
.newbie a, .note a, .more a, .foot a { display: inline-block; padding: 11px 0; margin: -11px 0; }

.estimator .bed { max-width: 400px; margin: 0 auto 8px; }
.estimator .choice { margin-bottom: 16px; }
.note { margin: 10px 0 16px; color: var(--graphite); }
.use-size { width: 100%; }


.more { margin-top: 24px; }

.split { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
.steps { counter-reset: step; list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 16px; }
.steps li { counter-increment: step; color: var(--graphite); }
.steps li::before { content: counter(step); display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; margin-bottom: 14px; border-radius: 50%; background: var(--pen-tint); color: var(--pen-dark); font-weight: 700; }
.steps strong { display: block; margin-bottom: 2px; color: var(--ink); font-size: 1.125rem; }
.printers { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; margin-top: 16px; }
.printers .pic { aspect-ratio: 3 / 4; object-fit: cover; border-radius: 14px; }
.printers h3 { margin: 20px 0 6px; font-size: 1.375rem; }
.printers p { max-width: 56ch; color: var(--graphite); }
.supplies { margin-top: 56px; padding-top: 32px; border-top: 1px solid var(--rule); color: var(--graphite); }
.gear dt { color: var(--ink); font-weight: 600; }
.gear dd { color: var(--graphite); margin-bottom: 16px; }

.stock-title { color: var(--ink); font-size: 1rem; font-weight: 600; margin-bottom: 8px; }
.stock { list-style: none; display: flex; flex-wrap: wrap; gap: 8px 18px; }
.stock li { display: flex; align-items: center; gap: 8px; }
.stock span { width: 18px; height: 18px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.5); }
.stock ~ .more { margin-top: 14px; }

/* ---------- Motion ---------- */
.start-arrow { transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1); }
.starts a { transition: background-color 0.2s, border-color 0.2s; }
.starts a:hover .start-arrow { transform: translateX(5px); }
.starts a:active { transform: scale(0.985); }

/* the line runs from step to step, and each number lands as it gets there */
.steps li { position: relative; }
.steps li:not(:last-child)::after { content: ""; position: absolute; top: 17px; left: 48px; right: -28px; height: 2px; background: var(--rule); transform-origin: left top; }
.steps.waiting li { opacity: 0; }
.steps.revealed li { animation: land 0.45s cubic-bezier(0.3, 1.5, 0.5, 1) backwards; }
.steps.revealed li::after { animation: run 0.45s ease-in-out backwards; }
.steps.revealed li:nth-child(1)::after { animation-delay: 0.35s; }
.steps.revealed li:nth-child(2) { animation-delay: 0.7s; }
.steps.revealed li:nth-child(2)::after { animation-delay: 1.05s; }
.steps.revealed li:nth-child(3) { animation-delay: 1.4s; }
@keyframes land { from { opacity: 0; transform: scale(0.94); } }
@keyframes run-down { from { transform: scale(1, 0); } }
@keyframes run { from { transform: scale(0, 1); } }


.custom { display: flex; align-items: center; justify-content: space-between; gap: 20px 40px; margin-top: 32px; }
.custom h3 { font-size: 1.375rem; margin-bottom: 4px; }
.custom p { max-width: 60ch; color: var(--graphite); }
.custom .btn { flex: none; }

.faq { max-width: 728px; }
.faq details { border-bottom: 1px solid var(--rule); }
.faq details:first-of-type { border-top: 1px solid var(--rule); margin-top: 12px; }
.faq summary { box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 60px; padding: 14px 0; font-size: 1.125rem; font-weight: 600; cursor: pointer; list-style: none; }
/* answers slide open where the browser supports it, and just open where it doesn't */
.faq { interpolate-size: allow-keywords; }
.faq details::details-content { height: 0; overflow: clip; transition: height 0.3s ease, content-visibility 0.3s allow-discrete; }
.faq details[open]::details-content { height: auto; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary:hover { color: var(--pen-dark); }
.faq .chevron { color: var(--pen); transition: transform 0.2s ease; }
.faq details[open] .chevron { transform: rotate(180deg); }
.faq details p { padding: 0 40px 20px 0; color: var(--graphite); }

.request { max-width: 728px; }
.request .section-title { margin-bottom: 24px; }
.foot { border-top: 1px solid var(--rule); padding: 32px 0; color: var(--graphite); }

@media (max-width: 860px) {
  .hero { padding: calc(var(--header-h) + 40px) 0 48px; }
  .hero-grid, .split { grid-template-columns: 1fr; gap: 48px; }
  .hero-grid { gap: 20px; }
  .printers { grid-template-columns: 1fr 1fr; }
  .printers li:first-child { grid-column: 1 / -1; }
  .printers li:first-child :deep(video) { aspect-ratio: 4 / 3; }
  .supplies { margin-top: 40px; gap: 28px; }
  .starts { max-width: none; }
}

/* phones held sideways: don't spend a fifth of the screen on the bar */
@media (max-height: 480px) {
  .bar { position: absolute; }
}


@media (max-width: 600px) {
  .wrap { padding: 0 18px; }
  .lede { font-size: 1.125rem; margin-bottom: 24px; }
  .bar-link { display: none; }
  .custom { flex-direction: column; align-items: stretch; }
  .printers { grid-template-columns: 1fr; gap: 36px; }
  .printers li:first-child :deep(video) { aspect-ratio: 3 / 4; }
  .steps { grid-template-columns: 1fr; gap: 20px; }
  .steps li { position: relative; padding-left: 52px; }
  .steps li::before { position: absolute; left: 0; top: 0; }
  .steps li:not(:last-child)::after { top: 42px; bottom: -14px; left: 17px; right: auto; width: 2px; height: auto; }
  .steps.revealed li::after { animation-name: run-down; }
  .faq details p { padding-right: 0; }
  .estimator .bed { max-width: 300px; }
}
</style>
