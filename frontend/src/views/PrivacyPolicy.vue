<template>
  <article class="privacy-policy">
    <header>
      <p class="privacy-policy__eyebrow">OpenTime.date</p>
      <h1>Privacy Policy</h1>
      <p class="privacy-policy__intro">
        What OpenTime.date collects when you create or respond to a poll, connect
        a calendar, or use this site, and what you can control.
      </p>
    </header>

    <section aria-labelledby="privacy-scope">
      <h2 id="privacy-scope">Who this policy covers</h2>
      <p>
        This policy covers <router-link :to="{ name: 'about' }">OpenTime.date</router-link>,
        an independently operated instance of the open-source Timeful project.
        It does not cover the original Timeful site or services you open from a link here.
      </p>
    </section>

    <section aria-labelledby="privacy-collection">
      <h2 id="privacy-collection">Accounts, polls, and responses</h2>
      <ul>
        <li><strong>Account information.</strong> When you sign in, we use your
          email address and, where provided, your name and profile picture to
          identify your account. We store your preferences and the calendars
          you connect.</li>
        <li><strong>Scheduling information.</strong> We store what you submit,
          such as event titles, dates, locations, descriptions, selected times,
          and organizer settings. A guest response may contain a name,
          availability, and an email address. We also store email addresses
          entered for invitations or reminders.</li>
        <li><strong>Sharing.</strong> Treat a poll link as shareable, not as a
          password. People with the link can generally open the poll and see its
          details. What they can see about responses depends on the poll or
          group settings; organizers can see more than other participants.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-calendars">
      <h2 id="privacy-calendars">Connected calendars and contacts</h2>
      <p>
        Connecting a calendar is optional. With your permission, OpenTime.date
        uses calendar lists and event information (which can include titles and
        times) to show your schedule, find conflicts, and help you fill in
        availability. An availability group may show availability derived from
        calendars you enable for it. Saving availability to a poll shares that
        response according to the poll’s visibility settings.
      </p>
      <p>
        Google and Microsoft sign-in can supply your basic profile. The app
        can request read-only access to Google Calendar or Outlook Calendar.
        If you grant access to Google Contacts or your Google Workspace directory,
        we use it to suggest recipients you can choose for invitations and reminders.
        To continue scheduling in Google Calendar or Outlook, the app can pass
        event details to the provider you choose.
      </p>
      <p>
        To keep a calendar connected, OpenTime.date stores the authorization it
        needs to read it, such as provider tokens, an Apple account email and
        app-specific password, or the calendar feed URL you supply. Treat private
        calendar feed links like passwords.
      </p>
      <p>
        <strong>Google Limited Use.</strong> OpenTime.date’s use and transfer to
        any other app of information received from Google APIs will adhere to the
        <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>,
        including its Limited Use requirements. Google API data is not used for
        advertising or sent to our optional usage analytics providers.
      </p>
    </section>

    <section aria-labelledby="privacy-providers">
      <h2 id="privacy-providers">Email, hosting, and third-party resources</h2>
      <p>
        Hosting and database services process the information needed to run the
        site. Infrastructure may record technical information such as IP addresses
        and request logs. Email delivery services such as Listmonk, when configured,
        process recipient details and message content for sign-in codes, invitations,
        reminders, and notifications. Where configured, signing up or signing in
        can also add you to the site’s mailing list; use the unsubscribe link in
        a mailing to opt out. This does not stop messages needed to use the service.
      </p>
      <p>
        External fonts, icons, and widgets can make requests to their providers.
        Embedded help videos are served by YouTube. These providers and external
        sites you visit have their own privacy policies.
      </p>
    </section>

    <section aria-labelledby="privacy-cookies">
      <h2 id="privacy-cookies">Cookies and optional usage analytics</h2>
      <p>
        The session cookie keeps you signed in. Your browser may also remember
        your theme, some interface settings, recent events, and your analytics
        choice. Manage optional tracking in
        <router-link :to="{ name: 'cookie-settings' }">Cookie Preferences</router-link>.
        Analytics is off until you allow it in that browser.
      </p>
      <p>
        When configured and allowed, <a href="https://www.goatcounter.com/help/privacy">GoatCounter</a>
        counts page views by page type, such as “event” or “settings.” We do not
        send full URLs, poll identifiers, page titles, or referrers. The request
        does not send cookies or use analytics identifiers in your browser.
        GoatCounter receives your IP address and browser information as part of
        the connection; its hosted service says it does not store IP addresses
        or full browser user-agent strings.
      </p>
      <p>
        When configured and allowed, PostHog counts views and feature use using
        a randomly generated identifier held in browser memory. Requests go
        through <code>e.timeful.app</code>. The service may receive your IP address
        as part of the connection. The analytics event payloads do not include
        account profiles, calendar or contact data, poll contents, or full page URLs.
        If you send feature feedback through an analytics-enabled dialog, the text
        you submit goes with that event. The site may keep an opt-in analytics
        identifier with polls you create to count active organizers.
      </p>
      <p>
        For visits through a tracked poster link, opting in also allows an IP-based
        approximate location lookup with Geolocation DB. The site can report the
        page path and approximate location (if available) to the operator through
        Slack. Rejecting optional analytics stops these browser features; it does
        not stop normal server logs or counts based on records the service already
        stores. It does not delete data previously collected.
      </p>
    </section>

    <section aria-labelledby="privacy-controls">
      <h2 id="privacy-controls">Managing or deleting your information</h2>
      <ul>
        <li><strong>Disconnect a calendar</strong> in
          <router-link :to="{ name: 'settings' }">Settings</router-link>.
          You can also revoke OpenTime.date’s access with the calendar provider.
          Disconnecting does not undo availability you already shared.</li>
        <li><strong>Edit or remove poll data</strong> using the controls on the
          poll, where available. Share poll links only with the people you
          intend to invite.</li>
        <li><strong>Delete your account</strong> in Settings. This removes your
          account record and ends the current session. It does not automatically
          erase polls, past responses, copies held by recipients, or backups.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-contact">
      <h2 id="privacy-contact">Privacy questions or requests</h2>
      <p>
        Email the <a href="mailto:George@gneill.net">OpenTime.date project maintainer</a>
        at George@gneill.net. Do not send calendar credentials by email or post
        account details or private poll links in public GitHub issues.
      </p>
    </section>
  </article>
