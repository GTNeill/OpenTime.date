const DAY_MS = 24 * 60 * 60 * 1000

/** Present each occupied Sunday–Saturday week without adding poll dates. */
export function sundayWeekPages(days, daysPerPage, getLocalDate) {
  const weeks = new Map()
  days.forEach((day, pollDayIndex) => {
    const local = getLocalDate(day.dateObject)
    const weekday = local.getUTCDay()
    const weekStart =
      Date.UTC(
        local.getUTCFullYear(),
        local.getUTCMonth(),
        local.getUTCDate()
      ) -
      weekday * DAY_MS
    if (!weeks.has(weekStart)) weeks.set(weekStart, new Map())
    weeks.get(weekStart).set(weekday, { ...day, pollDayIndex })
  })

  const pages = []
  for (const [sunday, pollDays] of weeks) {
    const week = Array.from({ length: 7 }, (_, weekday) => {
      const day = pollDays.get(weekday)
      const localDate = new Date(sunday + weekday * DAY_MS)
      return { ...day, localDate, isConsecutive: true }
    })
    for (let i = 0; i < week.length; i += daysPerPage) {
      pages.push(week.slice(i, i + daysPerPage))
    }
  }
  return pages
}
