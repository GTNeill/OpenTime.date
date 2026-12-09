const key = "opentime-theme"

export function getThemePreference() {
  try {
    return window.localStorage.getItem(key) === "dark"
  } catch {
    return false
  }
}

export function setThemePreference(dark) {
  try {
    window.localStorage.setItem(key, dark ? "dark" : "light")
  } catch {
    // The theme still works for this visit when persistent storage is blocked.
  }
}
