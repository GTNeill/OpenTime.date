<template>
  <v-btn
    :icon="!showLabel"
    :text="showLabel"
    :small="showLabel"
    aria-label="Dark mode"
    :aria-pressed="String(dark)"
    :title="dark ? 'Switch to light mode' : 'Switch to dark mode'"
    @click="toggleTheme"
  >
    <v-icon :left="showLabel" :small="showLabel" aria-hidden="true">{{
      dark ? "mdi-weather-sunny" : "mdi-weather-night"
    }}</v-icon>
    <template v-if="showLabel">Dark mode</template>
  </v-btn>
</template>

<script>
import { setThemePreference } from "@/utils/theme_preference"

export default {
  name: "ThemeToggle",
  props: { showLabel: Boolean },
  computed: {
    dark() {
      return this.$vuetify.theme.dark
    },
  },
  methods: {
    toggleTheme() {
      const dark = !this.dark
      this.$vuetify.theme.dark = dark
      document.documentElement.classList.toggle("opentime-dark", dark)
      setThemePreference(dark)
    },
  },
}
</script>
