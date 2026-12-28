// Template terms - review with legal counsel before relying on them.
import { Link } from 'react-router-dom'
import Legal from '../components/Legal'
import { usePageMeta } from '../hooks/usePageMeta'
import { SUPPORT_EMAIL, TERMS_EFFECTIVE } from '../site'
import '../styles/legal.css'

export default function Terms() {
  usePageMeta(
    'Terms of Service · Subyssos',
    'Terms of service for the Subyssos app and subyssos.com.',
  )

  return (
    <Legal title="Terms of Service" effective={`Effective date: ${TERMS_EFFECTIVE}`}>
      <h2>About these terms</h2>
      <p>
        These terms govern your use of the Subyssos Android app and the subyssos.com website,
        published by Bored Devs Studio ("we", "us"). By installing or using the app you accept
        them; if you don't agree, don't use the app.
      </p>

      <h2>The app</h2>
      <p>
        Subyssos is a local-first subscription manager: it stores the subscriptions you enter on
        your device and computes totals and reminders locally. It is a tracking tool only: it
        does not process payments and does not connect to your bank or any provider on your
        behalf.
      </p>

      <h2>Your data</h2>
      <p>
        The subscription data you enter is created and owned by you. It is stored only in the
        app's private storage on your device and is never uploaded to us (see the{' '}
        <Link to="/privacy">Privacy Policy</Link>). You are responsible for it, including backups
        you create with the app's export or Google Drive backup features.
      </p>

      <h2>License</h2>
      <p>
        The app is licensed, not sold. We grant you a limited, personal, non-exclusive,
        non-transferable, revocable license to install and use it on your devices. You may not
        copy, modify, distribute or resell it, or reverse-engineer it except where law permits.
      </p>
      <p>
        Service names and logos shown in the app belong to their respective owners and are used
        for identification only; their use implies no affiliation or endorsement.
      </p>

      <h2>Third-party services</h2>
      <p>
        The only optional third-party request is the exchange-rate lookup (open.er-api.com) that
        you trigger yourself. It is subject to that service's availability; we don't control it
        and can't guarantee its rates.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don't misuse the app or website, attempt to break their security, or use them unlawfully.
      </p>

      <h2>Availability and changes</h2>
      <p>
        We may update, add or remove features, and discontinue the app or site; app updates come
        through Google Play. We aim to keep your data exportable and movable in standard formats
        where technically possible.
      </p>

      <h2>Disclaimers</h2>
      <p>
        The app and site are provided "as is" and "as available", without warranties of any kind
        to the fullest extent permitted by law. We don't promise the app is error-free or always
        available.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, we're not liable for indirect or consequential
        damages, or lost profits or data, arising from your use of the app or site. Nothing in
        these terms limits liability that cannot be limited by law.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        If we make material changes we'll update this page and its effective date; continued use
        after a change means acceptance.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Greece, without regard to conflict-of-law rules.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <hr />
      <p className="legal-footer">
        See also our <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </Legal>
  )
}
