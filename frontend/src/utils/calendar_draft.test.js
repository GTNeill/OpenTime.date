import { describe, expect, it } from "vitest"
import { addCalendarDraftGuests, getCalendarGuests } from "./calendar_draft"

describe("calendar draft guests", () => {
  it("includes all respondents with an email, even if unavailable at the selected time", () => {
    expect(getCalendarGuests({
      ada: { user: { email: " ada+work@example.com " }, availability: [1] },
      bo: { email: "bo@example.com", availability: [] },
      duplicate: { user: { email: "Ada+work@EXAMPLE.COM" } },
      cam: { name: "Cam", user: { email: "" } },
    })).toEqual({ emails: ["ada+work@example.com", "bo@example.com"], missingCount: 1 })
  })

  it("does not guess missing addresses or allow one field to add multiple guests", () => {
    expect(getCalendarGuests({
      hidden: { user: { firstName: "hidden@example.com" } },
      multiple: { email: "a@example.com,b@example.com" },
      invalid: { email: "not an address" },
      empty: null,
    })).toEqual({ emails: [], missingCount: 4 })
  })

  it.each([[true, "add"], [false, "to"]])("sets the guest field for provider %s", (google, field) => {
    const draft = "https://example.com/compose?subject=Caf%C3%A9%20%26%20tea"
    const result = new URL(addCalendarDraftGuests(draft, google, ["ada+work@example.com", "bo@example.com"]))
    expect(result.searchParams.get("subject")).toBe("Café & tea")
    expect(result.searchParams.getAll(field)).toEqual(
      google ? ["ada+work@example.com", "bo@example.com"] : ["ada+work@example.com,bo@example.com"]
    )
    expect(addCalendarDraftGuests(draft, google, [])).toBe(draft)
  })
})