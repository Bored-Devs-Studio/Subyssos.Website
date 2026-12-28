import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PlayBadge from '../components/PlayBadge'
import { usePageMeta } from '../hooks/usePageMeta'
import { SUPPORT_EMAIL } from '../site'
import '../styles/legal.css'

/* ---------- inline stroke icons (accent, 22px) ---------- */

function BugIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="8" y="7" width="8" height="13" rx="4" />
      <path d="M9.5 7a2.5 2.5 0 0 1 5 0" />
      <path d="M9.5 4.5 8 3" />
      <path d="M14.5 4.5 16 3" />
      <path d="M8 10.5H5" />
      <path d="M8 14.5H4.5" />
      <path d="M8 18.5H5" />
      <path d="M16 10.5h3" />
      <path d="M16 14.5h3.5" />
      <path d="M16 18.5h3" />
    </svg>
  )
}

function BulbIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.3V17h6v-1.2c0-.9.4-1.7 1-2.3A6 6 0 0 0 12 3Z" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3 8.9 8.9 0 0 1-3.8-.8L3 21l1.9-5.2a8.3 8.3 0 0 1-.9-3.7 8.4 8.4 0 0 1 8.5-8.3h.5a8.4 8.4 0 0 1 8 8v.7Z" />
    </svg>
  )
}

/* ---------- one action card ---------- */

function ActionCard({ icon, title, text, href, label }: {
  icon: ReactNode
  title: string
  text: string
  href: string
  label: string
}) {
  return (
    <div className="action-card">
      <span className="action-icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      <a className="btn outline" href={href}>
        {label}
      </a>
    </div>
  )
}

/* ---------- page ---------- */

export default function Support() {
  usePageMeta(
    'Support · Subyssos',
    'Get help with Subyssos: report a bug, request a feature, or read the FAQ.',
  )

  const bugHref =
    'mailto:' +
    SUPPORT_EMAIL +
    '?subject=' +
    encodeURIComponent('[Subyssos] Bug report') +
    '&body=' +
    encodeURIComponent('App version (Settings → About):\nDevice:\nWhat happened:\n\n')

  const featureHref =
    'mailto:' +
    SUPPORT_EMAIL +
    '?subject=' +
    encodeURIComponent('[Subyssos] Feature request') +
    '&body=' +
    encodeURIComponent('My idea:\n\nWhy it helps:\n\n')

  const questionHref =
    'mailto:' + SUPPORT_EMAIL + '?subject=' + encodeURIComponent('[Subyssos] Question')

  return (
    <div className="support">
      <header className="support-head">
        <p className="eyebrow">Support</p>
        <h1>How can we help?</h1>
        <p>
          Subyssos is built by a small studio, and every report or idea lands directly with the
          people who write the code.
        </p>
      </header>

      <section aria-label="Contact options">
        <div className="support-actions">
          <ActionCard
            icon={<BugIcon />}
            title="Report a bug"
            text="Found something broken? Tell us what happened; the app version and device help us reproduce it fast."
            href={bugHref}
            label="Email us a bug"
          />
          <ActionCard
            icon={<BulbIcon />}
            title="Request a feature"
            text="Missing a service, a category, or a clever detail? Ideas from users shape the roadmap."
            href={featureHref}
            label="Suggest a feature"
          />
          <ActionCard
            icon={<ChatIcon />}
            title="General question"
            text="Anything about the app, your data, or this site? Ask away."
            href={questionHref}
            label="Ask anything"
          />
        </div>
        <p className="support-note">
          We read everything, though a small studio can't always reply instantly.
        </p>
      </section>

      <section aria-label="Frequently asked questions">
        <h2 className="faq-title">Frequently asked</h2>

        <details className="faq-item">
          <summary>My reminders aren't showing up</summary>
          <p>
            Check that notifications are allowed for Subyssos in Android settings, and that the
            subscription's alerts are enabled (they're on by default). Also check your reminder
            lead time: a renewal further away than the lead time won't remind yet.
          </p>
        </details>

        <details className="faq-item">
          <summary>Where is my data stored?</summary>
          <p>
            On your device, in the app's private storage. Nothing is uploaded unless you create a
            backup yourself, and that backup goes to a hidden folder of your own Google Drive. See
            the <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </details>

        <details className="faq-item">
          <summary>Can I move my data to a new phone?</summary>
          <p>
            Yes, three ways: back up to your Google Drive and restore on the new device, export a
            backup file and import it, or transfer your apps and data directly during Android's
            device setup.
          </p>
        </details>

        <details className="faq-item">
          <summary>How do I change the display currency?</summary>
          <p>
            <span className="mono">Settings → Exchange rates &amp; display currency</span>. Every
            subscription keeps its own currency; totals convert into your display currency using
            stored (and optionally refreshed) rates.
          </p>
        </details>

        <details className="faq-item">
          <summary>Can I track a service that isn't in the catalog?</summary>
          <p>Yes. Pick 'Other' and enter a custom name; it gets a generated monogram tile.</p>
        </details>

        <details className="faq-item">
          <summary>How do I delete my data?</summary>
          <p>
            Delete subscriptions in the app, clear the app's data from Android settings, or
            uninstall. If you made a Google Drive backup, delete it from your Google Account's
            Drive app-data settings.
          </p>
        </details>
      </section>

      <div className="support-app">
        <div className="support-app-text">
          <h3>New here?</h3>
          <p>Subyssos is free to install on Google Play. Private by design.</p>
        </div>
        <PlayBadge variant="pill" />
      </div>
    </div>
  )
}
