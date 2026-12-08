<template>
  <section id="design" class="section design">
    <div class="wrap">
      <header class="section-head">
        <h2 class="section-title">For fun: comedy show posters</h2>
        <p class="section-lede">
          Instagram story posters I design in Figma for touring stand-up comedians.
        </p>
      </header>

      <ul class="board" aria-label="Comedy show posters">
        <li v-for="(p, i) in posters" :key="p.alt" :style="{ '--r': tilts[i] + 'deg', '--pin': pins[i % pins.length] }">
          <span class="pin" aria-hidden="true"></span>
          <img :src="p.src" :alt="p.alt" width="540" height="960" loading="lazy" />
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import glassman from "../assets/glassman.webp";
import goblikon from "../assets/goblikon.webp";
import morril from "../assets/morril.webp";
import virzi from "../assets/virzi.webp";
import timdillon from "../assets/timdillon.webp";

export default {
  name: "DesignWork",
  data() {
    return {
      tilts: [-3, 2, -1.5, 3, -2.5],
      pins: ["var(--red-pen)", "var(--highlighter)", "var(--pen)", "var(--green)", "var(--red-pen)"],
      posters: [
        { src: morril, alt: "Poster for Sam Morril in San Antonio, January 3 and 4" },
        { src: virzi, alt: "Poster for Paul Virzi shows in West Nyack and San Diego" },
        { src: timdillon, alt: "Poster for Tim Dillon at Raleigh Improv, May 16 and 17" },
        { src: glassman, alt: "Poster for Take Your Shoes Off with Rick Glassman, January 3" },
        { src: goblikon, alt: "Poster for Right Now with John Goblikon at The Biltmore Cabaret, February 22" },
      ],
    };
  },
};
</script>

<style scoped>
.design {
  background: linear-gradient(180deg, transparent, rgba(77, 168, 255, 0.04) 40%, transparent);
}

.board {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 28px 24px;
  padding-top: 12px;
}

.board li {
  position: relative;
  flex: 0 1 calc((100% - 4 * 24px) / 5);
  transform: rotate(var(--r));
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.board li:hover {
  transform: rotate(0deg) translateY(-8px) scale(1.04);
  z-index: 1;
}

.board img {
  width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 24px 40px -18px rgba(0, 0, 0, 0.8);
}

.pin {
  position: absolute;
  top: -8px;
  left: 50%;
  width: 18px;
  height: 18px;
  margin-left: -9px;
  border-radius: 50%;
  background: var(--pin);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.5), inset -3px -3px 0 rgba(0, 0, 0, 0.18);
  z-index: 1;
}

@media (max-width: 860px) {
  /* three on top, two centered below */
  .board li {
    flex-basis: calc((100% - 2 * 24px) / 3);
  }
}

@media (max-width: 520px) {
  .board {
    gap: 22px 16px;
  }

  .board li {
    flex-basis: calc((100% - 16px) / 2);
  }

  .board li:hover {
    transform: rotate(var(--r));
  }
}
</style>
