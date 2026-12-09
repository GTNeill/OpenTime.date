import { describe, expect, it } from "vitest"
import publicPages from "./publicPages.json"
import { buildSitemap } from "./sitemap.cjs"

describe("buildSitemap", () => {
  it("lists the same canonical paths as the public router manifest", () => {
    const xml = buildSitemap()
    expect(xml).toMatch(/^<\?xml version="1\.0" encoding="UTF-8"\?>/)
    expect(xml).toContain(
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    )
    expect(
      Array.from(
        xml.matchAll(/<url><loc>(.*?)<\/loc><\/url>/g),
        ([, loc]) => loc
      )
    ).toEqual(publicPages.map(({ path }) => `https://opentime.date${path}`))
  })

  it("escapes XML entities and percent-encodes non-ASCII URL characters", () => {
    expect(buildSitemap([{ path: "/café&more" }])).toContain(
      "<loc>https://opentime.date/caf%C3%A9&amp;more</loc>"
    )
  })

  it.each([
    "/e/sample",
    "/s/sample",
    "/g/sample",
    "/about/:id",
    "//example.com/about",
  ])("rejects a non-public or non-canonical path: %s", (path) =>
    expect(() => buildSitemap([{ path }])).toThrow(/static public page path/)
  )
})
