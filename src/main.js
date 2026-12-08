import { createApp } from "vue";
// DM Sans with its optical-size axis, so headings get the display cut automatically
import "@fontsource-variable/dm-sans/opsz.css";
import "@fontsource-variable/dm-sans/opsz-italic.css";
import "./style.css";
import App from "./App.vue";
import { createVuetify } from "vuetify";
import "vuetify/styles";
// Only the Vuetify pieces this site uses (keeps the bundle small for phones)
import { VApp, VMain, VIcon, VForm, VTextField, VTextarea, VSnackbar } from "vuetify/components";
// SVG icons: only the icons we import are shipped, instead of the 1.3 MB icon font
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";

// Palette: graph-paper notebook after dark. Values mirror the CSS variables in style.css.
const notebook = {
  dark: true,
  colors: {
    background: "#0E1524",
    surface: "#151E31",
    primary: "#4DA8FF",
    secondary: "#E8EDF5",
    error: "#FF8F80",
    success: "#6ED39E",
    "on-primary": "#0B1220",
    "on-background": "#E8EDF5",
    "on-surface": "#E8EDF5",
  },
};

const vuetify = createVuetify({
  components: { VApp, VMain, VIcon, VForm, VTextField, VTextarea, VSnackbar },
  icons: { defaultSet: "mdi", aliases, sets: { mdi } },
  theme: { defaultTheme: "notebook", themes: { notebook } },
  defaults: {
    VTextField: { variant: "outlined", density: "comfortable", color: "primary" },
    VTextarea: { variant: "outlined", density: "comfortable", color: "primary" },
  },
});

createApp(App).use(vuetify).mount("#app");
