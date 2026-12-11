<template>
  <div>
    <div
      v-if="showGCalWeekSelector"
      class="tw-flex tw-min-h-[5rem] tw-items-center tw-justify-center tw-py-4 tw-text-sm sm:tw-justify-end"
    >
      <div class="tw-min-w-fit">
        <GCalWeekSelector
          :week-offset="weekOffset"
          :event="event"
          @update:weekOffset="(val) => $emit('update:weekOffset', val)"
          :start-on-monday="event.startOnMonday"
        />
      </div>
    </div>
    <div
      v-if="isPhone && !event.daysOnly"
      class="tw-flex tw-items-center tw-gap-x-2 tw-py-4 tw-text-sm"
    >
      Show
      <v-select
        :value="mobileNumDays"
        @input="$emit('update:mobileNumDays', $event)"
        :items="mobileNumDaysOptions"
        :menu-props="{ auto: true }"
        item-text="label"
        item-value="value"
        class="-tw-mt-px tw-flex-none tw-shrink tw-basis-24 tw-text-sm"
        dense
        hide-details
      />
      at a time
    </div>

    <template v-if="state !== states.EDIT_AVAILABILITY && isPhone">
      <EventOptions
        class="tw-mt-2 tw-w-full tw-text-sm"
        :event="event"
        :showBestTimes="showBestTimes"
        @update:showBestTimes="(val) => $emit('update:showBestTimes', val)"
        :hideIfNeeded="hideIfNeeded"
        @update:hideIfNeeded="(val) => $emit('update:hideIfNeeded', val)"
        :showEventOptions="showEventOptions"
        @toggleShowEventOptions="$emit('toggleShowEventOptions')"
        :startCalendarOnMonday="startCalendarOnMonday"
        @update:startCalendarOnMonday="
          (val) => $emit('update:startCalendarOnMonday', val)
        "
        :numResponses="numResponses"
      />
    </template>
  </div>
</template>

<script>
import GCalWeekSelector from "./GCalWeekSelector.vue"
import { isPhone } from "@/utils"
import EventOptions from "./EventOptions.vue"

export default {
  name: "ToolRow",

  props: {
    event: { type: Object, required: true },
    state: { type: String, required: true },
    states: { type: Object, required: true },
    startCalendarOnMonday: { type: Boolean, default: false },
    showBestTimes: { type: Boolean, required: true },
    hideIfNeeded: { type: Boolean, required: true },
    isWeekly: { type: Boolean, required: true },
    calendarPermissionGranted: { type: Boolean, required: true },
    weekOffset: { type: Number, required: true },
    numResponses: { type: Number, required: true },
    mobileNumDays: { type: Number, default: 3 }, // The number of days to show at a time on mobile
    showEventOptions: { type: Boolean, required: true },
  },

  components: {
    GCalWeekSelector,
    EventOptions,
  },

  data: () => ({
    mobileNumDaysOptions: [
      { label: "3 days", value: 3 },
      { label: "7 days", value: 7 },
    ],
  }),

  computed: {
    isPhone() {
      return isPhone(this.$vuetify)
    },
    showGCalWeekSelector() {
      return (
        this.state === this.states.EDIT_AVAILABILITY &&
        this.isWeekly &&
        !this.isPhone &&
        this.calendarPermissionGranted
      )
    },
  },
}
</script>
