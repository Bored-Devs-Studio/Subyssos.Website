import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PlayBadge from '../components/PlayBadge'
import { AppIcon } from '../components/Logo'
import { CalendarMockup, HomeMockup, SubscriptionsMockup } from '../components/phones'
import { usePageMeta } from '../hooks/usePageMeta'
import netflix from '../assets/logos/netflix.webp'
import spotify from '../assets/logos/spotify.webp'
import youtubePremium from '../assets/logos/youtube_premium.webp'
import disneyPlus from '../assets/logos/disney_plus.webp'
import hboMax from '../assets/logos/hbo_max.webp'
import appleTvPlus from '../assets/logos/apple_tv_plus.webp'
import appleMusic from '../assets/logos/apple_music.webp'
import googleOne from '../assets/logos/google_one.webp'
import headspace from '../assets/logos/headspace.webp'
import strava from '../assets/logos/strava.webp'
import planetFitness from '../assets/logos/planet_fitness.webp'
import chatgpt from '../assets/logos/chatgpt.webp'
import notion from '../assets/logos/notion.webp'
import duolingo from '../assets/logos/duolingo.webp'
import '../styles/home.css'

const SERVICES: Array<{ src: string; name: string }> = [
  { src: netflix, name: 'Netflix' },
  { src: spotify, name: 'Spotify' },
  { src: youtubePremium, name: 'YouTube Premium' },
  { src: disneyPlus, name: 'Disney+' },
  { src: hboMax, name: 'HBO Max' },
  { src: appleTvPlus, name: 'Apple TV+' },
  { src: appleMusic, name: 'Apple Music' },
  { src: googleOne, name: 'Google One' },
  { src: headspace, name: 'Headspace' },
  { src: strava, name: 'Strava' },
  { src: planetFitness, name: 'Planet Fitness' },
  { src: chatgpt, name: 'ChatGPT' },
  { src: notion, name: 'Notion' },
  { src: duolingo, name: 'Duolingo' },
]

function featureIcon(paths: ReactNode) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  )
}

const FEATURES = [
  {
    title: 'Every subscription, one place',
    icon: featureIcon(
      <>
        <rect x="4" y="4" width="7.2" height="7.2" rx="2" />
        <rect x="12.8" y="4" width="7.2" height="7.2" rx="2" />
        <rect x="4" y="12.8" width="7.2" height="7.2" rx="2" />
        <rect x="12.8" y="12.8" width="7.2" height="7.2" rx="2" />
      </>,
    ),
    body: 'A catalog of 270+ global and Greek services with their logos and categories, plus custom names, plans, cycles, currencies and notes for anything else.',
  },
  {
    title: 'Reminders before charges',
    icon: featureIcon(
      <>
        <path d="M12 3.5a6.3 6.3 0 0 0-6.3 6.3v3.9L4 16.8a.8.8 0 0 0 .7 1.2h14.6a.8.8 0 0 0 .7-1.2l-1.7-3.1V9.8A6.3 6.3 0 0 0 12 3.5z" />
        <path d="M9.8 20.2a2.4 2.4 0 0 0 4.4 0" />
      </>,
    ),
    body: "A heads-up before every renewal, with a global default lead time and per-subscription overrides. No push servers: everything is scheduled locally.",
  },
  {
    title: 'True multi-currency',
    icon: featureIcon(
      <>
        <circle cx="12" cy="12" r="8.6" />
        <path d="M3.4 12h17.2" />
        <path d="M12 3.4c2.9 2.4 4.4 5.4 4.4 8.6s-1.5 6.2-4.4 8.6c-2.9-2.4-4.4-5.4-4.4-8.6s1.5-6.2 4.4-8.6z" />
      </>,
    ),
    body: 'Each subscription keeps its own currency; every total converts into your display currency. Rates live on your device, work offline, and refresh only when you ask.',
  },
  {
    title: 'Know where the money goes',
    icon: featureIcon(<path d="M4.5 20v-7M9.5 20V6.5M14.5 20v-10M19.5 20V8.5" />),
    body: 'Average monthly spend, a spend-depth chart, category breakdown, month-over-month change and the all-time paid figure, all projected from your real charge history.',
  },
  {
    title: 'A journal, not a snapshot',
    icon: featureIcon(
      <>
        <path d="M6.75 3.25h11.5a1 1 0 0 1 1 1v15.5a1 1 0 0 1-1 1H6.75" />
        <path d="M6.75 3.25a2.75 2.75 0 0 0-2.75 2.75v12a2.75 2.75 0 0 0 2.75 2.75" />
        <path d="M9.75 8h5.5M9.75 11.5h5.5" />
      </>,
    ),
    body: 'Trials, intro offers, price changes, cancellations and reactivations are all logged. Charges are derived from the schedule, so past spend stays accurate.',
  },
  {
    title: 'Private by design',
    icon: featureIcon(
      <>
        <path d="M12 3.25 19.5 6v5.3c0 4.7-3.1 8-7.5 9.8-4.4-1.8-7.5-5.1-7.5-9.8V6l7.5-2.75z" />
        <path d="m9.2 11.6 2.1 2.1 3.9-4.3" />
      </>,
    ),
    body: "No account, no ads, no analytics. Your data lives in the app's private storage on your device, and it leaves only when you back it up yourself.",
  },
  {
    title: 'Your data, portable',
    icon: featureIcon(
      <>
        <path d="M4 7.5c0-1.1 3.6-2.5 8-2.5s8 1.4 8 2.5v9c0 1.1-3.6 2.5-8 2.5s-8-1.4-8-2.5z" />
        <path d="M4 7.5c0 1.1 3.6 2.5 8 2.5s8-1.4 8-2.5M4 12c0 1.1 3.6 2.5 8 2.5s8-1.4 8-2.5" />
      </>,
    ),
    body: 'Back up to a hidden folder in your own Google Drive, or export a single file you control. Restore on any device. Always your choice, never automatic.',
  },
]

