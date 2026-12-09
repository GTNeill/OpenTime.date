<template>
  <transition :name="transitionName" appear>
    <div
      class="calendar-event-block tw-absolute tw-select-none tw-p-px"
      :style="blockStyle"
      :data-crowded-title="titleCrowded && compactTitle ? '' : null"
      style="pointer-events: none"
    >
      <div
        ref="container"
        class="tw-h-full tw-w-full tw-overflow-hidden tw-rounded tw-border tw-border-solid"
        :class="[
          containerClass,
          compact ? 'calendar-event-compact' : 'tw-p-1 tw-text-xs',
        ]"
      >
        <div
          v-if="!hideTitle || noEventNames"
          ref="title"
          :class="[textColor, compact && 'calendar-event-title']"
          class="ph-no-capture tw-font-medium"
        >
          <span>{{ noEventNames ? "BUSY" : calendarEvent.summary }}</span>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "CalendarEventBlock",
  props: {
    blockStyle: {
      type: Object,
      default: () => ({}),
    },
    calendarEvent: {
      type: Object,
      required: true,
    },
    isGroup: {
      type: Boolean,
      required: true,
    },
    isEditingAvailability: {
      type: Boolean,
      required: true,
    },
    noEventNames: {
      type: Boolean,
      required: true,
    },
    compact: { type: Boolean, default: false },
    hideTitle: { type: Boolean, default: false },
    transitionName: {
      type: String,
      required: true,
    },
  },
  data() {
    return { titleCrowded: false }
  },
  computed: {
    compactTitle() {
      return this.compact && !this.hideTitle && !this.noEventNames
        ? this.calendarEvent.summary || ""
        : ""
    },
    containerClass() {
      if (this.calendarEvent.free) {
        return this.isGroup && !this.isEditingAvailability
          ? "tw-border-white tw-bg-light-blue tw-opacity-50"
          : "tw-border-dashed tw-border-blue"
      } else {
        return this.isGroup && !this.isEditingAvailability
          ? "tw-border-white tw-bg-light-blue"
          : "tw-border-blue"
      }
    },
    textColor() {
      const color =
        this.isGroup && !this.isEditingAvailability
          ? "white"
          : this.noEventNames
          ? "dark-gray"
          : "blue"
      return `tw-text-${color}`
    },
  },
  watch: {
    compactTitle() {
      this.$nextTick(this.observeTitle)
    },
  },
  mounted() {
    this.observeTitle()
  },
  beforeDestroy() {
    this._titleObserver?.disconnect()
  },
  methods: {
    observeTitle() {
      this._titleObserver?.disconnect()
      this.measureTitle()
      if (!this.compactTitle || !this.$refs.title) return

      this._titleObserver = new ResizeObserver(this.measureTitle)
      this._titleObserver.observe(this.$refs.container)
      this._titleObserver.observe(this.$refs.title)
    },
    measureTitle() {
      const { title, container } = this.$refs
      this.titleCrowded = Boolean(
        this.compactTitle &&
          title &&
          (title.scrollWidth > title.clientWidth ||
            title.getBoundingClientRect().bottom >
              container.getBoundingClientRect().bottom - container.clientTop + 0.01)
      )
    },
  },
}
</script>

<style scoped>
.calendar-event-block {
  width: 100%;
}
.calendar-event-compact {
  padding: 0 2px;
}
.calendar-event-title {
  font-size: 11px;
  line-height: 11px;
}
[data-availability-profile]:not([data-availability-profile="stoplight"]) .calendar-event-compact {
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.55);
}
[data-availability-profile]:not([data-availability-profile="stoplight"]) .calendar-event-title span,
.opentime-dark .calendar-event-title span {
  background-color: var(--opentime-surface);
  border-radius: 2px;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
/* Keep the text measurable so it can return inline when the block grows. */
[data-crowded-title] .calendar-event-title {
  visibility: hidden;
}
.opentime-dark .calendar-event-compact {
  background: rgba(15, 28, 54, 0.3);
  border-color: #8cbfff !important;
  box-shadow: inset 0 0 0 1px #101a2b;
}
.opentime-dark .calendar-event-compact .calendar-event-title {
  color: #e2efff !important;
}
</style>
