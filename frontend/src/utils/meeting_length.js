export const defaultMeetingLengthMinutes = 60
export const maxMeetingLengthMinutes = 1440

export function isValidMeetingLength(minutes) {
  return (
    Number.isInteger(minutes) && minutes >= 1 && minutes <= maxMeetingLengthMinutes
  )
}

export function formatMeetingLength(minutes = defaultMeetingLengthMinutes) {
  if (!isValidMeetingLength(minutes)) minutes = defaultMeetingLengthMinutes

  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60
  return [
    hours && `${hours} ${hours === 1 ? "hour" : "hours"}`,
    remaining && `${remaining} ${remaining === 1 ? "minute" : "minutes"}`,
  ]
    .filter(Boolean)
    .join(" ")
}
