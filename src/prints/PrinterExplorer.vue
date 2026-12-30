<template>
  <div class="explorer">
    <div class="pickers" role="group" aria-label="Choose a printer">
      <button v-for="(p, i) in printers" :key="p.name" type="button" :class="{ on: i === which }" :aria-pressed="i === which" @click="choose(i)">
        <PrinterPhoto :photo="p.photo" :name="p.name" :enclosed="p.enclosed" />
        <span><strong>{{ p.name }}</strong>{{ p.desc }}</span>
      </button>
    </div>

    <div class="bench">
      <div class="stage" tabindex="0" role="img"
        :aria-label="`Simplified drawing of the ${printers[which].name}, pulled apart. Use the left and right arrow keys to turn it. Every part is described in the list that follows.`"
        @pointerdown="grab" @pointermove="drag" @pointerup="drop" @pointercancel="held = null"
        @keydown.left.prevent="turnBy(-0.25)" @keydown.right.prevent="turnBy(0.25)">
        <svg viewBox="-280 -300 560 600" aria-hidden="true">
          <ellipse cx="0" :cy="shadowY" :rx="190" ry="62" class="shadow" />
          <polygon v-for="f in scene.faces" :key="f.key" :points="f.points" :fill="f.fill" :fill-opacity="f.alpha" :data-part="f.part"
            :class="{ dim: selected && f.part !== selected }" />
          <g v-for="d in scene.dots" :key="d.id" class="dot" :class="{ on: d.id === selected }" :data-part="d.id"
            :transform="`translate(${d.x} ${d.y})`" :opacity="dotFade">
            <path d="M0 0L17 -21" class="lead" /><g transform="translate(24 -30)"><circle r="26" class="reach" /><circle class="face" /><text dy=".35em">{{ d.n }}</text></g>
          </g>
        </svg>
      </div>

      <label class="slider">
        <span>Together</span>
        <input v-model.number="target" type="range" min="0" max="1" step="0.01" aria-label="Pull the printer apart" @input="open = target; touched = true" />
        <span>Apart</span>
      </label>
      <p class="tip">Drag to turn it, or pick a number. Simplified drawing.</p>
    </div>

    <div class="info">
      <div class="card" aria-live="polite">
        <div :key="which + part.id" class="card-in">
          <p class="stat">{{ part.stat }}</p>
          <h3>{{ part.name }}</h3>
          <p>{{ part.text }}</p>
        </div>
      </div>
      <ol class="parts">
        <li v-for="(p, i) in parts" :key="p.id">
          <button type="button" :class="{ on: p.id === part.id }" :aria-pressed="p.id === part.id" @click="select(p.id)"><i>{{ i + 1 }}</i>{{ p.name }}</button>
        </li>
      </ol>
      <p v-if="printers[which].review" class="review">
        {{ printers[which].review.by }} called it “{{ printers[which].review.quote }}.”
        <a :href="printers[which].review.url" target="_blank" rel="noopener">Read the review<span class="visually-hidden"> (opens in a new tab)</span></a>
      </p>
    </div>
  </div>
</template>

<script>
import PrinterPhoto from "./PrinterPhoto.vue";
import { MODELS } from "./printerModels.js";
import { PRINTERS } from "./shop.js";

const PITCH = 0.42; // how far above the printer you're looking from
const [SIN, COS] = [Math.sin(PITCH), Math.cos(PITCH)];
const LIGHT = [-0.35, 0.8, 0.48];
const HIGHLIGHT = [96, 178, 255];
const FRONT = 0.6; // which way it starts out facing
const ease = (now, goal, speed, dt) => now + (goal - now) * (1 - Math.exp(-speed * dt));

