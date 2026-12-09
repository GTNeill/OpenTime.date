<template>
  <div class="tw-relative" ref="tooltipTrigger">
    <slot></slot>
    <div
      v-if="isVisible && displayedContent"
      class="tw-pointer-events-none tw-fixed tw-z-50 tw-rounded-lg tw-bg-dark-gray tw-px-1.5 tw-py-1 tw-text-xs tw-text-white tw-shadow-lg tw-transition-opacity tw-duration-200"
      :class="privateContent && 'ph-no-capture private-tooltip'"
      :role="privateContent ? 'tooltip' : null"
      :style="popupStyle"
    >
      {{ displayedContent }}
    </div>
  </div>
</template>

<script>
export default {
  name: "Tooltip",
  props: {
    content: {
      type: String,
      default: "",
    },
    privateContent: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      position: { x: 0, y: 0 },
      isVisible: false,
      showTimeout: null,
    }
  },
  computed: {
    displayedContent() {
      return this.privateContent || this.content
    },
    popupStyle() {
      const { x, y } = this.position
      if (this.privateContent) {
        return {
          left: `clamp(8px, ${x + 8}px, calc(100vw - var(--popup-width) - 8px))`,
          ...(y < 100
            ? { top: `${y + 16}px` }
            : { bottom: `calc(100% - ${y - 12}px)` }),
        }
      }
      return {
        left: `${x}px`,
        top: `${y - 30}px`,
        transform: "translate(-50%, -50%)",
      }
    },
  },
  watch: {
    displayedContent: {
      handler(newContent) {
        // Clear any existing timeout
        if (this.showTimeout) {
          clearTimeout(this.showTimeout)
        }

        // Hide tooltip immediately when content changes
        this.isVisible = false

        // If there's new content, set a timeout to show it
        if (newContent) {
          this.showTimeout = setTimeout(() => {
            this.isVisible = true
          }, 700)
        }
      },
      immediate: true,
    },
  },
  methods: {
    handleMouseMove(e) {
      this.position = {
        x: e.clientX,
        y: e.clientY,
      }
    },
    handleMouseEnter() {
      if (this.displayedContent) {
        this.isVisible = true
      }
    },
    handleMouseLeave() {
      this.isVisible = false
    },
  },
  mounted() {
    if (this.$refs.tooltipTrigger) {
      this.$refs.tooltipTrigger.addEventListener(
        "mousemove",
        this.handleMouseMove
      )
      this.$refs.tooltipTrigger.addEventListener(
        "mouseenter",
        this.handleMouseEnter
      )
      this.$refs.tooltipTrigger.addEventListener(
        "mouseleave",
        this.handleMouseLeave
      )
    }
  },
  beforeDestroy() {
    if (this.showTimeout) {
      clearTimeout(this.showTimeout)
    }
    if (this.$refs.tooltipTrigger) {
      this.$refs.tooltipTrigger.removeEventListener(
        "mousemove",
        this.handleMouseMove
      )
      this.$refs.tooltipTrigger.removeEventListener(
        "mouseenter",
        this.handleMouseEnter
      )
      this.$refs.tooltipTrigger.removeEventListener(
        "mouseleave",
        this.handleMouseLeave
      )
    }
  },
}
</script>

<style scoped>
.private-tooltip {
  --popup-width: min(18rem, calc(100vw - 16px));
  max-width: var(--popup-width);
  overflow-wrap: anywhere;
}
</style>
