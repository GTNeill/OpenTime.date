<template>
  <article class="legal-page">
    <header>
      <p class="legal-page__eyebrow">OpenTime.date</p>
      <h1>Terms of Use</h1>
      <p class="legal-page__intro">
        These terms apply when you visit OpenTime.date, create or respond to a
        poll, or connect a calendar. By using the site, you agree to these terms.
      </p>
    </header>

    <section aria-labelledby="terms-service">
      <h2 id="terms-service">About the service</h2>
      <p>
        <router-link :to="{ name: 'about' }">OpenTime.date</router-link> is an
        independently operated scheduling service built on Timeful. These terms
        cover the hosted OpenTime.date service. They do not change your rights
        under the
        <a href="https://github.com/GTNeill/OpenTime.date/blob/main/LICENSE"
          >GNU Affero General Public License v3.0</a
        > for the open-source software.
      </p>
    </section>

    <section aria-labelledby="terms-sharing">
      <h2 id="terms-sharing">Your account, polls, and responses</h2>
      <p>
        Keep your sign-in information secure. Share poll links only with the people
        you intend to invite, and remember that recipients can forward them.
        Depending on the poll settings, people with the link may be able to see
        poll details and responses. Only submit information you have permission
        to share, including other people’s email addresses or calendar details.
      </p>
      <p>
        You keep any rights you have in what you submit. You allow OpenTime.date
        to store, display, and share it as needed to provide the scheduling
        features you use. See the
        <router-link :to="{ name: 'privacy-policy' }">Privacy Policy</router-link>
        for how we handle your information and what you can control.
      </p>
    </section>

    <section aria-labelledby="terms-acceptable-use">
      <h2 id="terms-acceptable-use">Acceptable use</h2>
      <p>
        Don’t use the service to send spam, harass or impersonate anyone, distribute
        harmful or unlawful content, or access accounts or information without
        permission. Don’t disrupt the site or bypass limits or access controls.
        We may remove content or restrict access to address abuse or protect the service.
      </p>
    </section>

    <section aria-labelledby="terms-calendar">
      <h2 id="terms-calendar">Calendars and other services</h2>
      <p>
        Connected calendars and external sites are subject to their own terms.
        OpenTime.date helps you compare availability, but it does not guarantee
        that a time is still free or that an invitation was sent or received.
        Check the date, time zone, and guests in your calendar before sending
        an invitation.
      </p>
    </section>

    <section aria-labelledby="terms-availability">
      <h2 id="terms-availability">Service availability and limits</h2>
      <p>
        The service is provided as is and as available. To the extent permitted
        by law, we make no warranties about availability, accuracy, or fitness
        for a particular purpose and are not liable for indirect or consequential
        losses arising from use of the service. Nothing in these terms limits
        rights or remedies that cannot be excluded under applicable law.
      </p>
    </section>

    <section aria-labelledby="terms-contact">
      <h2 id="terms-contact">Changes and contact</h2>
      <p>
        We may update these terms and will post the current version on this page.
        For questions or to report misuse, email
        <a href="mailto:George@gneill.net">George@gneill.net</a>.
      </p>
    </section>
  </article>
</template>

<script>
export default {
  name: "TermsOfUse",
  metaInfo: { title: "Terms of Use - OpenTime.date" },
}
</script>

<style scoped src="./legal-page.css"></style>
