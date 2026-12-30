<template>
  <!-- A print drawn to scale on a 10 inch bed, stacked layer by layer -->
  <svg class="bed" viewBox="0 48 400 327" role="img"
    :aria-label="`A ${inches} inch print shown to scale on a 10 inch print bed`">
    <polygon class="plate" :points="plate" />
    <path class="grid" :d="grid" />
    <g :key="inches">
      <polygon v-for="(l, i) in layers" :key="i" class="layer" :points="l.points" :fill="l.fill"
        :style="{ animationDelay: `${(i / layers.length) * time}s` }" />
    </g>
    <text x="300" y="352" class="label">10 in</text>
    <text x="100" y="352" class="label">10 in</text>
  </svg>
</template>

<script>
const SCALE = 20; // px per inch
const LAYER = 0.17; // inches; far thicker than real layers so they read as lines
const project = (x, y, z) =>
  [200 + (x - y) * 0.866 * SCALE, 268 + (x + y) * 0.5 * SCALE - z * SCALE].map((n) => n.toFixed(1)).join(",");

export default {
  name: "PrintBed",
  props: { inches: { type: Number, required: true } },
  data() {
    const lines = [];
    for (let i = -4; i <= 4; i++) {
      lines.push(`M${project(i, -5, 0)}L${project(i, 5, 0)}`, `M${project(-5, i, 0)}L${project(5, i, 0)}`);
    }
    return {
      plate: [[-5, -5], [5, -5], [5, 5], [-5, 5]].map(([x, y]) => project(x, y, 0)).join(" "),
      grid: lines.join(""),
    };
  },
  computed: {
    // bigger prints take longer, here too
    time() {
      return 0.8 + this.inches * 0.15;
    },
    layers() {
      const count = Math.round(this.inches / LAYER);
      return Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        // a twisted, six-lobed vase: narrow foot, full belly, slight neck
        const radius = (this.inches / 2) * (0.66 + 0.34 * Math.sin(Math.PI * (0.12 + t * 0.78)));
        const points = Array.from({ length: 60 }, (_, k) => {
          const a = (k / 60) * Math.PI * 2;
          const r = radius * (0.92 + 0.08 * Math.cos(6 * (a - t * 1.1)));
          return project(r * Math.cos(a), r * Math.sin(a), i * LAYER);
        }).join(" ");
        return { points, fill: `hsl(209 ${70 + t * 25}% ${34 + t * 32}%)` };
      });
    },
  },
};
</script>

<style scoped>
.bed { display: block; width: 100%; height: auto; }
.plate { fill: var(--deep); stroke: #3A4762; stroke-width: 2; }
.grid { stroke: rgba(77, 168, 255, 0.2); fill: none; }
.layer { stroke: rgba(7, 11, 20, 0.5); stroke-width: 0.8; animation: lay 0.12s ease-out backwards; }
.label { fill: var(--graphite); font-size: 14px; text-anchor: middle; }

@keyframes lay { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .layer { animation: none; }
}
</style>
