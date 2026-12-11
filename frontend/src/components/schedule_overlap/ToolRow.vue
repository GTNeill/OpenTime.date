<template>
  <div>
    <div
      class="tw-flex tw-min-h-[5rem] tw-flex-wrap tw-items-center tw-justify-center tw-gap-x-3 tw-gap-y-2 tw-py-4 tw-text-sm sm:tw-justify-start"
    >
      <div
        :class="
          state === states.EDIT_AVAILABILITY
            ? 'tw-justify-center'
            : 'tw-justify-between'
        "
        class="tw-flex tw-max-w-full tw-flex-auto tw-flex-wrap tw-gap-x-4 tw-gap-y-2 sm:tw-justify-start"
      >
        <!-- Time zone and time format -->
        <div
          v-if="!event.daysOnly"
          class="tw-flex tw-max-w-full tw-flex-wrap tw-items-center tw-gap-2"
        >
          <TimezoneSelector
            :compact="$vuetify.breakpoint.width < 1024 && availabilityProfile !== null"
            :value="curTimezone"
            :reference-date="timezoneReferenceDate"
            @input="(val) => $emit('update:curTimezone', val)"
          />
          <v-select
            :value="timeType"
            aria-label="Time format"
            @input="$emit('update:timeType', $event)"
            :items="timeTypeOptions"
            :menu-props="{ auto: true }"
            item-text="label"
            item-value="value"
            class="tw-z-20 -tw-mt-px tw-w-16 tw-text-sm"
            dense
            hide-details
          />
        </div>
        <template
          v-if="state === states.EDIT_AVAILABILITY && isWeekly && !isPhone"
        >
          <v-spacer />
          <div class="tw-min-w-fit">
            <GCalWeekSelector
              v-if="calendarPermissionGranted"
              :week-offset="weekOffset"
              :event="event"
              @update:weekOffset="(val) => $emit('update:weekOffset', val)"
              :start-on-monday="event.startOnMonday"
            />
          </div>
        </template>
      </div>

      <div
        v-if="availabilityProfile !== null || (showScheduleEventButton && !isPhone)"
        class="tw-flex tw-max-w-full tw-flex-wrap tw-items-center tw-justify-end tw-gap-2 sm:tw-ml-auto"
      >
        <label
          v-if="availabilityProfile !== null"
          class="tw-flex tw-flex-none tw-flex-col tw-gap-0.5 tw-text-xs tw-font-medium"
        >
          Availability colors
          <select
            :value="availabilityProfile"
            class="availability-profile-select"
            title="Choose the colors for individual availability. Group heatmaps stay the same."
            @change="$emit('update:availabilityProfile', $event.target.value)"
          >
            <option value="stoplight">Stop Light</option>
            <option value="grayscale">Black &amp; white</option>
            <option value="blue">Shades of blue</option>
            <option value="green">Shades of green</option>
          </select>
        </label>
        <div
          v-if="showScheduleEventButton && !isPhone"
          style="width: 181.5px"
          class="tw-flex tw-flex-none"
        >
          <template v-if="state !== states.SCHEDULE_EVENT">
            <v-btn
              title="Start scheduling by picking a time on the grid"
              outlined
              class="tw-w-full tw-text-blue"
              @click="(e) => $emit('scheduleEvent', e)"
            >
              <v-icon small>mdi-calendar-check</v-icon>
              <span class="tw-ml-2">Schedule event</span>
            </v-btn>
          </template>
          <template v-else>
            <v-btn
              title="Exit scheduling without creating an invitation"
              outlined
              class="tw-mr-1 tw-text-red"
              @click="(e) => $emit('cancelScheduleEvent', e)"
            >
              Cancel
            </v-btn>
            <v-menu offset-y class="tw-z-20">
              <template v-slot:activator="{ on, attrs }">
                <v-btn
                  title="Start scheduling by picking a time on the grid"
                  :disabled="!allowScheduleEvent"
                  class="tw-bg-blue tw-text-white"
                  v-bind="attrs"
                  v-on="on"
                >
                  Schedule
                </v-btn>
              </template>
              <v-list dense>
                <v-list-item title="Continue in Google Calendar" @click="(e) => $emit('confirmScheduleEvent', true)">
                  <v-img
                    src="@/assets/gcal_logo.png"
                    class="tw-mr-2 tw-flex-none"
                    height="20"
                    width="20"
                  />
                  <v-list-item-content>
                    <v-list-item-title>Google Calendar</v-list-item-title>
                  </v-list-item-content>
                </v-list-item>
                <v-list-item title="Continue in Outlook" @click="(e) => $emit('confirmScheduleEvent', false)">
                  <v-img
                    src="@/assets/outlook_logo.svg"
                    class="tw-mr-2 tw-flex-none"
                    height="20"
                    width="20"
                  />
                  <v-list-item-content>
                    <v-list-item-title>Outlook</v-list-item-title>
                  </v-list-item-content>
                </v-list-item>
              </v-list>
            </v-menu>
          </template>
        </div>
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
import TimezoneSelector from "./TimezoneSelector.vue"
import GCalWeekSelector from "./GCalWeekSelector.vue"
import { isPhone } from "@/utils"
import ExpandableSection from "../ExpandableSection.vue"
import EventOptions from "./EventOptions.vue"
import { timeTypes, guestUserId } from "@/constants"
import { mapState } from "vuex"

export default {
  name: "ToolRow",

  props: {
    event: { type: Object, required: true },
    state: { type: String, required: true },
    states: { type: Object, required: true },
    curTimezone: { type: Object, required: true },
    startCalendarOnMonday: { type: Boolean, default: false },
    showBestTimes: { type: Boolean, required: true },
    hideIfNeeded: { type: Boolean, required: true },
    isWeekly: { type: Boolean, required: true },
    calendarPermissionGranted: { type: Boolean, required: true },
    weekOffset: { type: Number, required: true },
    timezoneReferenceDate: { type: Date, required: false, default: null },
    numResponses: { type: Number, required: true },
    mobileNumDays: { type: Number, default: 3 }, // The number of days to show at a time on mobile
    allowScheduleEvent: { type: Boolean, required: true },
    showEventOptions: { type: Boolean, required: true },
    timeType: { type: String, required: true },
    availabilityProfile: { type: String, default: null },
  },

  components: {
    TimezoneSelector,
    GCalWeekSelector,
    ExpandableSection,
    EventOptions,
  },

  data: () => ({
    mobileNumDaysOptions: [
      { label: "3 days", value: 3 },
      { label: "7 days", value: 7 },
    ],
    timeTypeOptions: [
      { label: "12h", value: timeTypes.HOUR12 },
      { label: "24h", value: timeTypes.HOUR24 },
    ],
  }),

  computed: {
    ...mapState(["authUser"]),
    isPhone() {
      return isPhone(this.$vuetify)
    },
    guestEvent() {
      return this.event.ownerId == guestUserId
    },
    isOwner() {
      return this.event.ownerId == this.authUser?._id
    },
    showScheduleEventButton() {
      return (
        !this.event.daysOnly &&
        this.numResponses > 0 &&
        this.state !== this.states.EDIT_AVAILABILITY &&
        (this.guestEvent || this.isOwner)
      )
    },
  },
}
</script>

<style scoped>
.availability-profile-select {
  appearance: auto;
  min-height: 28px;
  padding: 1px 4px;
  color: var(--opentime-ink);
  background: var(--opentime-surface);
  border: 1px solid var(--opentime-border);
  border-radius: 4px;
  font: inherit;
}
</style>
