export const COOKIE_CONSENT_KEY = "cookieConsent"
const CONSENT_VERSION = 2

export function getCookieConsent() {
  try {
    const consent = JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY))
    // Older settings defaulted to allowed and did not control tracking.
    // Require a fresh choice rather than treating those settings as opt-in.
    if (consent?.version !== CONSENT_VERSION) return null
    return consent
  } catch {
    return null
  }
}

export function setCookieConsent(preferences) {
  const consent = {
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    preferences: { necessary: true, analytics: preferences.analytics === true },
  }
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent))
    return consent
  } catch {
    return null
  }
}

export function hasAnalyticsConsent() {
  return getCookieConsent()?.preferences?.analytics === true
}
