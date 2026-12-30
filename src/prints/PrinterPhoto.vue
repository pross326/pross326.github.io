<template>
  <!-- Falls back to a simple drawing if the picture is missing -->
  <img v-if="!missing" class="pic" :src="photo" :alt="name" width="800" height="800" loading="lazy" @error="missing = true" />
  <svg v-else class="pic" viewBox="0 0 200 200" aria-hidden="true">
    <g v-if="enclosed">
      <rect x="48" y="44" width="104" height="122" rx="6" />
      <rect x="60" y="66" width="80" height="86" rx="3" />
      <path d="M48 56H152M66 80H134M100 80V92M70 134H130" />
      <path class="part" d="M94 92h12l-6 8zM84 134v-22h32v22z" />
    </g>
    <g v-else>
      <path d="M40 160H160V148H40zM54 148V48H146V148M54 88H146M62 134H138" />
      <path class="part" d="M92 80h16v14l-8 8l-8-8zM84 134v-22h32v22z" />
    </g>
  </svg>
</template>

<script>
export default {
  name: "PrinterPhoto",
  props: { photo: String, name: String, enclosed: Boolean },
  data() {
    return { missing: !this.photo };
  },
};
</script>

<style scoped>
.pic { display: block; width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; border-radius: var(--radius); background: var(--deep); }
path, rect { fill: none; stroke: var(--graphite); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.part { fill: var(--pen); stroke: none; }
</style>
