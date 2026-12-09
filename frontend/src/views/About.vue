<template>
  <article class="opentime-about">
    <span class="opentime-about__eyebrow">About this instance</span>
    <h1>OpenTime.date</h1>
    <p class="opentime-about__intro">
      Find a time to meet without the back-and-forth. Create an availability
      poll, share a link, and see where everyone's schedules overlap.
    </p>
    <section aria-labelledby="credits-heading">
      <h2 id="credits-heading">Built on Timeful</h2>
      <p>
        OpenTime.date is an independently hosted and modified instance of
        <a href="https://github.com/schej-it/timeful.app">Timeful</a> (formerly
        Schej), the open-source scheduling app created by
        <a href="https://github.com/jonyTF">Jonathan Liu</a> and built with its
        contributors. The original project is available at
        <a href="https://timeful.app">timeful.app</a>.
      </p>
      <p>
        This version adds OpenTime.date branding and a dark theme, and retains
        the original
        <a href="https://github.com/GTNeill/timeful/blob/main/LICENSE"
          >GNU Affero General Public License v3.0</a
        >.
      </p>
      <ul>
        <li>
          <a href="https://github.com/GTNeill/timeful"
            >Source code for OpenTime.date</a
          >
        </li>
        <li>
          <a href="https://github.com/schej-it/timeful.app"
            >Original Timeful source code</a
          >
        </li>
      </ul>
    </section>
    <section aria-labelledby="maintainer-heading">
      <h2 id="maintainer-heading">Maintained by tech by George</h2>
      <p>
        George Neill maintains this independent OpenTime.date instance through
        tech by George.
      </p>
      <a class="opentime-about__maintainer-link" href="https://tech.gneill.net">
        Visit tech by George
      </a>
    </section>
    <section aria-labelledby="support-heading">
      <h2 id="support-heading">Support this instance</h2>
      <p>
        <a
          href="https://ko-fi.com/georgeneill"
          target="_blank"
          rel="noopener noreferrer"
          >Buy me a coffee on Ko-fi</a
        >
        to support the operation of OpenTime.date.
      </p>
    </section>
  </article>
</template>

<script>
export default {
  name: "About",
  metaInfo: { title: "About - OpenTime.date" },
}
</script>

<style scoped>
.opentime-about {
  max-width: 48rem;
  margin: auto;
  padding: clamp(40px, 8vw, 104px) 20px 56px;
}
.opentime-about__eyebrow {
  color: var(--opentime-accent);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.opentime-about h1 {
  font-size: clamp(2.4rem, 8vw, 4rem);
  font-weight: 700;
  letter-spacing: -0.06em;
}
.opentime-about h2 {
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 8px;
}
.opentime-about p,
.opentime-about li {
  color: var(--opentime-muted);
  line-height: 1.6;
}
.opentime-about__intro {
  font-size: 1.2rem;
}
.opentime-about section {
  border-top: 1px solid var(--opentime-border);
  margin-top: 28px;
  padding-top: 24px;
}
.opentime-about a {
  color: var(--opentime-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.opentime-about a.opentime-about__maintainer-link {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  padding: 0 16px;
  border: 1px solid var(--opentime-accent);
  border-radius: 6px;
  font-weight: 700;
  text-decoration: none;
}
.opentime-about__maintainer-link:hover {
  background: color-mix(in srgb, var(--opentime-accent) 12%, transparent);
}
.opentime-about__maintainer-link:focus-visible {
  outline: 2px solid var(--opentime-accent);
  outline-offset: 3px;
}
</style>
