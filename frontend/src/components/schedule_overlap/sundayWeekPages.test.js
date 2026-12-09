import { describe, expect, it } from "vitest"
import { sundayWeekPages } from "./sundayWeekPages"

const day = (date) => ({ dateObject: new Date(date) })
const identity = (date) => date

describe("sundayWeekPages", () => {
  it("fills Sunday through Saturday without adding editable poll dates", () => {
    const days = [day("2026-12-14T09:00Z"), day("2026-12-18T09:00Z")]
    const [week] = sundayWeekPages(days, 7, identity)
    expect(week.map((d) => d.localDate.getUTCDay())).toEqual([
      0, 1, 2, 3, 4, 5, 6,
    ])
    expect(week.map((d) => d.pollDayIndex)).toEqual([
      undefined,
      0,
      undefined,
      undefined,
      undefined,
      1,
      undefined,
    ])
    expect(week[1].dateObject).toBe(days[0].dateObject)
    expect(days[0]).not.toHaveProperty("pollDayIndex")
  })

  it("starts a new week on Sunday and paginates within each week on phones", () => {
    const days = [day("2026-12-19T09:00Z"), day("2026-12-20T09:00Z")]
    const pages = sundayWeekPages(days, 3, identity)
    expect(pages.map((p) => p.length)).toEqual([3, 3, 1, 3, 3, 1])
    expect(pages[2][0].pollDayIndex).toBe(0)
    expect(pages[3][0].pollDayIndex).toBe(1)
  })

  it("assigns days to weeks using the displayed timezone", () => {
    const [week] = sundayWeekPages(
      [day("2026-12-13T02:00Z")],
      7,
      (date) => new Date(date.getTime() - 5 * 3600000)
    )
    expect(week[0].localDate.toISOString()).toBe("2026-12-06T00:00:00.000Z")
    expect(week[6].pollDayIndex).toBe(0)
  })

  it("shows Monday through Friday with original indices and skips weekend-only weeks", () => {
    const days = [
      day("2026-12-12T09:00Z"),
      day("2026-12-13T09:00Z"),
      day("2026-12-14T09:00Z"),
      day("2026-12-18T09:00Z"),
      day("2026-12-19T09:00Z"),
      day("2026-12-27T09:00Z"),
    ]
    const pages = sundayWeekPages(days, 3, identity, { workWeek: true })
    expect(pages.map((page) => page.map((d) => d.localDate.getUTCDay()))).toEqual([
      [1, 2, 3], [4, 5],
    ])
    expect(pages.flat().map((d) => d.pollDayIndex)).toEqual([
      2, undefined, undefined, undefined, 3,
    ])
  })

  it("excludes weekends in the displayed timezone and supports an empty work week", () => {
    const days = [day("2026-12-14T02:00Z")]
    const localDate = (date) => new Date(date.getTime() - 5 * 3600000)
    expect(sundayWeekPages(days, 7, localDate, { workWeek: true })).toEqual([])
    expect(sundayWeekPages(days, 7, identity, { workWeek: true })[0][0].pollDayIndex).toBe(0)
  })
})
