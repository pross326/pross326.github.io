// v-reveal: plays an element's entrance the first time it scrolls into view.
// Anything already on screen, or for people who prefer less motion, is simply shown.
const seen = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove("waiting");
        target.classList.add("revealed");
        seen.unobserve(target);
      }
    }, { threshold: 0.2 })
  : null;

export default {
  mounted(el) {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.classList.add("waiting");
    seen.observe(el);
  },
  unmounted: (el) => seen?.unobserve(el),
};
