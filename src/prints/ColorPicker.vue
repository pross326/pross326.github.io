<template>
  <fieldset class="colors">
    <legend>Color</legend>
    <div class="options">
      <label :class="{ on: !modelValue.length }">
        <input type="checkbox" :checked="!modelValue.length" @change="$event.target.checked = true; $emit('update:modelValue', [])" />
        Any color
      </label>
      <label v-for="c in stock" :key="c.name" :class="{ on: modelValue.includes(c.name), off: isFull(c.name) }">
        <input type="checkbox" :value="c.name" :checked="modelValue.includes(c.name)" :disabled="isFull(c.name)" @change="toggle(c.name)" />
        <span class="swatch" :style="{ background: c.hex }"></span>{{ c.name }}
      </label>
      <label :class="{ on: modelValue.includes(OTHER), off: isFull(OTHER) }">
        <input type="checkbox" :value="OTHER" :checked="modelValue.includes(OTHER)" :disabled="isFull(OTHER)" @change="toggle(OTHER)" />
        Another color
      </label>
    </div>
  </fieldset>
</template>

<script>
import { COLORS, MAX_COLORS, OTHER } from "./shop.js";

export default {
  name: "ColorPicker",
  props: { modelValue: { type: Array, required: true } },
  emits: ["update:modelValue"],
  data() {
    return { stock: COLORS, OTHER };
  },
  methods: {
    isFull(name) {
      return this.modelValue.length >= MAX_COLORS && !this.modelValue.includes(name);
    },
    toggle(name) {
      const on = this.modelValue.includes(name);
      this.$emit("update:modelValue", on ? this.modelValue.filter((n) => n !== name) : [...this.modelValue, name]);
    },
  },
};
</script>

<style scoped>
.colors { border: 0; min-width: 0; margin-bottom: 20px; }
legend { font-weight: 600; margin-bottom: 8px; }
.options { display: flex; flex-wrap: wrap; gap: 8px; }

label {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid #55627D;
  border-radius: var(--radius);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, transform 0.12s;
}

label:active { transform: scale(0.97); }
label.on .swatch { transform: scale(1.25); }

label:hover { border-color: var(--pen); }
label.on { background: var(--pen-tint); border-color: var(--pen); font-weight: 600; }
label.off { opacity: 0.45; cursor: not-allowed; }
label:has(:focus-visible) { outline: 2px solid var(--pen-dark); outline-offset: 2px; }
input { position: absolute; inset: 0; opacity: 0; cursor: inherit; }

@media (max-width: 520px) {
  .options { display: grid; grid-template-columns: 1fr 1fr; }
  .options label { min-height: 48px; }
  .options label:first-child,
  .options label:last-child { grid-column: 1 / -1; }
}

.swatch { transition: transform 0.25s cubic-bezier(0.3, 1.8, 0.5, 1); width: 18px; height: 18px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.5); }
</style>
