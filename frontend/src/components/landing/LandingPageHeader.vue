<template>
  <div v-if="useCompactMenu">
    <v-menu v-model="menuOpen">
      <template v-slot:activator="{ on, attrs }">
        <v-btn title="Open the site navigation menu" aria-label="Open the site navigation menu" icon v-bind="attrs" v-on="on">
          <v-icon>mdi-menu</v-icon>
        </v-btn>
      </template>
      <v-card class="tw-flex tw-flex-col tw-gap-2 tw-p-2 tw-text-left">
        <slot></slot>
      </v-card>
    </v-menu>
  </div>
  <div v-else class="tw-flex tw-items-center">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: "LandingPageHeader",

  data() {
    return {
      menuOpen: false,
    }
  },

  computed: {
    useCompactMenu() {
      return this.$vuetify.breakpoint.width < 960
    },
  },

  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen
    },
  },
}
</script>
