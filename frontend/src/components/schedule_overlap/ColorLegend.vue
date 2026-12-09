<template>
  <div class="tw-flex tw-flex-col tw-gap-1">
    <div class="tw-text-sm tw-font-medium">Legend:</div>
    <div class="tw-flex tw-items-center tw-gap-2">
      <div
        class="tw-h-4 tw-w-4 tw-rounded tw-border tw-border-gray"
        :class="timedEditColors ? null : 'tw-bg-[#00994C77]'"
        :style="
          timedEditColors && {
            backgroundColor: 'var(--poll-edit-available, #00994C77)',
          }
        "
      ></div>
      <span class="tw-text-sm">Available</span>
    </div>
    <div class="tw-flex tw-items-center tw-gap-2">
      <div
        class="tw-h-4 tw-w-4 tw-rounded tw-border tw-border-gray"
        :class="timedEditColors ? null : 'tw-bg-yellow'"
        :style="
          timedEditColors && {
            backgroundColor: 'var(--poll-edit-if-needed, #FFE8B8)',
          }
        "
      ></div>
      <span class="tw-text-sm">If needed</span>
    </div>
    <div class="tw-flex tw-items-center tw-gap-2">
      <div
        class="tw-h-4 tw-w-4 tw-rounded tw-border tw-border-gray"
        :class="timedEditColors ? null : 'tw-bg-[#E523232D]'"
        :style="
          timedEditColors && {
            backgroundColor: 'var(--poll-edit-unavailable, #E523232D)',
          }
        "
      ></div>
      <span class="tw-text-sm">Unavailable</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "ColorLegend",
  props: {
    timedEditColors: { type: Boolean, default: false },
  },
}
</script>