export default {
  name: "PrinterExplorer",
  components: { PrinterPhoto },
  data() {
    return {
      printers: PRINTERS,
      which: 0,
      selected: null, // null until someone picks a part, so nothing is dimmed at first
      target: 0, // where the slider is
      open: 0, // how far apart the drawing is right now
      yaw: FRONT,
      clock: 0,
      touched: false,
      held: null,
    };
  },
  computed: {
    parts() {
      return MODELS[this.printers[this.which].enclosed ? "enclosed" : "open"];
    },
    part() {
      return this.parts.find((p) => p.id === this.selected) || this.parts[0];
    },
    dotFade() {
      return Math.min(1, Math.max(0, this.open * 2.5 - 0.6));
    },
    zoom() {
      return this.printers[this.which].enclosed ? 18 - 6 * this.open : 19 - 4.5 * this.open;
    },
    center() {
      return this.printers[this.which].enclosed ? 10.8 + 3 * this.open : 8 + 0.4 * this.open;
    },
    shadowY() {
      return (this.center + 1 + 5.5 * this.open) * COS * this.zoom + 6;
    },
    scene() {
      const [sy, cy] = [Math.sin(this.yaw), Math.cos(this.yaw)];
      const turn = ([x, y, z]) => [x * cy + z * sy, y, z * cy - x * sy];
      const place = (p) => {
        const [x, y, z] = turn(p);
        const h = y - this.center;
        return [x * this.zoom, (z * SIN - h * COS) * this.zoom, z * COS + h * SIN]; // screen x, screen y, nearness
      };
      const travel = { head: [Math.sin(this.clock * 1.7) * 3.4, 0, 0], bed: [0, 0, Math.sin(this.clock * 1.1) * 1.1] };
      const faces = [];
      const dots = [];
      this.parts.forEach((part, n) => {
        const lit = part.id === this.selected;
        part.groups.forEach((g, gi) => {
          const m = travel[g.moves] || [0, 0, 0];
          // near walls are always in front of the insides, far walls always behind
          const layer = g.layer || (g.wall ? Math.sign(turn(g.wall)[2]) * 30 : 0);
          const off = g.out.map((o, i) => o * this.open + m[i]);
          g.faces.forEach((f, fi) => {
            const normal = turn(f.normal);
            if (normal[1] * SIN + normal[2] * COS <= 0.001) return; // facing away
            const pts = f.points.map((p) => place([p[0] + off[0], p[1] + off[1], p[2] + off[2]]));
            const light = 0.5 + 0.55 * Math.max(0, normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2]);
            const base = lit ? f.color.map((c, i) => c * 0.35 + HIGHLIGHT[i] * 0.65) : f.color;
            faces.push({
              key: `${part.id}-${gi}-${fi}`,
              part: part.id,
              points: pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "),
              near: layer + pts.reduce((sum, p) => sum + p[2], 0) / pts.length,
              fill: `rgb(${base.map((c) => Math.min(255, Math.round(c * light))).join(" ")})`,
              // the walls turn to glass as they slide away, so you can see inside
              alpha: g.see ? 1 - (lit ? 0.45 : 0.7) * this.open : f.alpha ?? 1,
            });
          });
        });
        const { out, moves } = part.groups[part.groups.length - 1];
        const m = travel[moves] || [0, 0, 0];
        const [x, y] = place(part.dot.map((d, i) => d + out[i] * this.open + m[i]));
        dots.push({ id: part.id, n: n + 1, x: x.toFixed(1), y: y.toFixed(1) });
      });
      return { faces: faces.sort((a, b) => a.near - b.near), dots };
    },
  },
  mounted() {
    this.still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (this.still || !("IntersectionObserver" in window)) {
      this.target = this.open = 1;
      return;
    }
    // Pull apart the first time it's seen, and only animate while it's on screen
    this.watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(this.frame);
      if (!entry.isIntersecting) return;
      if (!this.shown) setTimeout(() => { if (!this.touched) this.target = 1; }, 600);
      this.shown = true;
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }, { threshold: 0.35 });
    this.watcher.observe(this.$el.querySelector(".stage"));
  },
  beforeUnmount() {
    this.watcher?.disconnect();
    cancelAnimationFrame(this.frame);
  },
  methods: {
    tick(now) {
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.clock += dt;
      if (Math.abs(this.target - this.open) > 0.001) this.open = ease(this.open, this.target, 3.2, dt);
      if (!this.touched) this.yaw = FRONT + Math.sin(this.clock * 0.5) * 0.3; // a slow look from side to side
      this.frame = requestAnimationFrame(this.tick);
    },
    choose(i) {
      if (i === this.which) return;
      this.which = i;
      this.selected = null;
      this.yaw = FRONT;
      this.target = 1;
      this.open = this.still ? 1 : 0;
    },
    select(id) {
      this.selected = id;
      this.touched = true;
      // parts are easier to see pulled apart
      if (this.target < 0.6) {
        this.target = 1;
        if (this.still) this.open = 1;
      }
    },
    turnBy(amount) {
      this.yaw += amount;
      this.touched = true;
    },
    grab(e) {
      this.held = { x: e.clientX, yaw: this.yaw, part: e.target.closest("[data-part]")?.dataset.part, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    drag(e) {
      if (!this.held) return;
      const by = e.clientX - this.held.x;
      if (Math.abs(by) > 6) this.held.moved = this.touched = true;
      if (this.held.moved) this.yaw = this.held.yaw + by * 0.01;
    },
    drop() {
      if (this.held && !this.held.moved && this.held.part) this.select(this.held.part);
      this.held = null;
    },
  },
};
</script>

<style scoped>
.explorer { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 24px 48px; align-items: center; }

.pickers { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.pickers button { display: grid; grid-template-columns: 84px 1fr; gap: 16px; align-items: center; padding: 10px; border: 1px solid #55627D; border-radius: 14px; text-align: left; color: var(--graphite); line-height: 1.4; cursor: pointer; transition: background-color 0.2s, border-color 0.2s; }
.pickers button:hover { border-color: var(--pen); }
.pickers .on { background: var(--pen-tint); border-color: var(--pen); }
.pickers strong { display: block; color: var(--ink); font-size: 1.125rem; }

/* sideways drags turn the model; up and down still scrolls the page */
.stage { position: relative; touch-action: pan-y; cursor: grab; user-select: none; -webkit-user-select: none; border-radius: 14px; }
.stage:active { cursor: grabbing; }
.stage svg { display: block; width: 100%; max-height: 640px; }
.stage polygon { stroke: rgba(7, 11, 20, 0.45); stroke-width: 0.8; stroke-linejoin: round; transition: opacity 0.25s; }
.stage polygon.dim { opacity: 0.38; }
.shadow { fill: rgba(0, 0, 0, 0.28); }
.dot { cursor: pointer; }
.reach { fill: transparent; }
.lead { stroke: var(--pen); stroke-width: 2; }
.face { r: 15px; fill: var(--paper); stroke: var(--pen); stroke-width: 2; transition: fill 0.2s; }
.dot text { fill: var(--ink); font-size: 15px; font-weight: 700; text-anchor: middle; pointer-events: none; }
.dot:hover .face, .dot.on .face { fill: var(--pen); }
.dot:hover text, .dot.on text { fill: var(--on-pen); }
.tip { text-align: center; color: var(--graphite); font-size: 0.95rem; }

.slider { display: flex; align-items: center; gap: 16px; max-width: 420px; min-height: 48px; margin: 8px auto 0; color: var(--graphite); }
.slider input { flex: 1; min-width: 0; height: 44px; accent-color: var(--pen); cursor: pointer; }

.card { min-height: 232px; }
.card-in { animation: swap 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
@keyframes swap { from { opacity: 0; transform: translateX(18px); } }
.stat { font-size: clamp(1.75rem, 3.4vw, 2.5rem); font-weight: 700; line-height: 1.15; letter-spacing: -0.01em; color: var(--pen-dark); }
.card h3 { margin: 6px 0 8px; font-size: 1.25rem; }
.card h3 + p { color: var(--graphite); }

.parts { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.parts button { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; padding: 0 12px; border: 1px solid #55627D; border-radius: var(--radius); text-align: left; cursor: pointer; transition: background-color 0.2s, border-color 0.2s; }
.parts button:hover { border-color: var(--pen); }
.parts .on { background: var(--pen-tint); border-color: var(--pen); font-weight: 600; }
.parts i { flex: none; width: 24px; height: 24px; border-radius: 50%; background: var(--pen-tint); color: var(--pen-dark); font-style: normal; font-size: 0.9rem; font-weight: 700; line-height: 24px; text-align: center; }
.parts .on i { background: var(--pen); color: var(--on-pen); }
.review { margin-top: 20px; color: var(--graphite); }
.review a { display: inline-block; padding: 11px 0; margin: -11px 0; }

@media (max-width: 860px) {
  .explorer { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .stage svg { max-height: 460px; }
  .card { min-height: 220px; }
}

@media (max-width: 600px) {
  .pickers { gap: 8px; }
  .pickers button { grid-template-columns: 1fr; gap: 8px; align-content: start; font-size: 0.95rem; }
  .pickers .pic { max-width: 96px; }
  .parts button { padding: 0 8px; gap: 8px; }
  .face { r: 20px; }
  .dot text { font-size: 21px; }
}
</style>