const STEPS = [
  {
    index: '01',
    title: 'Add your subscriptions',
    body: 'Pick from the catalog or add your own: name, price, currency, billing cycle, first charge date. Done in seconds.',
  },
  {
    index: '02',
    title: 'Get reminded',
    body: 'Choose when you want the heads-up, globally or per subscription, and see every renewal on the calendar.',
  },
  {
    index: '03',
    title: 'Take back control',
    body: 'Watch totals and categories, spot price hikes in your history, and cancel with the full context in hand.',
  },
]

const FAQ = [
  {
    q: 'Do I need an account?',
    a: 'No. Subyssos has no sign-in, no sync and no servers. Install it and start adding subscriptions.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes, completely. Even the exchange rates are stored locally. The optional network features are the rates refresh and the Google Drive backup in Settings, and both run only when you tap the button.',
  },
  {
    q: 'Which currencies are supported?',
    a: 'Ten currencies including EUR, USD, GBP and JPY. Every subscription keeps its own currency and all totals convert into your display currency; zero-decimal currencies like JPY and KRW stay decimal-free.',
  },
  {
    q: 'How do reminders work?',
    a: "Renewal reminders are local notifications scheduled with Android's WorkManager. Set a global default lead time, override it per subscription, or turn alerts off for any subscription.",
  },
  {
    q: 'Is my data uploaded anywhere?',
    a: "Not unless you ask it to. Your data stays in the app's private storage on your device. The optional rates lookup sends only a currency code, and the optional Google Drive backup puts the backup file in a hidden folder of your own Drive. No analytics, no tracking, and nothing ever reaches us.",
  },
  {
    q: 'How do I delete my data?',
    a: "Delete subscriptions in the app, clear the app's data from Android settings, or simply uninstall. If you made a Google Drive backup, delete it from your Google Account's Drive app-data settings.",
  },
]

