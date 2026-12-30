import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  base: "/",
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        // Unlisted 3D print request page at /3d-printing/
        prints: "3d-printing/index.html",
      },
    },
  },
});
