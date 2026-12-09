<template>
  <section class="cookie-settings" aria-labelledby="cookie-heading">
    <h1 id="cookie-heading">Cookie Preferences</h1>
    <p>Choose whether this browser sends optional usage analytics.</p>

    <div class="cookie-option">
      <h2>Essential storage <span>Always on</span></h2>
      <p>
        A session cookie keeps you signed in. Browser storage remembers settings
        such as your theme and your analytics choice.
      </p>
    </div>

    <div class="cookie-option">
      <h2>Optional usage analytics</h2>
      <p id="analytics-description">
        When configured, GoatCounter counts page views and PostHog counts page
        views and feature use. Analytics are off until you allow them. This
        choice is saved only in this browser.
      </p>
      <v-checkbox
        id="allow-analytics"
        v-model="analytics"
        aria-describedby="analytics-description"
        label="Allow optional analytics"
        class="tw-mt-2"
        hide-details
      />
    </div>

    <div class="tw-flex tw-flex-wrap tw-gap-2">
      <v-btn title="Save the analytics choice shown above" color="primary" @click="save(analytics)">
        Save preferences
      </v-btn>
      <v-btn title="Turn off optional analytics in this browser" outlined @click="save(false)">
        Reject optional analytics
      </v-btn>
    </div>
    <p v-if="saveError" role="alert" class="tw-mt-4">
      Your browser blocked saving this choice. Check your browser’s storage settings and try again.
    </p>
    <p class="tw-mt-6">
      Read the <router-link :to="{ name: 'privacy-policy' }">Privacy Policy</router-link> for more details.
    </p>
  </section>
</template>

<script>
import { hasAnalyticsConsent, setCookieConsent } from "@/utils/cookie_utils"

export default {
  name: "CookieSettings",
  data() {
    return { analytics: hasAnalyticsConsent(), saveError: false }
  },
  methods: {
    save(analytics) {
      this.saveError = !setCookieConsent({ analytics })
      if (!this.saveError) window.location.reload()
    },
  },
}
</script>

<style scoped>
.cookie-settings {
  max-width: 48rem;
  margin: 0 auto;
  padding: clamp(40px, 8vw, 96px) 20px 56px;
}
.cookie-settings h1,
.cookie-settings h2 {
  color: var(--opentime-ink);
}
.cookie-settings h1 {
  font-size: clamp(2rem, 6vw, 3.25rem);
  line-height: 1.12;
  letter-spacing: -0.045em;
  font-weight: 700;
  margin-bottom: 12px;
}
.cookie-settings p { color: var(--opentime-muted); line-height: 1.65; }
.cookie-settings a { color: var(--opentime-accent); text-decoration: underline; }
.cookie-option {
  border: 1px solid var(--opentime-border);
  background: var(--opentime-surface);
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 16px;
}
.cookie-option h2 { font-size: 1.1rem; font-weight: 700; margin-bottom: 6px; }
.cookie-option h2 span { margin-left: 8px; font-size: 0.8rem; color: var(--opentime-accent); }
.cookie-option p { margin-bottom: 0; }
</style>
