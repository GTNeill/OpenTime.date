import Vue from "vue"
import Vuetify from "vuetify/lib"
import tailwind from "../../tailwind.config"

import { getThemePreference } from "@/utils/theme_preference"

Vue.use(Vuetify)

const dark = getThemePreference()
document.documentElement.classList.toggle("opentime-dark", dark)

export default new Vuetify({
  theme: {
    dark,
    themes: {
      dark: {
        primary: "#147648",
        error: "#ff9191",
      },
      light: {
        primary: tailwind.theme.colors.green,
        error: tailwind.theme.colors.red,
      },
    },
  },
  breakpoint: {
    thresholds: {
      xs: 640,
      sm: 768,
      md: 1024,
      lg: 1280,
    },
    scrollBarWidth: 0,
  },
})
