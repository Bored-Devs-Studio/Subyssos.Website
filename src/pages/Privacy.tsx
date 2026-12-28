import Legal from '../components/Legal'
import { usePageMeta } from '../hooks/usePageMeta'
import { PRIVACY_EFFECTIVE, PUBLISHER, SUPPORT_EMAIL } from '../site'
import '../styles/legal.css'

/**
 * The wording matches the app's Play data-safety declarations and the Google OAuth
 * consent screen (Drive appdata backup), so it must stay in sync with the app.
 */
export default function Privacy() {
  usePageMeta(
    'Privacy Policy · Subyssos',
    'Subyssos privacy policy: a local-first subscription manager that collects no personal data.',
  )

  return (
    <Legal
      title="Privacy Policy"
      effective={`Effective date: ${PRIVACY_EFFECTIVE}`}
      lede={
        <>
          <strong>Subyssos does not collect, transmit, or share any of your personal data.</strong>{' '}
          Your subscriptions, settings, and rates stay on your device, and we have no servers. The
          app makes network requests only for two optional features you trigger yourself: an
          exchange-rate refresh, and a backup to your own Google Drive.
        </>
      }
    >
      <p>
        Subyssos is a local-first subscription manager for Android, published by Bored Devs
        Studio. This policy explains what happens to your information when you use the app.
      </p>

      <h2>Information we collect</h2>
      <p>
        None. Subyssos has no user accounts, no sign-in, no analytics, and no backend of ours. The
        app can use the network only for two optional features (refreshing exchange rates and
        backing up to your own Google Drive, both described below), and those requests carry no
        personal information beyond what each feature needs to work.
      </p>

      <h2>Information stored on your device</h2>
      <p>To do its job, the app stores the following locally on your device only:</p>
      <ul>
        <li>
          The subscriptions you add: name, plan, amount, currency, billing period, dates,
          category, notes, and any alert or reminder settings.
        </li>
        <li>
          Your app preferences, for example reminder lead time, budget, display options, and the
          exchange rates you enter or fetch.
        </li>
      </ul>
      <p>
        This information is kept in the app's private storage (a local database and preferences).
        It is never uploaded to us or to anyone else.
      </p>

      <h2>Exchange-rate lookups (optional)</h2>
      <p>
        Subyssos is designed to work fully offline; everything above is computed on your device
        from the rates it has stored. The one feature that uses the network is the{' '}
        <strong>Update rates now</strong> button in Settings, which you choose to press. It
        requests the latest public reference rates from{' '}
        <a href="https://www.exchangerate-api.com/">open.er-api.com</a>, a keyless exchange-rate
        service, sending only the currency code you selected as your display currency (for
        example <span className="mono">EUR</span>).
      </p>
      <p>
        No account, device or advertising identifier, or content of your subscriptions is sent. As
        with any HTTPS request, the provider receives the technical information needed to serve
        the response, such as your IP address; we never receive, log, or store that. The rates it
        returns are saved only on your device. If you never press the button, the app makes no
        network requests.
      </p>

      <h2>Notifications</h2>
      <p>
        Renewal reminders are generated locally on your device using Android's WorkManager. No
        push notification service or server is involved.
      </p>

      <h2>Backups</h2>
      <p>
        <strong>Android's cloud device backup is switched off for this app.</strong> Your
        subscription data is never included in the backups Google makes of your device. When you
        set up a new phone, a direct device-to-device transfer can move the app's data from your
        old phone, which happens between your devices at your initiative and is not stored in the
        cloud by the app.
      </p>
      <p>
        The app also has its own backup feature, and it acts only when you ask it to:
      </p>
      <ul>
        <li>
          <strong>Export to a file</strong> writes a backup file to a location you pick with the
          system file picker. That file is yours; where it goes and who can reach it is under your
          control.
        </li>
        <li>
          <strong>Back up to Google Drive</strong> sends the backup file (your subscriptions,
          history, and settings) to a hidden, app-only folder in your{' '}
          <strong>own Google Drive</strong> over an encrypted connection. The backup stays in your
          Drive; we never receive or hold a copy of it. To show which account the backup belongs
          to, the app reads the email address of the Google account you chose. You can remove the
          app's access or delete the backup at any time from your Google Account's third-party
          access and Drive app-data settings.
        </li>
      </ul>
      <p>
        If you never use these features, the only possible network request remains the
        exchange-rate refresh described above.
      </p>

      <h2>Analytics, ads, and tracking</h2>
      <p>
        None. The app contains no analytics, advertising, crash-reporting, or tracking SDKs. The
        requests described above carry no analytics or tracking identifiers.
      </p>

      <h2>Third-party names and logos</h2>
      <p>
        The app shows service names and logos (for example Netflix, Spotify, or Greek providers)
        so you can identify your subscriptions. These names and logos are the property of their
        respective owners and are used for identification only. Their use does not imply any
        affiliation with, sponsorship by, or endorsement from those companies.
      </p>

      <h2>Payments</h2>
      <p>
        The app does not process payments and does not connect to your bank. It only tracks the
        amounts you enter yourself.
      </p>

      <h2>Children</h2>
      <p>
        Subyssos is not directed at children and does not knowingly collect any information from
        anyone, including children.
      </p>

      <h2>Deleting your data</h2>
      <p>You are in full control:</p>
      <ul>
        <li>Delete individual subscriptions in the app.</li>
        <li>
          Clear all app data via{' '}
          <span className="mono">Settings → Apps → Subyssos → Storage → Clear data</span>.
        </li>
        <li>
          Uninstall the app to remove all of its local data from your device.
        </li>
        <li>
          If you created a Google Drive backup, delete it from your Google Account's Drive
          app-data settings.
        </li>
      </ul>
      <p>Because we never receive your data, there is nothing for us to delete on our side.</p>

      <h2>Changes to this policy</h2>
      <p>
        If we make material changes, we will update this page and its effective date. Continued
        use of the app after a change means you accept the updated policy.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy or your privacy:{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <hr />
      <p className="legal-footer">
        <span className="mono">{PUBLISHER}</span>
      </p>
    </Legal>
  )
}
