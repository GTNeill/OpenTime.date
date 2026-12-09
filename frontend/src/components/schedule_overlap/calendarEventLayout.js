/** Lay out a day's displayed blocks without changing availability data. */
export function layoutCalendarEvents(events) {
  const hourMs = 3600000
  const ordered = events
    .map((event) => {
      const start = Math.round(event.hoursOffset * hourMs)
      const end = start + Math.round(event.hoursLength * hourMs)
      return { event, start, end }
    })
    .sort((a, b) => a.start - b.start || b.end - a.end)

  const layout = []
  let groupStart = 0
  let laneEnds = []
  let groupEnd = -Infinity

  const finishGroup = () => {
    for (let i = groupStart; i < layout.length; i++) {
      layout[i].laneCount = laneEnds.length
    }
    groupStart = layout.length
  }

  for (const { event, start, end } of ordered) {
    if (start >= groupEnd) {
      finishGroup()
      laneEnds = []
    }
    const freeLane = laneEnds.findIndex((laneEnd) => laneEnd <= start)
    const lane = freeLane === -1 ? laneEnds.length : freeLane
    laneEnds[lane] = end
    groupEnd = Math.max(groupEnd, end)
    layout.push({ event, lane })
  }
  finishGroup()
  return layout
}
