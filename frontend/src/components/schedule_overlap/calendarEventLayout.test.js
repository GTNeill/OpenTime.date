import { describe, expect, it } from "vitest"
import { layoutCalendarEvents } from "./calendarEventLayout"

const block = (hoursOffset, hoursLength) => ({ hoursOffset, hoursLength })

describe("layoutCalendarEvents", () => {
  it("packs overlaps into separate lanes and gives independent blocks full width", () => {
    const first = block(0, 2)
    const nested = block(0, 0.25)
    const next = block(2, 1)
    expect(layoutCalendarEvents([next, nested, first])).toEqual([
      { event: first, lane: 0, laneCount: 2 },
      { event: nested, lane: 1, laneCount: 2 },
      { event: next, lane: 0, laneCount: 1 },
    ])
  })

  it("reuses freed lanes inside a connected run and uses its peak concurrency", () => {
    const events = [block(0, 2), block(1, 2), block(1.5, 0.5), block(2, 2)]
    const layout = layoutCalendarEvents(events)
    expect(layout.map(({ lane }) => lane)).toEqual([0, 1, 2, 0])
    expect(layout.every(({ laneCount }) => laneCount === 3)).toBe(true)
    expect(events[0]).toEqual(block(0, 2))
  })

  it("treats touching minute-scale intervals as adjacent", () => {
    const events = [block(7 / 60, 2 / 60), block(9 / 60, 2 / 60)]
    expect(
      layoutCalendarEvents(events).map(({ laneCount }) => laneCount)
    ).toEqual([1, 1])
    expect(layoutCalendarEvents([])).toEqual([])
  })
})
