<template>
  <div class="qty" role="group" aria-label="Quantity">
    <button type="button" aria-label="One fewer" :disabled="modelValue <= 1" @click="$emit('update:modelValue', modelValue - 1)">&minus;</button>
    <output aria-live="polite">{{ modelValue }}</output>
    <button type="button" aria-label="One more" :disabled="modelValue >= 50" @click="$emit('update:modelValue', modelValue + 1)">+</button>
  </div>
</template>

<script>
export default {
  name: "QuantityStepper",
  props: { modelValue: { type: Number, required: true } },
  emits: ["update:modelValue"],
};
</script>

<style scoped>
.qty { display: inline-flex; align-items: center; }
button { width: 48px; height: 48px; border: 1px solid #55627D; border-radius: var(--radius); background: none; color: var(--ink); font-size: 1.25rem; cursor: pointer; }
button:hover:not(:disabled) { border-color: var(--pen); }
button:disabled { opacity: 0.4; cursor: not-allowed; }
output { min-width: 48px; text-align: center; font-weight: 600; font-variant-numeric: tabular-nums; }
</style>
