import { describe, expect, it } from "vitest"
import { rankBestTimes } from "./best_times"

const minute = 60_000
const nine = Date.parse("2026-12-14T09:00:00Z")
const grid = (start, count, increment) =>
  Array.from({ length: count }, (_, i) => start + i * increment * minute)
const response = (availability = [], ifNeeded = []) => ({
  availability: new Set(availability),
  ifNeeded: new Set(ifNeeded),
})
const rank = (input = {}) =>
  rankBestTimes({
    gridWindows: [grid(nine, 6, 15)],
    slotMinutes: 15,
    ...input,
  })

const result = (startMs, minutes, firmCount, tentativeCount = 0) => ({
  startMs,
  endMs: startMs + minutes * minute,
  firmCount,
  tentativeCount,
  totalCount: firmCount + tentativeCount,
})

// 09:00–10:30 A, 09:00–10:00 B, 09:30–10:30 C. Each cell
// has multiple votes, but only A can attend the whole 90 minutes.
const rotatingCells = grid(nine, 6, 15)
const rotatingResponses = [
  response(rotatingCells),
  response(rotatingCells.slice(0, 4)),
  response(rotatingCells.slice(2)),
]

describe("rankBestTimes", () => {
  it("counts only respondents who cover the same whole meeting", () => {
    expect(
      rank({ meetingLengthMinutes: 90, responses: rotatingResponses })
    ).toEqual([result(nine, 90, 1)])
  })

  it("uses 60 minutes for legacy polls without a saved length", () => {
    for (const meetingLengthMinutes of [undefined, null]) {
      expect(
        rank({ meetingLengthMinutes, responses: rotatingResponses })[0]
      ).toEqual(result(nine, 60, 2))
    }
  })

  it("counts If needed once per person and missing coverage not at all", () => {
    const cells = rotatingCells
    expect(
      rank({
        meetingLengthMinutes: 90,
        responses: [
          response(cells, [cells[0]]), // firm mark takes precedence
          response(cells.slice(0, 4), cells.slice(4)),
          response([], cells),
          response(cells.filter((_, i) => i !== 2)),
          response(),
        ],
      })
    ).toEqual([result(nine, 90, 1, 2)])
  })

  it("covers the partial last cell without rounding the end", () => {
    const cells = grid(nine, 3, 30)
    expect(
      rank({
        gridWindows: [cells],
        slotMinutes: 30,
        meetingLengthMinutes: 45,
        responses: [response(cells.slice(0, 2)), response([cells[0]])],
      })
    ).toEqual([result(nine, 45, 1)])
  })

  it("does not extend beyond a poll window that ends mid-cell", () => {
    const cells = grid(nine, 2, 60)
    const input = {
      gridWindows: [cells],
      gridWindowEnds: [nine + 90 * minute],
      slotMinutes: 60,
      responses: [response(cells)],
    }
    expect(rank({ ...input, meetingLengthMinutes: 90 })).toEqual([
      result(nine, 90, 1),
    ])
    expect(rank({ ...input, meetingLengthMinutes: 91 })).toEqual([])
  })

  it("does not span a gap in the actual grid or join separate windows", () => {
    const [first, second, , fourth, fifth] = rotatingCells
    for (const gridWindows of [
      [[first, second, fourth, fifth]],
      [
        [first, second],
        [fourth, fifth],
      ],
      [
        [first, second],
        [rotatingCells[2], fourth],
      ],
    ]) {
      expect(
        rank({ gridWindows, responses: [response(rotatingCells)] })
      ).toEqual([])
    }
  })

  it("ranks by total, then firm, then earlier instant across dates", () => {
    const days = Array.from({ length: 4 }, (_, i) =>
      grid(nine + i * 1440 * minute, 4, 15)
    )
    expect(
      rank({
        gridWindows: [...days].reverse(),
        responses: [
          response(days.flat()),
          response([...days[1], ...days[3]], days[2]),
          response([], days[3]),
        ],
      })
    ).toEqual([
      result(days[3][0], 60, 2, 1),
      result(days[1][0], 60, 2),
      result(days[2][0], 60, 1, 1),
      result(days[0][0], 60, 1),
    ])
    const all = rank({
      gridWindows: [...days].reverse(),
      responses: [response(days.flat())],
    })
    expect(all.map(({ startMs }) => startMs)).toEqual(
      days.map(([start]) => start)
    )
  })

  it.each([
    [
      "spring-forward gap",
      "2026-03-08T01:30:00-05:00",
      "2026-03-08T03:30:00-04:00",
    ],
    [
      "fall-back repeated hour",
      "2026-11-01T01:30:00-04:00",
      "2026-11-01T01:30:00-05:00",
    ],
  ])("uses elapsed time across the %s", (_, start, end) => {
    const startMs = Date.parse(start)
    const cells = grid(startMs, 4, 15)
    const [best] = rank({ gridWindows: [cells], responses: [response(cells)] })
    expect(best).toEqual(result(startMs, 60, 1))
    expect(best.endMs).toBe(Date.parse(end))
  })

  it("limits overlapping alternatives without hiding a different date", () => {
    const today = grid(nine, 9, 15)
    const tomorrow = grid(nine + 1440 * minute, 4, 15)
    const input = {
      gridWindows: [today, tomorrow],
      responses: [response([...today, ...tomorrow])],
    }
    expect(rank({ ...input, limit: 3 })).toEqual([
      result(nine, 60, 1),
      result(today[3], 60, 1),
      result(tomorrow[0], 60, 1),
    ])
    expect(rank({ ...input, limit: 1 })).toEqual([result(nine, 60, 1)])
  })

  it("returns no recommendations for empty, zero-coverage or invalid grids", () => {
    expect(rank()).toEqual([])
    expect(rank({ responses: [response()] })).toEqual([])
    expect(rank({ slotMinutes: 0, responses: rotatingResponses })).toEqual([])
    expect(rank({ limit: 0, responses: rotatingResponses })).toEqual([])
    expect(rank({ gridWindows: [], responses: rotatingResponses })).toEqual([])
  })
})