</template>

<script>
export default {
  name: "PrivacyPolicy",
  metaInfo: { title: "Privacy Policy - OpenTime.date" },
}
</script>

<style scoped>
.privacy-policy {
  max-width: 48rem;
  margin: 0 auto;
  padding: clamp(40px, 8vw, 96px) 20px 64px;
}
.privacy-policy .privacy-policy__eyebrow {
  color: var(--opentime-accent);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  margin-bottom: 8px;
  text-transform: uppercase;
}
.privacy-policy h1,
.privacy-policy h2 {
  color: var(--opentime-ink);
}
.privacy-policy h1 {
  font-size: clamp(2.5rem, 8vw, 4rem);
  font-weight: 700;
  letter-spacing: -0.055em;
  line-height: 1.08;
  margin-bottom: 14px;
}
.privacy-policy__intro { font-size: 1.15rem; }
.privacy-policy section {
  border-top: 1px solid var(--opentime-border);
  margin-top: 24px;
  padding-top: 22px;
}
.privacy-policy h2 { font-size: 1.35rem; font-weight: 700; margin-bottom: 8px; }
.privacy-policy p,
.privacy-policy li { color: var(--opentime-muted); line-height: 1.65; }
.privacy-policy li + li { margin-top: 8px; }
.privacy-policy ul { list-style: disc outside; }
.privacy-policy a {
  color: var(--opentime-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
