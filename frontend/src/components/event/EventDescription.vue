<template>
  <div class="tw-mt-1 tw-max-w-full sm:tw-mt-2 sm:tw-max-w-[calc(100%-236px)]">
    <div
      v-if="showDescription"
      class="tw-flex tw-w-full tw-cursor-pointer tw-items-center tw-gap-2 tw-rounded-md tw-border tw-border-light-gray-stroke tw-bg-light-gray tw-p-2 tw-text-xs tw-font-normal tw-text-very-dark-gray hover:tw-bg-[#eeeeee] sm:tw-text-sm"
    >
      <div class="tw-min-w-0 tw-grow tw-space-y-1 tw-break-words">
        <div v-if="meetingPurpose" class="tw-font-semibold">Purpose</div>
        <div
          class="tw-min-h-6 tw-leading-6"
          v-for="(line, i) in event.description.split('\n')"
          :key="i"
        >
          {{ line }}
        </div>
      </div>
      <v-btn
        :title="editorLabel"
        :aria-label="editorLabel"
        v-if="canEdit"
        key="edit-description-btn"
        class="-tw-my-1"
        icon
        small
        @click="startEditing"
      >
        <v-icon small>mdi-pencil</v-icon>
      </v-btn>
    </div>

    <v-btn
      :title="editorLabel"
      v-else-if="canEdit && !isEditing"
      text
      class="-tw-ml-2 tw-mt-0 tw-w-min tw-px-2 tw-text-dark-gray"
      @click="startEditing"
    >
      {{ meetingPurpose ? "+ Add purpose" : "+ Add description" }}
    </v-btn>
    <div
      :aria-hidden="editorVisible ? null : 'true'"
      :class="editorVisible ? '' : 'tw-pointer-events-none tw-absolute tw-opacity-0'"
    >
      <div
        class="-tw-mt-[6px] tw-flex tw-w-full tw-flex-grow tw-items-center tw-gap-2"
      >
        <v-textarea
          ref="descriptionTextarea"
          v-model="newDescription"
          :aria-label="meetingPurpose ? 'Purpose (optional)' : 'Description'"
          :placeholder="meetingPurpose ? meetingPurposePrompt : 'Enter a description...'"
          :tabindex="editorVisible ? 0 : -1"
          :readonly="saving"
          class="tw-flex-grow tw-p-2 tw-text-xs sm:tw-text-sm"
          :rows="1"
          auto-grow
          hide-details
        ></v-textarea>
        <v-btn
          :title="discardLabel"
          :aria-label="discardLabel"
          :tabindex="editorVisible ? 0 : -1"
          :disabled="saving"
          icon
          :small="isPhone"
          @click="isEditing = false"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
        <v-btn
          :title="saveLabel"
          :aria-label="saveLabel"
          :tabindex="editorVisible ? 0 : -1"
          :loading="saving"
          icon
          :small="isPhone"
          color="primary"
          @click="saveDescription"
        >
          <v-icon>mdi-check</v-icon>
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex"
import { isPhone, patch } from "@/utils"
import { meetingPurposePrompt } from "@/constants"

export default {
  name: "EventDescription",

  props: {
    event: {
      type: Object,
      required: true,
    },
    meetingPurpose: Boolean,
    canEdit: {
      type: Boolean,
      required: true,
    },
  },

  data() {
    return {
      isEditing: false,
      newDescription: this.event.description ?? "",
      saving: false,
      meetingPurposePrompt,
    }
  },

  computed: {
    isPhone() {
      return isPhone(this.$vuetify)
    },
    showDescription() {
      return this.event.description?.trim() && !this.isEditing
    },
    editorVisible() {
      return this.canEdit && this.isEditing
    },
    editorLabel() {
      return this.meetingPurpose ? "Edit meeting purpose" : "Open the event description editor"
    },
    discardLabel() {
      return this.meetingPurpose ? "Discard purpose changes" : "Discard the description changes"
    },
    saveLabel() {
      return this.meetingPurpose ? "Save meeting purpose" : "Save the updated event description"
    },
  },

  methods: {
    ...mapActions(["showError"]),
    startEditing() {
      this.newDescription = this.event.description ?? ""
      this.isEditing = true
      // Focus synchronously within the click handler so mobile browsers open
      // the keyboard (the textarea is always mounted, just hidden)
      this.$refs.descriptionTextarea?.focus()
    },
    async saveDescription() {
      if (!this.editorVisible || this.saving) return

      const description = this.meetingPurpose
        ? (this.newDescription ?? "").trim()
        : this.newDescription ?? ""
      this.saving = true
      try {
        await patch(`/events/${this.event._id}/description`, { description })
        this.$emit("update:event", { ...this.event, description })
        this.isEditing = false
      } catch (err) {
        console.error(err)
        const field = this.meetingPurpose ? "purpose" : "description"
        this.showError(`Failed to save ${field}! Please try again later.`)
      } finally {
        this.saving = false
      }
    },
  },
}
</script>
