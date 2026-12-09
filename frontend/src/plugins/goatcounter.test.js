import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { setCookieConsent } from "../utils/cookie_utils"
import { countGoatCounterPageView } from "./goatcounter"

const endpoint = "https://metrics.example.org/count"
const route = { name: "event", path: "/e/private-id", fullPath: "/e/private-id?token=private" }

beforeEach(() => {
  const storage = new Map()
  vi.stubGlobal("localStorage", {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  })
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(undefined))
  vi.stubEnv("VUE_APP_GOATCOUNTER_ENDPOINT", endpoint)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe("GoatCounter page views", () => {
  it("requires opt-in and honors revocation", () => {
    countGoatCounterPageView(route)
    expect(fetch).not.toHaveBeenCalled()
    setCookieConsent({ analytics: true })
    countGoatCounterPageView(route)
    setCookieConsent({ analytics: false })
    countGoatCounterPageView(route)
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it("only sends the route category, without cookies or a referrer", () => {
    setCookieConsent({ analytics: true })
    countGoatCounterPageView(route)
    const [[url, options]] = fetch.mock.calls
    expect(url.href).toBe(`${endpoint}?p=%2Fevent`)
    expect(options).toMatchObject({ mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" })
  })

  it("ignores query-only changes and auth callbacks", () => {
    setCookieConsent({ analytics: true })
    countGoatCounterPageView(route, { ...route, fullPath: route.path })
    countGoatCounterPageView({ name: "auth", path: "/auth" })
    expect(fetch).not.toHaveBeenCalled()
    countGoatCounterPageView(route, { ...route, path: "/e/another" })
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it.each(["", "invalid", "http://metrics.example.org/count", `${endpoint}?extra=1`])("ignores unset or invalid endpoint %j", (value) => {
    setCookieConsent({ analytics: true })
    vi.stubEnv("VUE_APP_GOATCOUNTER_ENDPOINT", value)
    countGoatCounterPageView(route)
    expect(fetch).not.toHaveBeenCalled()
  })
})