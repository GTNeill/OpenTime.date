<template>
  <footer
    class="opentime-footer"
    :class="{ 'opentime-footer--event': eventPage }"
  >
    <div class="opentime-footer__inner">
      <router-link :to="{ name: 'landing' }"><Logo /></router-link>
      <nav aria-label="Footer">
        <v-btn text small :to="{ name: 'about' }">About</v-btn>
        <v-btn text small :to="{ name: 'privacy-policy' }">Privacy</v-btn>
        <v-btn text small :to="{ name: 'cookie-settings' }">Cookies</v-btn>
        <v-btn
          text
          small
          :aria-pressed="String(dark)"
          @click="$emit('toggle-theme')"
        >
          <v-icon small left aria-hidden="true">{{
            dark ? "mdi-weather-sunny" : "mdi-weather-night"
          }}</v-icon>
          Dark mode
        </v-btn>
        <v-btn
          outlined
          small
          href="https://github.com/schej-it/timeful.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built on timeful
        </v-btn>
        <v-btn
          depressed
          small
          class="opentime-footer__coffee"
          href="https://ko-fi.com/georgeneill"
          target="_blank"
          rel="noopener noreferrer"
        >
          <v-icon small left aria-hidden="true">mdi-coffee-outline</v-icon>
          Buy me a coffee
        </v-btn>
      </nav>
    </div>
  </footer>
</template>

<script>
import Logo from "@/components/Logo.vue"

export default {
  name: "Footer",
  components: { Logo },
  props: { dark: Boolean },
  computed: {
    eventPage() {
      return ["event", "group", "signUp"].includes(this.$route.name)
    },
  },
}
</script>

<style scoped>
.opentime-footer {
  background: var(--opentime-surface);
  border-top: 1px solid var(--opentime-border);
  color: var(--opentime-ink);
}
.opentime-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  max-width: 72rem;
  margin: auto;
  padding: 20px 16px;
}
.opentime-footer nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.opentime-footer .opentime-footer__coffee {
  background-color: #ffdf81 !important;
  color: #272011;
}
@media (max-width: 767px) {
  .opentime-footer--event {
    padding-bottom: calc(4rem + env(safe-area-inset-bottom));
  }
}
</style>
