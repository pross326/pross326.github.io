<template>
  <fieldset class="choice">
    <legend>{{ legend }}</legend>
    <div class="options" :class="{ sizes, cards }">
      <label v-for="o in options" :key="o.value" :class="{ on: modelValue === o.value }">
        <input type="radio" :name="name" :value="o.value" :checked="modelValue === o.value"
          @change="$emit('update:modelValue', o.value)" />
        <span>{{ o.label }}<small v-if="o.hint">{{ o.hint }}</small></span>
      </label>
    </div>
  </fieldset>
</template>

<script>
export default {
  name: "ChoiceGroup",
  props: { modelValue: String, legend: String, name: String, options: Array, sizes: Boolean, cards: Boolean },
  emits: ["update:modelValue"],
};
</script>

<style scoped>
.choice { border: 0; min-width: 0; margin-bottom: 20px; }
legend { font-weight: 600; margin-bottom: 8px; }
.options { display: flex; flex-wrap: wrap; gap: 8px; }

label {
  position: relative;
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid #55627D;
  border-radius: var(--radius);
  color: var(--ink);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, transform 0.12s;
}

label:active { transform: scale(0.97); }

label:hover { border-color: var(--pen); }
label.on { background: var(--pen-tint); border-color: var(--pen); font-weight: 600; }
label:has(:focus-visible) { outline: 2px solid var(--pen-dark); outline-offset: 2px; }

/* The size list: the default on its own row, then four even buttons (two by two on phones) */
.sizes { display: grid; grid-template-columns: repeat(4, 1fr); }
.sizes label:first-child { grid-column: 1 / -1; }

/* Bigger choices with a line of explanation */
.cards { display: grid; grid-template-columns: repeat(3, 1fr); }
.cards label { justify-content: flex-start; padding: 14px; font-weight: 600; line-height: 1.35; }
small { display: block; margin-top: 4px; font-size: 0.95rem; font-weight: 400; color: var(--graphite); }

@media (max-width: 600px) {
  .cards { grid-template-columns: 1fr; }
}

@media (max-width: 520px) {
  .sizes { grid-template-columns: 1fr 1fr; }
  .options:not(.cards) label { min-height: 48px; padding: 0 10px; }
}

input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
</style>
