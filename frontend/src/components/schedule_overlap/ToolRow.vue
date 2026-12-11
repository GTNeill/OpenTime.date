<template>
  <div>
    <div
      v-if="showGCalWeekSelector || (showScheduleEventButton && !isPhone)"
      class="tw-flex tw-min-h-[5rem] tw-items-center tw-justify-center tw-py-4 tw-text-sm sm:tw-justify-end"
    >
      <div v-if="showGCalWeekSelector" class="tw-min-w-fit">
        <GCalWeekSelector
          :week-offset="weekOffset"
          :event="event"
          @update:weekOffset="(val) => $emit('update:weekOffset', val)"
          :start-on-monday="event.startOnMonday"
        />
      </div>
      <div v-else style="width: 181.5px" class="tw-flex tw-flex-none">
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
import { guestUserId } from "@/constants"
import { mapState } from "vuex"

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
    allowScheduleEvent: { type: Boolean, required: true },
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
    showGCalWeekSelector() {
      return (
        this.state === this.states.EDIT_AVAILABILITY &&
        this.isWeekly &&
        !this.isPhone &&
        this.calendarPermissionGranted
      )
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
