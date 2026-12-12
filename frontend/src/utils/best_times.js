import {
  defaultMeetingLengthMinutes,
  isValidMeetingLength,
} from "./meeting_length"

const minuteMs = 60_000

/**
 * Rank starts for a specific-date timed range poll. The caller supplies each
 * poll window as an ordered array of grid-cell starts (Unix milliseconds),
 * optional exact window ends in the same order, and one entry per submitted response with availability/ifNeeded timestamp Sets.
 * Use the persisted meetingLengthMinutes, not the length of the poll window.
 * This helper has no viewer/authorization context; pass only organizer-visible data.
 */
export function rankBestTimes({
  gridWindows,
  gridWindowEnds,
  slotMinutes,
  meetingLengthMinutes,
  responses = [],
  limit = 5,
}) {
  if (
    !Number.isInteger(slotMinutes) ||
    slotMinutes <= 0 ||
    !Number.isInteger(limit) ||
    limit <= 0 ||
    !responses.length
  )
    return []

  const durationMs =
    minuteMs *
    (isValidMeetingLength(meetingLengthMinutes)
      ? meetingLengthMinutes
      : defaultMeetingLengthMinutes)
  const slotMs = slotMinutes * minuteMs
  const cellsRequired = Math.ceil(durationMs / slotMs)
  const candidates = []

  for (const [windowIndex, cells] of gridWindows.entries()) {
    const windowEnd = gridWindowEnds?.[windowIndex] ?? Infinity
    const startCount = cells.length - cellsRequired + 1
    if (startCount <= 0) continue
    const firmCounts = Array(startCount).fill(0)
    const tentativeCounts = Array(startCount).fill(0)

    // Count each person's contiguous streaks, rather than combining votes from
    // different people or rescanning all touched cells for every possible start.
    for (const { availability, ifNeeded } of responses) {
      let firmStreak = 0
      let usableStreak = 0
      for (let i = cells.length - 1; i >= 0; i--) {
        const start = cells[i]
        if (cells[i + 1] !== start + slotMs) {
          firmStreak = 0
          usableStreak = 0
        }
        if (availability?.has(start)) {
          firmStreak++
          usableStreak++
        } else {
          firmStreak = 0
          usableStreak = ifNeeded?.has(start) ? usableStreak + 1 : 0
        }
        if (firmStreak >= cellsRequired) firmCounts[i]++
        else if (usableStreak >= cellsRequired) tentativeCounts[i]++
      }
    }

    for (let i = 0; i < startCount; i++) {
      const firmCount = firmCounts[i]
      const tentativeCount = tentativeCounts[i]
      const totalCount = firmCount + tentativeCount
      const endMs = cells[i] + durationMs
      if (totalCount === 0 || endMs > windowEnd) continue
      candidates.push({
        startMs: cells[i],
        endMs,
        firmCount,
        tentativeCount,
        totalCount,
      })
    }
  }

  candidates.sort(
    (a, b) =>
      b.totalCount - a.totalCount ||
      b.firmCount - a.firmCount ||
      a.startMs - b.startMs
  )

  // All intervals are the same length: starts closer than (or equal to) half
  // that length overlap by at least half. Keep the better-ranked one.
  const distinct = []
  for (const candidate of candidates) {
    if (
      distinct.some(
        ({ startMs }) => Math.abs(startMs - candidate.startMs) <= durationMs / 2
      )
    ) {
      continue
    }
    distinct.push(candidate)
    if (distinct.length === limit) break
  }
  return distinct
}
