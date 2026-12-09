const { defineConfig } = require("@vue/cli-service")
const { buildSitemap } = require("./src/router/sitemap.cjs")

module.exports = defineConfig({
  transpileDependencies: ["vuetify"],
  configureWebpack: {
    plugins: [
      {
        apply(compiler) {
          const { Compilation, sources } = compiler.webpack
          compiler.hooks.thisCompilation.tap("Sitemap", (compilation) => {
            compilation.hooks.processAssets.tap(
              {
                name: "Sitemap",
                stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
              },
              () =>
                compilation.emitAsset(
                  "sitemap.xml",
                  new sources.RawSource(buildSitemap())
                )
            )
          })
        },
      },
    ],
  },
})
