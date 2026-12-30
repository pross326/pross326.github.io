import { createApp } from "vue";
import "@fontsource-variable/dm-sans/opsz.css";
import "../style.css";
import PrintPage from "./PrintPage.vue";
import { createVuetify } from "vuetify";
import "vuetify/styles";
import { VApp, VMain, VIcon, VForm, VTextField, VTextarea, VCheckbox } from "vuetify/components";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";

// Same palette as the portfolio (see src/main.js)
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

const field = { variant: "outlined", density: "comfortable", color: "primary" };

const vuetify = createVuetify({
  components: { VApp, VMain, VIcon, VForm, VTextField, VTextarea, VCheckbox },
  icons: { defaultSet: "mdi", aliases, sets: { mdi } },
  theme: { defaultTheme: "notebook", themes: { notebook } },
  defaults: { VTextField: field, VTextarea: field, VCheckbox: { color: "primary", density: "comfortable" } },
});

createApp(PrintPage).use(vuetify).mount("#app");
