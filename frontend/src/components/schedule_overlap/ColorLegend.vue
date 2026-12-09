<template>
  <div
    class="availability-legend tw-flex"
    :class="compact ? 'tw-flex-wrap tw-items-center tw-gap-x-3 tw-gap-y-1' : 'tw-flex-col tw-gap-1'"
  >
    <div class="tw-text-sm tw-font-medium">Legend:</div>
    <div
      v-for="item in items"
      :key="item.status"
      class="tw-flex tw-items-center tw-gap-2"
    >
      <div
        class="tw-h-4 tw-w-4 tw-rounded tw-border tw-border-gray"
        :class="{ 'availability-status-unavailable': darkIndividualColors && item.status === 'unavailable' }"
        :style="{ backgroundColor: swatchColor(item) }"
      ></div>
      <span class="tw-text-sm">{{ item.label }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "ColorLegend",
  props: {
    timedEditColors: { type: Boolean, default: false },
    alternateProfile: { type: Boolean, default: false },
    darkIndividualColors: { type: Boolean, default: false },
    compact: { type: Boolean, default: false },
  },
  data() {
    return {
      items: [
        { status: "available", label: "Available", defaultColor: "#00994C77" },
        { status: "if-needed", label: "If needed", defaultColor: "#FFE8B8" },
        { status: "unavailable", label: "Unavailable", defaultColor: "#E523232D" },
      ],
    }
  },
  methods: {
    swatchColor({ status, defaultColor }) {
      if (this.alternateProfile || this.darkIndividualColors) return `var(--availability-${status})`
      if (!this.timedEditColors) return defaultColor
      const fallback = status === "unavailable" ? "#E5232333" : defaultColor
      return `var(--poll-edit-${status}, ${fallback})`
    },
  },
}
</script>
