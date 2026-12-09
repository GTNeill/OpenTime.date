const publicPages = require("./publicPages.json")

const origin = "https://opentime.date"
const xmlEntities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
}

function buildSitemap(pages = publicPages) {
  const entries = pages.map(({ path }) => {
    const url = new URL(path, origin)
    if (
      !path.startsWith("/") ||
      url.origin !== origin ||
      /[:*?#]/.test(path) ||
      /^\/(e|s|g)(\/|$)/i.test(url.pathname)
    ) {
      throw new Error(`Sitemap requires a static public page path: ${path}`)
    }
    const loc = url.href.replace(/[&<>"']/g, (char) => xmlEntities[char])
    return `  <url><loc>${loc}</loc></url>`
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n")
}

module.exports = { buildSitemap }
