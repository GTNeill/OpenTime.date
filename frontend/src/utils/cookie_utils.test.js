import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { COOKIE_CONSENT_KEY, getCookieConsent, hasAnalyticsConsent, setCookieConsent } from "./cookie_utils"

beforeEach(() => {
  const storage = new Map()
  vi.stubGlobal("localStorage", {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  })
})

afterEach(() => vi.unstubAllGlobals())

describe("analytics preferences", () => {
  it("defaults to off even with old, malformed, or blocked preferences", () => {
    expect(hasAnalyticsConsent()).toBe(false)
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({ preferences: { analytics: true } }))
    expect(hasAnalyticsConsent()).toBe(false)
    localStorage.setItem(COOKIE_CONSENT_KEY, "{")
    expect(getCookieConsent()).toBeNull()
    vi.stubGlobal("localStorage", { getItem: () => { throw new Error("blocked") } })
    expect(hasAnalyticsConsent()).toBe(false)
  })

  it("saves only current options and requires a boolean opt-in", () => {
    setCookieConsent({ analytics: "true" })
    expect(hasAnalyticsConsent()).toBe(false)
    setCookieConsent({ analytics: true, necessary: false, oldOption: true })
    expect(getCookieConsent().preferences).toEqual({ necessary: true, analytics: true })
    expect(hasAnalyticsConsent()).toBe(true)
    setCookieConsent({ analytics: false })
    expect(hasAnalyticsConsent()).toBe(false)
  })

  it("reports a failed save", () => {
    vi.stubGlobal("localStorage", { setItem: () => { throw new Error("blocked") } })
    expect(setCookieConsent({ analytics: true })).toBeNull()
  })
})
