import { describe, expect, it } from "vitest"
import { formatMeetingLength, isValidMeetingLength } from "./meeting_length"

describe("meeting length", () => {
  it.each([
    [undefined, "1 hour"],
    [null, "1 hour"],
    [1, "1 minute"],
    [45, "45 minutes"],
    [60, "1 hour"],
    [61, "1 hour 1 minute"],
    [90, "1 hour 30 minutes"],
    [120, "2 hours"],
    [1440, "24 hours"],
  ])("formats a meeting length of %s minutes as %s", (minutes, label) => {
    expect(formatMeetingLength(minutes)).toBe(label)
  })

  it.each(["", "60", 0, -1, 30.5, 1441])("rejects %s", (minutes) => {
    expect(isValidMeetingLength(minutes)).toBe(false)
  })
})
