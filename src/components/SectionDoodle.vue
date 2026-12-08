<template>
  <!-- Decorative pen doodle that sits in the empty space beside a section heading -->
  <svg ref="svg" class="section-doodle" :class="[variant, { drawn }]" viewBox="0 0 220 120" aria-hidden="true">
    <template v-if="variant === 'squiggle'">
      <path pathLength="1" d="M10 70 C 30 20, 50 20, 60 60 S 90 100, 110 60 S 150 20, 160 60 S 190 100, 210 50" />
    </template>
    <template v-else-if="variant === 'orbit'">
      <ellipse pathLength="1" cx="110" cy="62" rx="90" ry="34" transform="rotate(-12 110 62)" />
      <circle class="fill" cx="190" cy="44" r="6" />
    </template>
    <template v-else-if="variant === 'zigzag'">
      <path pathLength="1" d="M10 90 l25 -40 l25 40 l25 -40 l25 40 l25 -40 l25 40 l25 -40" />
      <path pathLength="1" d="M170 20 v20 M160 30 h20" />
    </template>
    <template v-else-if="variant === 'parabola'">
      <path pathLength="1" d="M20 20 Q 110 200 200 20" />
      <path class="axis" pathLength="1" d="M10 100 H 210" />
      <circle class="fill" cx="65" cy="70" r="5" />
      <circle class="fill" cx="155" cy="70" r="5" />
    </template>
  </svg>
</template>

<script>
export default {
  name: "SectionDoodle",
  props: {
    variant: { type: String, default: "squiggle" },
  },
  data() {
    return { drawn: false };
  },
  mounted() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      this.drawn = true;
      return;
    }
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        this.drawn = true;
        this.io.disconnect();
      }
    }, { threshold: 0.6 });
    this.io.observe(this.$refs.svg);
  },
  beforeUnmount() {
    if (this.io) this.io.disconnect();
  },
};
</script>

<style scoped>
.section-doodle {
  position: absolute;
  top: 6px;
  left: calc(100% + 72px);
  width: 220px;
  height: 120px;
  overflow: visible;
  pointer-events: none;
}

.section-doodle path,
.section-doodle ellipse {
  fill: none;
  stroke: var(--dc);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0.7;
  transition: stroke-dashoffset 1.4s cubic-bezier(0.65, 0, 0.35, 1);
}

.section-doodle .axis {
  stroke: var(--graphite);
  opacity: 0.35;
}

.section-doodle .fill {
  fill: var(--dc);
  opacity: 0;
  transition: opacity 0.4s ease 1.2s;
}

.drawn path,
.drawn ellipse {
  stroke-dashoffset: 0;
}

.drawn .fill {
  opacity: 0.85;
}

.squiggle { --dc: var(--pen); }
.orbit { --dc: var(--lilac); }
.zigzag { --dc: var(--highlighter); }
.parabola { --dc: var(--green); }

/* only where there's genuinely empty space beside the heading */
@media (max-width: 1080px) {
  .section-doodle {
    display: none;
  }
}
</style>
