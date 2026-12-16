// Use only contact details already made available to this viewer by the poll API.
export function getCalendarGuests(responses) {
  const guests = new Map()
  let missingCount = 0
  for (const response of Object.values(responses ?? {})) {
    const email = [response?.user?.email, response?.email]
      .map((value) => (typeof value === "string" ? value.trim() : ""))
      .find((value) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value))
    if (email) {
      const key = email.toLowerCase()
      if (!guests.has(key)) guests.set(key, email)
    } else {
      missingCount++
    }
  }
  return { emails: [...guests.values()], missingCount }
}

export function addCalendarDraftGuests(draftUrl, googleCalendar, emails) {
  if (!emails.length) return draftUrl
  const url = new URL(draftUrl)
  if (googleCalendar) {
    url.searchParams.delete("add")
    for (const email of emails) url.searchParams.append("add", email)
  } else {
    url.searchParams.set("to", emails.join(","))
  }
  return url.toString()
}