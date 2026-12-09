<template>
  <SlideToggle
    :value="value"
    @input="(e) => $emit('input', e)"
    :options="options"
  >
    <template v-if="alternateProfile" #option-available="{ option }">
      <span class="availability-toggle-swatch" aria-hidden="true"></span>
      <span>{{ option.text }}</span>
    </template>
    <template v-if="alternateProfile" #option-if_needed="{ option }">
      <span class="availability-toggle-swatch if-needed" aria-hidden="true"></span>
      <span>{{ option.text }}</span>
    </template>
  </SlideToggle>
</template>

<script>
import { availabilityTypes } from "@/constants"
import SlideToggle from "@/components/SlideToggle.vue"

export default {
  name: "AvailabilityTypeToggle",

  props: {
    value: { type: String, required: true },
    alternateProfile: { type: Boolean, default: false },
  },

  components: { SlideToggle },

  computed: {
    options() {
      const options = [
        {
          text: "Available",
          activeClass: "tw-text-green tw-bg-green/5",
          borderClass: "tw-border-green",
          borderStyle: { boxShadow: "0px 2px 8px 0px #00994C40" },
          value: availabilityTypes.AVAILABLE,
        },
        {
          text: "If needed",
          activeClass: "tw-text-dark-yellow tw-bg-yellow/5",
          borderClass: "tw-border-orange",
          borderStyle: { boxShadow: "0px 2px 8px 0px #FEDB9340" },
          value: availabilityTypes.IF_NEEDED,
        },
      ]
      return this.alternateProfile
        ? options.map(({ text, value }) => ({
            text,
            value,
            activeClass: "tw-text-black",
            borderClass: "tw-border-dark-gray",
            borderStyle: {},
          }))
        : options
    },
  },
}
</script>

<style>
/* SlideToggle renders these slot contents without this component's scope ID. */
[data-availability-profile] .availability-toggle-swatch {
  width: 0.75rem;
  height: 0.75rem;
  border: 1px solid var(--availability-overlay-border);
  border-radius: 3px;
  background-color: var(--availability-available);
}
[data-availability-profile] .availability-toggle-swatch.if-needed {
  background-color: var(--availability-if-needed);
}
</style>
