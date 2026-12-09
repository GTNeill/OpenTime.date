import { hasAnalyticsConsent } from "../utils/cookie_utils"

export function countGoatCounterPageView(route, previousRoute) {
  const endpoint = process.env.VUE_APP_GOATCOUNTER_ENDPOINT
  if (!endpoint || !route?.name || route.name === "auth" ||
      route.path === previousRoute?.path || !hasAnalyticsConsent()) return

  let url
  try {
    url = new URL(endpoint)
  } catch {
    return
  }
  if (url.protocol !== "https:" || url.pathname !== "/count" ||
      url.username || url.password || url.search || url.hash) return

  // Count by route name, never by the actual URL, title, or poll identifier.
  url.searchParams.set("p", `/${route.name}`)
  fetch(url, {
    mode: "no-cors",
    credentials: "omit",
    cache: "no-store",
    referrerPolicy: "no-referrer",
  }).catch(() => {})
}