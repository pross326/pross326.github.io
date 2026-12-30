<template>
  <div>
    <!-- Only on your computer, while the folder is empty -->
    <template v-if="!photos.length">
      <ul class="grid featured" aria-hidden="true">
        <li v-for="n in 5" :key="n" class="slot"><v-icon :icon="mdiImagePlus" size="30" /></li>
      </ul>
      <p class="hint">Add photos to <strong>src/prints/gallery</strong> and they'll appear here. Visitors won't see this section until you do.</p>
    </template>

    <ul v-else class="grid" :class="{ featured: photos.length >= 5 }">
      <li v-for="(p, i) in photos" :key="p.src" v-reveal class="tile" :style="{ '--delay': `${(i % 4) * 90}ms` }">
        <button type="button" :aria-label="`View larger: ${p.caption || 'finished print'}`" @click="open(i)">
          <img :src="p.src" :alt="p.caption || 'Finished 3D print'" loading="lazy" />
          <span v-if="p.caption" class="caption">{{ p.caption }}</span>
        </button>
      </li>
    </ul>

    <dialog ref="dialog" class="viewer" aria-label="Photo" @click.self="close" @close="current = null"
      @keydown.left="move(-1)" @keydown.right="move(1)">
      <div v-if="photo" class="frame">
        <img :key="photo.src" :src="photo.src" :alt="photo.caption || 'Finished 3D print'" />
        <div class="under">
          <p>{{ photo.caption }}</p>
          <button v-if="photo.forSale" type="button" class="btn btn-primary want" @click="want">Request something like this</button>
        </div>
        <button type="button" class="round close" aria-label="Close" @click="close"><v-icon :icon="mdiClose" /></button>
        <template v-if="photos.length > 1">
          <button type="button" class="round prev" aria-label="Previous photo" @click="move(-1)"><v-icon :icon="mdiChevronLeft" /></button>
          <button type="button" class="round next" aria-label="Next photo" @click="move(1)"><v-icon :icon="mdiChevronRight" /></button>
        </template>
      </div>
    </dialog>
  </div>
</template>

<script>
import { mdiChevronLeft, mdiChevronRight, mdiClose, mdiImagePlus } from "@mdi/js";
import { PHOTOS } from "./gallery.js";
import reveal from "./reveal.js";

export default {
  name: "PrintGallery",
  directives: { reveal },
  emits: ["want"],
  data() {
    return { photos: PHOTOS, current: null, mdiChevronLeft, mdiChevronRight, mdiClose, mdiImagePlus };
  },
  computed: {
    photo() {
      return this.photos[this.current];
    },
  },
  methods: {
    open(i) {
      this.current = i;
      this.$refs.dialog.showModal();
    },
    close() {
      this.$refs.dialog.close();
    },
    move(by) {
      this.current = (this.current + by + this.photos.length) % this.photos.length;
    },
    want() {
      const { caption } = this.photo;
      this.close();
      this.$emit("want", caption);
    },
  },
};
</script>

<style scoped>
.grid { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr)); gap: 12px; margin-top: 28px; }
.featured { grid-template-columns: repeat(4, 1fr); }
.featured li:first-child { grid-area: span 2 / span 2; }
.grid li { aspect-ratio: 1; }

.tile button { position: relative; display: block; width: 100%; height: 100%; overflow: hidden; border-radius: var(--radius); background: var(--deep); cursor: zoom-in; }
.tile img { width: 100%; height: 100%; object-fit: cover; }
/* the border sits on top of the photo, so nothing shifts when it lights up */
.tile button::after { content: ""; position: absolute; inset: 0; border: 2px solid transparent; border-radius: inherit; transition: border-color 0.2s, box-shadow 0.2s; pointer-events: none; }
.tile button:hover::after, .tile button:focus-visible::after { border-color: var(--pen); box-shadow: inset 0 0 24px rgba(77, 168, 255, 0.35); }
.caption { position: absolute; inset: auto 0 0; padding: 52px 14px 12px; background: linear-gradient(transparent, rgba(7, 11, 20, 0.72) 55%, rgba(7, 11, 20, 0.92)); color: #fff; font-weight: 600; text-align: left; line-height: 1.3; }

/* photos build up from the bottom, like a print */
.tile.waiting button { clip-path: inset(100% 0 0 0); }
.tile.revealed button { animation: build 0.9s cubic-bezier(0.3, 0.6, 0.2, 1) var(--delay) backwards; }
@keyframes build { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }

.slot { display: flex; align-items: center; justify-content: center; border: 2px dashed #3A4762; border-radius: var(--radius); color: #55627D; }
.hint { margin-top: 16px; color: var(--graphite); }

.viewer { margin: auto; padding: 0; border: 0; max-width: min(92vw, 900px); background: none; color: var(--ink); overflow: visible; }
.viewer:focus-visible { outline: none; }
.viewer::backdrop { background: rgba(7, 11, 20, 0.88); }
.viewer[open] { animation: pop 0.28s cubic-bezier(0.2, 0.8, 0.2, 1); }
.viewer[open]::backdrop { animation: fade 0.28s; }
@keyframes pop { from { opacity: 0; transform: scale(0.95); } }
@keyframes fade { from { opacity: 0; } }
.frame { position: relative; }
.frame > img { max-width: 100%; max-height: 74vh; margin: 0 auto; border-radius: var(--radius); animation: fade 0.25s; }
.under { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 16px; font-size: 1.125rem; font-weight: 600; }
.under .want { color: var(--on-pen); font-size: 1rem; }
.viewer .round { position: absolute; display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: rgba(14, 21, 36, 0.85); color: #fff; cursor: pointer; }
.viewer .round:hover { background: var(--pen); color: var(--on-pen); }
.close { top: 10px; right: 10px; }
.prev, .next { top: 37vh; translate: 0 -50%; }
.prev { left: 10px; }
.next { right: 10px; }

@media (max-width: 700px) {
  .grid, .featured { grid-template-columns: 1fr 1fr; gap: 8px; }
  .caption { padding: 40px 10px 8px; font-size: 0.95rem; }
  .under { flex-direction: column; align-items: stretch; text-align: center; }
  .prev, .next { top: 50%; translate: 0 -100%; }
}
</style>
