import posthog from "posthog-js"
import { hasAnalyticsConsent } from "@/utils/cookie_utils"

// Keep URL, referral, and other automatically gathered properties out of
// usage events, along with arbitrary caller properties such as poll IDs.
function minimizeUsageEvent(payload) {
  if (!payload) return null
  const properties = {}
  const allowed = [
    "token",
    "distinct_id",
    "$session_id",
    "$lib",
    "$lib_version",
    "$process_person_profile",
    "$geoip_disable",
  ]
  for (const key of allowed) {
    if (payload.properties?.[key] !== undefined) {
      properties[key] = payload.properties[key]
    }
  }
  if (payload.event === "$pageview") properties.route = payload.properties?.route
  if (payload.event === "folder_usage_feedback_submitted") {
    properties.feedback = payload.properties?.feedback
  }
  const { event, uuid, timestamp } = payload
  return { event, uuid, timestamp, properties }
}

export default {
  install(Vue) {
    const key = process.env.VUE_APP_POSTHOG_API_KEY
    const client = key && hasAnalyticsConsent() && posthog.init(key, {
      api_host: "https://e.timeful.app",
      persistence: "memory",
      capture_pageview: false,
      capture_pageleave: false,
      save_campaign_params: false,
      save_referrer: false,
      autocapture: false,
      disable_session_recording: true,
      disable_surveys: true,
      disable_web_experiments: true,
      disable_external_dependency_loading: true,
      advanced_disable_decide: true,
      person_profiles: "never",
      ip: false,
      before_send: (event) => hasAnalyticsConsent() ? minimizeUsageEvent(event) : null,
    })

    // Existing event call sites can safely fire when tracking is unavailable.
    Vue.prototype.$posthog = {
      capture: (...args) => client ? client.capture(...args) : undefined,
      reset: () => client ? client.reset() : undefined,
      get_distinct_id: () => client && hasAnalyticsConsent() ? client.get_distinct_id() : undefined,
      enabled: Boolean(client),
    }
  },
}