export default function Home() {
  usePageMeta(
    'Subyssos · Never forget what you’re paying for',
    'A local-first Android subscription manager: every subscription, when it renews and how much it costs, with a reminder before each charge. No account, no cloud, no ads.',
  )

  return (
    <div className="home">
      {/* 1 - hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Local-first subscription manager for Android</p>
            <h1>Never forget what you’re paying for.</h1>
            <p className="hero-lede">
              See every subscription, when it renews and how much it costs, with a reminder
              before each charge. Your data stays on your device.
            </p>
            <div className="hero-cta">
              <PlayBadge />
              <Link className="btn outline" to="/#features">
                Explore features
              </Link>
            </div>
            <p className="hero-trust">
              <span>No account</span>
              <span>No cloud</span>
              <span>No ads</span>
              <span>Works offline</span>
            </p>
          </div>
          <div className="hero-visual">
            <div className="phone-scale hero-phone">
              <HomeMockup label="Hero app preview" />
            </div>
            <div className="float-chip float-chip-a">
              <span className="tile sm">
                <img src={netflix} alt="Netflix logo" />
              </span>
              <span className="float-chip-text">
                <b>Netflix Standard</b>
                <small>renews in 4 days</small>
              </span>
            </div>
            <div className="float-chip float-chip-b">
              <span className="float-chip-text">
                <b className="tnum">€78.96 / month</b>
                <small>6 active subscriptions</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2 - services strip */}
      <section className="page-section" id="services">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">The catalog</p>
            <h2>270+ services, out of the box</h2>
            <p>
              Pick Netflix, Spotify, your gym or your Greek TV provider, with logos and categories
              included. Anything missing? Add it under a custom name.
            </p>
          </div>
          <div className="services-strip">
            {SERVICES.map((s) => (
              <span key={s.name} className="tile">
                <img src={s.src} alt={`${s.name} logo`} />
              </span>
            ))}
          </div>
          <p className="services-note">…and 250+ more, or add your own</p>
        </div>
      </section>

      {/* 3 - features */}
      <section className="page-section" id="features">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Features</p>
            <h2>Everything your subscriptions are hiding</h2>
            <p>
              Subyssos keeps the whole picture (prices, cycles, history and reminders) in one
              calm, private place.
            </p>
          </div>
          <div className="features">
            {FEATURES.map((f) => (
              <article key={f.title} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4 - screens showcase */}
      <section className="page-section" id="screens">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">The app</p>
            <h2>Calm, dense, dark</h2>
            <p>A finance-grade interface tuned for one job: knowing what you pay.</p>
          </div>
          <div className="phone-row">
            <figure className="phone-shot">
              <div className="phone-scale">
                <HomeMockup label="Home screen preview" interactive={false} />
              </div>
              <figcaption>Totals, renewals and spend depth at a glance</figcaption>
            </figure>
            <figure className="phone-shot">
              <div className="phone-scale">
                <SubscriptionsMockup label="Subscriptions screen preview" interactive={false} />
              </div>
              <figcaption>Search, filter and group every plan</figcaption>
            </figure>
            <figure className="phone-shot">
              <div className="phone-scale">
                <CalendarMockup label="Calendar screen preview" interactive={false} />
              </div>
              <figcaption>See every charge, day by day</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5 - how it works */}
      <section className="page-section" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2>Three steps to never forgetting</h2>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <article key={s.index} className="step">
                <p className="step-index tnum">{s.index}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 - privacy callout */}
      <section className="page-section">
        <div className="container">
          <div className="privacy-callout">
            <div className="privacy-head">
              <svg
                viewBox="0 0 24 24"
                width="28"
                height="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3.25 19.5 6v5.3c0 4.7-3.1 8-7.5 9.8-4.4-1.8-7.5-5.1-7.5-9.8V6l7.5-2.75z" />
                <path d="m9.2 11.6 2.1 2.1 3.9-4.3" />
              </svg>
              <h2>Your data leaves your phone only when you ask.</h2>
            </div>
            <p>
              Subyssos collects nothing and shares nothing. There are no accounts, no analytics
              and no ads. The app makes network requests only when you trigger them: the optional
              exchange-rate refresh carries a currency code, and the optional Google Drive backup
              puts the backup file in a hidden folder of your own Drive.
            </p>
            <Link className="btn outline" to="/privacy">
              Read the privacy policy
            </Link>
          </div>
        </div>
      </section>

      {/* 7 - FAQ */}
      <section className="page-section" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2>Questions, answered</h2>
          </div>
          <div className="faq-list">
            {FAQ.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8 - final CTA */}
      <section className="cta">
        <div className="container">
          <AppIcon size={76} />
          <h2>Stop paying for what you forgot.</h2>
          <p>Subyssos is on Google Play: free to install, private by design.</p>
          <div className="cta-actions">
            <PlayBadge />
          </div>
        </div>
      </section>
    </div>
  )
}
