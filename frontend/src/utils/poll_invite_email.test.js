import { describe, expect, it } from "vitest"
import {
  buildPollInviteDraft,
  formatPollInviteClipboardText,
  formatPollInviteMailto,
} from "./poll_invite_email"

const shareUrl = "https://opentime.date/e/meeting-123"
const buildPollInviteEmail = (...args) =>
  formatPollInviteMailto(buildPollInviteDraft(...args))

describe("poll invitation", () => {
  it("creates a branded draft with a meeting link and no preset recipients", () => {
    const draft = new URL(buildPollInviteEmail("Team planning", shareUrl))
    expect(draft.protocol).toBe("mailto:")
    expect(draft.pathname).toBe("")
    expect([...draft.searchParams.keys()]).toEqual(["subject", "body"])
    expect(draft.searchParams.get("subject")).toBe(
      "OpenTime.date invitation: Team planning"
    )
    const body = draft.searchParams.get("body")
    expect(body).toContain("mark the times that work for you")
    expect(body).toContain("Desired meeting length: 1 hour")
    expect(body).toContain(`\r\n\r\n${shareUrl}\r\n\r\n`)
    expect(body).toContain("Sent using OpenTime.date")
  })

  it("includes the organizer's desired meeting length", () => {
    const draft = new URL(buildPollInviteEmail("Planning", shareUrl, "", 90))
    expect(draft.searchParams.get("body")).toContain(
      "Desired meeting length: 1 hour 30 minutes"
    )
  })

  it("encodes punctuation and non-ASCII text without injecting mail headers", () => {
    const name = "Café & tea? Bcc=someone@example.com\r\nFollow-up"
    const draft = new URL(buildPollInviteEmail(name, shareUrl))
    expect([...draft.searchParams.keys()]).toEqual(["subject", "body"])
    expect(draft.searchParams.get("subject")).toBe(
      "OpenTime.date invitation: Café & tea? Bcc=someone@example.com Follow-up"
    )
  })

  it.each([undefined, null, "", "  \r\n\t  "])(
    "leaves the draft unchanged when Purpose is blank (%s)",
    (purpose) => {
      expect(buildPollInviteEmail("Planning", shareUrl, purpose)).toBe(
        buildPollInviteEmail("Planning", shareUrl)
      )
      const draft = new URL(buildPollInviteEmail("Planning", shareUrl, purpose))
      expect(draft.searchParams.get("body")).not.toContain("Purpose:")
    }
  )

  it("adds a plain-text Purpose paragraph with encoded multiline content", () => {
    const draft = new URL(
      buildPollInviteEmail("Planning", shareUrl, "  Café & tea?\nSet next steps\r確認\r\nMeet at 2.  ")
    )
    expect(draft.pathname).toBe("")
    expect([...draft.searchParams.keys()]).toEqual(["subject", "body"])
    expect(draft.searchParams.get("body")).toContain(
      `${shareUrl}\r\n\r\nPurpose: Café & tea?\r\nSet next steps\r\n確認\r\nMeet at 2.\r\n\r\nThanks!`
    )
  })

  it("copies the same plain-text subject and body as the email draft", () => {
    const draft = buildPollInviteDraft("Café & tea", shareUrl, "Plan\nDecide", 90)
    const mailto = new URL(formatPollInviteMailto(draft))
    const { searchParams } = mailto
    expect(formatPollInviteClipboardText(draft)).toBe(
      `Subject: ${searchParams.get("subject")}\r\n\r\n${searchParams.get("body")}`
    )
  })
})
