<template>
  <!-- Plays once, silently, when it scrolls into view, then rests on a photo of the whole workshop.
       Waits for a tap if someone prefers less motion. -->
  <div class="video">
    <video ref="video" src="/prints/workshop.mp4" poster="/prints/workshop.webp" muted playsinline preload="none"
      aria-label="A look around the workshop: an A1 and a P1S printer on a wood bench" @play="playing = true" @pause="playing = false" @ended="finish"></video>
    <img src="/prints/workshop.webp" alt="" class="still" :class="{ show: ended }" />
    <button type="button" :aria-label="playing ? 'Pause video' : ended ? 'Play video again' : 'Play video'" @click="toggle">
      <v-icon :icon="playing ? mdiPause : ended ? mdiReplay : mdiPlay" />
    </button>
  </div>
</template>

<script>
import { mdiPause, mdiPlay, mdiReplay } from "@mdi/js";

export default {
  name: "WorkshopVideo",
  data() {
    return {
      playing: false,
      ended: false,
      stopped: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      mdiPause, mdiPlay, mdiReplay,
    };
  },
  mounted() {
    if (!("IntersectionObserver" in window)) return;
    this.watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) this.$refs.video.pause();
      else if (!this.stopped) this.play();
    }, { threshold: 0.3 });
    this.watcher.observe(this.$refs.video);
  },
  beforeUnmount() {
    this.watcher?.disconnect();
  },
  methods: {
    finish() {
      this.ended = true;
      this.stopped = true; // it won't start again unless someone asks
    },
    play() {
      this.ended = false;
      this.$refs.video.muted = true; // browsers only allow silent videos to start by themselves
      this.$refs.video.play().catch(() => {});
    },
    toggle() {
      this.stopped = this.playing;
      if (this.playing) this.$refs.video.pause();
      else this.play();
    },
  },
};
</script>

<style scoped>
.video { position: relative; }
video { display: block; width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 14px; background: var(--deep); }
/* lies over the video and fades in once it's done */
.still { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 14px; opacity: 0; transition: opacity 0.8s ease; pointer-events: none; }
.still.show { opacity: 1; }
button { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: rgba(14, 21, 36, 0.8); color: #fff; cursor: pointer; }
button:hover { background: var(--pen); color: var(--on-pen); }
</style>
