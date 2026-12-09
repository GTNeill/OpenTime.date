<template>
  <v-dialog v-model="dialog" max-width="400px" content-class="tw-m-0">
    <v-card>
      <v-card-title>
        <span class="tw-text-xl tw-font-medium">Oops! Feature Not Ready</span>
        <v-spacer />
        <v-btn
          title="Close this dialog"
          aria-label="Close this dialog"
          absolute
          @click="dialog = false"
          icon
          class="tw-right-0 tw-mr-2 tw-self-center"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-card-text class="tw-text-very-dark-gray">
        You've caught us a bit early! We're considering adding folders to
        OpenTime.date, and will do so once we get enough demand from users.
        <p v-if="!feedbackEnabled" class="tw-mt-3">
          Sending feedback from this dialog requires optional analytics.
          <router-link :to="{ name: 'cookie-settings' }">Cookie Preferences</router-link>
        </p>
        <p v-else class="tw-mt-3">Feedback is sent with usage analytics. Please do not include personal information.</p>
        <v-textarea
          v-if="feedbackEnabled"
          v-model="folderUsageFeedback"
          label="What would you like to use folders for?"
          rows="3"
          class="tw-mt-4"
          outlined
          dense
        ></v-textarea>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn title="Close this dialog" text @click="dialog = false">Close</v-btn>
        <v-btn v-if="feedbackEnabled" title="Send your feedback about this feature" color="primary" @click="submitFeedback">Submit</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapActions } from "vuex"
import { hasAnalyticsConsent } from "@/utils/cookie_utils"

export default {
  name: "FeatureNotReadyDialog",
  props: {
    value: Boolean,
  },
  data() {
    return {
      folderUsageFeedback: "",
    }
  },
  computed: {
    feedbackEnabled() {
      return this.$posthog.enabled && hasAnalyticsConsent()
    },
    dialog: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit("input", val)
      },
    },
  },
  methods: {
    ...mapActions(["showInfo"]),
    submitFeedback() {
      if (this.feedbackEnabled && this.folderUsageFeedback.trim() !== "") {
        this.$posthog?.capture("folder_usage_feedback_submitted", {
          feedback: this.folderUsageFeedback,
        })
        // Optionally, you can clear the textarea and close the dialog
        this.folderUsageFeedback = ""
        this.dialog = false
        this.showInfo("Thanks for your input!")
      } else {
        // Optionally, handle empty feedback (e.g., show a message)
        console.log("Feedback is empty")
      }
    },
  },
}
</script>

<style scoped></style>
