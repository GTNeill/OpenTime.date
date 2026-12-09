# timeful

## Project setup

```
npm install
```

### Compiles and hot-reloads for development

```
npm run serve
```

### Compiles and minifies for production

```
npm run build
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).

### Public pages and sitemap

Add or remove indexable pages in `src/router/publicPages.json` and update the
matching component in `src/router/index.js`. The Vue router and the generated
`sitemap.xml` use the same paths. Each build emits the sitemap for the canonical
origin `https://opentime.date`; redeploy to publish changes. Keep account and
utility routes and share links (`/e/`, `/s/`, `/g/`) out of the manifest.
