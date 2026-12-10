import { formatMeetingLength } from "./meeting_length"

export function buildPollInviteDraft(
  eventName,
  shareUrl,
  purpose,
  meetingLengthMinutes
) {
  const name = eventName.replace(/\s+/g, " ").trim() || "our meeting"
  const purposeText = purpose?.trim().replace(/\r\n|\r|\n/g, "\r\n")
  const subject = `OpenTime.date invitation: ${name}`
  const body = [
    "Hi,",
    "",
    `I'm using OpenTime.date to find a time for ${name}. Please open the link below and mark the times that work for you.`,
    "",
    `Desired meeting length: ${formatMeetingLength(meetingLengthMinutes)}`,
    "",
    shareUrl,
    "",
    ...(purposeText ? [`Purpose: ${purposeText}`, ""] : []),
    "Thanks!",
    "",
    "Sent using OpenTime.date",
  ].join("\r\n")

  return { subject, body }
}

export function formatPollInviteMailto({ subject, body }) {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function formatPollInviteClipboardText({ subject, body }) {
  return `Subject: ${subject}\r\n\r\n${body}`
}
