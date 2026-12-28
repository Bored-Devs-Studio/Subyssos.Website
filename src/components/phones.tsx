import type { ReactNode } from 'react'
import netflix from '../assets/logos/netflix.webp'
import spotify from '../assets/logos/spotify.webp'
import youtubePremium from '../assets/logos/youtube_premium.webp'
import planetFitness from '../assets/logos/planet_fitness.webp'
import strava from '../assets/logos/strava.webp'
import headspace from '../assets/logos/headspace.webp'
import '../styles/phones.css'

/* ============================================================
   Stylized in-app previews (marketing visuals). Each mockup
   wraps itself in <Phone> and is ready to drop into the page.
   ============================================================ */

type NavKey = 'home' | 'subs' | 'create' | 'calendar' | 'settings'

function navIcon(children: ReactNode) {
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
      {children}
    </svg>
  )
}

const NAV_ITEMS: Array<{ key: NavKey; label: string; icon: ReactNode }> = [
  {
    key: 'home',
    label: 'Home',
    icon: navIcon(
      <>
        <path d="M4.5 11.2 12 5l7.5 6.2" />
        <path d="M6.5 10V19a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-9" />
      </>,
    ),
  },
  {
    key: 'subs',
    label: 'Subs',
    icon: navIcon(
      <>
        <rect x="3.75" y="5.5" width="16.5" height="13" rx="3.5" />
        <path d="M8 10.75h8" />
      </>,
    ),
  },
  {
    key: 'create',
    label: 'Create',
    icon: navIcon(<path d="M12 5.5v13M5.5 12h13" />),
  },
  {
    key: 'calendar',
    label: 'Calendar',
    icon: navIcon(
      <>
        <rect x="3.75" y="5.75" width="16.5" height="14.75" rx="3.5" />
        <path d="M3.75 10.25h16.5" />
        <path d="M8.25 3.5v3.5M15.75 3.5v3.5" />
      </>,
    ),
  },
  {
    key: 'settings',
    label: 'Settings',
    icon: navIcon(
      <>
        <circle cx="12" cy="12" r="3.1" />
        <path d="M18.6 12h2.7M16.7 16.7l1.9 1.9M12 18.6v2.7M7.3 16.7l-1.9 1.9M5.4 12H2.7M7.3 7.3 5.4 5.4M12 5.4V2.7M16.7 7.3l1.9-1.9" />
      </>,
    ),
  },
]

/** Phone frame: bezel, status bar, scrollable content, bottom nav, gesture bar. */
export function Phone({ children, active }: { children?: ReactNode; active?: NavKey }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="phone-status">
          <span className="phone-time tnum">9:41</span>
          <span className="phone-camera" aria-hidden="true" />
          <span className="phone-status-icons" aria-hidden="true">
            <svg viewBox="0 0 15 12" width="15" height="12" fill="currentColor">
              <rect x="0" y="7.5" width="2.5" height="4.5" rx="0.9" />
              <rect x="4.2" y="5.5" width="2.5" height="6.5" rx="0.9" />
              <rect x="8.3" y="3.5" width="2.5" height="8.5" rx="0.9" />
              <rect x="12.5" y="1.5" width="2.5" height="10.5" rx="0.9" />
            </svg>
            <svg
              viewBox="0 0 15 12"
              width="15"
              height="12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <path d="M1.4 4.4a9.9 9.9 0 0 1 12.2 0" />
              <path d="M3.9 7.3a6.1 6.1 0 0 1 7.2 0" />
              <circle cx="7.5" cy="10.3" r="1.25" fill="currentColor" stroke="none" />
            </svg>
            <svg viewBox="0 0 21 12" width="21" height="12" fill="currentColor">
              <rect
                x="0.75"
                y="1"
                width="17"
                height="10"
                rx="3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <rect x="2.7" y="2.95" width="10.5" height="6.1" rx="1.5" />
              <rect x="19.1" y="4.1" width="2" height="3.8" rx="1" />
            </svg>
          </span>
        </div>
        <div className="phone-content">{children}</div>
        <nav className="phone-nav" aria-label="App sections">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              tabIndex={-1}
              className={`nav-item${active === item.key ? ' active' : ''}`}
            >
              <span className="nav-pill">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="phone-gesture" aria-hidden="true" />
      </div>
    </div>
  )
}

/** A subscription list row: logo tile, name + pill, sub line, amount + cycle. */
function MockRow({
  logo,
  logoAlt,
  name,
  pill,
  pillTone = 'ok',
  sub,
  amount,
  cycle,
}: {
  logo: string
  logoAlt: string
  name: string
  pill?: string
  pillTone?: 'ok' | 'warn'
  sub: string
  amount: string
  cycle: string
}) {
  return (
    <div className="mock-row">
      <span className="tile">
        <img src={logo} alt={logoAlt} />
      </span>
      <div className="row-body">
        <div className="row-top">
          <span className="row-name">{name}</span>
          {pill ? <span className={`pill ${pillTone}`}>{pill}</span> : null}
        </div>
        <p className="row-sub tnum">{sub}</p>
      </div>
      <div className="row-end tnum">
        <p className="row-amount">{amount}</p>
        <p className="row-cycle">{cycle}</p>
      </div>
    </div>
  )
}

/* ---------- Home ---------- */

const SPEND_MONTHS: Array<{
  month: string
  value: string
  height: number
  current?: boolean
}> = [
  { month: 'Oct', value: '€64', height: 68 },
  { month: 'Nov', value: '€64', height: 68 },
  { month: 'Dec', value: '€68', height: 72 },
  { month: 'Jan', value: '€68', height: 72 },
  { month: 'Feb', value: '€72', height: 77 },
  { month: 'Mar', value: '€78', height: 83 },
  { month: 'Apr', value: '€82', height: 87 },
  { month: 'May', value: '€94', height: 100, current: true },
]

export function HomeMockup() {
  return (
    <Phone active="home">
      <div className="total-card">
        <p className="total-label">Average monthly spend</p>
        <div className="total-main">
          <span className="total-amount tnum">€78.96</span>
          <span className="total-per">/ month</span>
        </div>
        <p className="total-foot tnum">
          <b>6</b> active · <b>+€8.00</b> vs Aug
        </p>
      </div>

      <div className="mock-section-head">
        <span className="mock-section-title">Coming up</span>
        <span className="mock-section-meta tnum">7 days</span>
      </div>
      <div className="mock-rows">
        <MockRow
          logo={netflix}
          logoAlt="Netflix logo"
          name="Netflix Standard"
          pill="in 4d"
          pillTone="warn"
          sub="Sep 17 · monthly"
          amount="€15.49"
          cycle="monthly"
        />
        <MockRow
          logo={spotify}
          logoAlt="Spotify logo"
          name="Spotify Premium"
          pill="in 6d"
          pillTone="warn"
          sub="Sep 19 · monthly"
          amount="€11.99"
          cycle="monthly"
        />
      </div>

      <div className="mock-section-head">
        <span className="mock-section-title">Spend depth</span>
        <span className="section-chips">
          <button type="button" className="chip" tabIndex={-1}>
            Weekly
          </button>
          <button type="button" className="chip active" tabIndex={-1}>
            Monthly
          </button>
          <button type="button" className="chip" tabIndex={-1}>
            Yearly
          </button>
        </span>
      </div>
      <div className="mock-card chart-card">
        <div className="chart-cols">
          {SPEND_MONTHS.map((m) => (
            <div key={m.month} className={`chart-col${m.current ? ' current' : ''}`}>
              <span className="chart-value tnum">{m.value}</span>
              <span className="chart-track">
                <span className="chart-bar" style={{ height: `${m.height}%` }} />
              </span>
              <span className="chart-month">{m.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mock-section-head">
        <span className="mock-section-title">By category</span>
      </div>
      <div className="mock-card donut-card">
        <div className="donut-wrap">
          <svg
            viewBox="0 0 100 100"
            role="img"
            aria-label="Spending by category: streaming 62%, fitness 38%"
          >
            <g transform="rotate(-90 50 50)">
              <circle cx="50" cy="50" r="41" fill="none" stroke="var(--surface-highest)" strokeWidth="13" />
              <circle
                cx="50"
                cy="50"
                r="41"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="13"
                strokeDasharray="159.8 97.8"
              />
              <circle
                cx="50"
                cy="50"
                r="41"
                fill="none"
                stroke="var(--cat-2)"
                strokeWidth="13"
                strokeDasharray="97.9 159.7"
                strokeDashoffset="-161.8"
              />
            </g>
          </svg>
          <div className="donut-center">
            <span className="donut-amount tnum">€66.46</span>
            <span className="donut-caption">Total</span>
          </div>
        </div>
        <div className="donut-legend">
          <div className="legend-row">
            <span className="legend-dot" style={{ background: 'var(--accent)' }} />
            <span className="legend-name">Streaming</span>
            <span className="legend-end tnum">
              <span className="legend-amount">€41.20</span>
              <span className="legend-sub">3 subs · 62%</span>
            </span>
          </div>
          <div className="legend-row">
            <span className="legend-dot" style={{ background: 'var(--cat-2)' }} />
            <span className="legend-name">Fitness</span>
            <span className="legend-end tnum">
              <span className="legend-amount">€25.26</span>
              <span className="legend-sub">1 sub · 38%</span>
            </span>
          </div>
        </div>
      </div>
    </Phone>
  )
}

/* ---------- Subscriptions ---------- */

export function SubscriptionsMockup() {
  return (
    <Phone active="subs">
      <div className="screen-head-row">
        <h3 className="screen-title">Subscriptions</h3>
      </div>

      <div className="search-pill">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-3.8-3.8" />
        </svg>
        <span className="search-text">Search subscriptions</span>
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M5 8h14M5 16h14" />
          <circle cx="10" cy="8" r="2.4" />
          <circle cx="15" cy="16" r="2.4" />
        </svg>
      </div>

      <div className="chip-row">
        <button type="button" className="chip active" tabIndex={-1}>
          All 6
        </button>
        <button type="button" className="chip" tabIndex={-1}>
          Active 5
        </button>
        <button type="button" className="chip" tabIndex={-1}>
          Cancelled 1
        </button>
      </div>

      <div className="group-label">
        <span className="group-name">Streaming · 2</span>
        <span className="group-sum tnum">€28.48</span>
      </div>
      <div className="mock-rows">
        <MockRow
          logo={netflix}
          logoAlt="Netflix logo"
          name="Netflix Standard"
          pill="Active"
          sub="Renews Sep 17 · monthly"
          amount="€15.49"
          cycle="monthly"
        />
        <MockRow
          logo={youtubePremium}
          logoAlt="YouTube Premium logo"
          name="YouTube Premium"
          pill="Active"
          sub="Renews Sep 24 · monthly"
          amount="€12.99"
          cycle="monthly"
        />
      </div>

      <div className="group-label">
        <span className="group-name">Music · 1</span>
        <span className="group-sum tnum">€11.99</span>
      </div>
      <div className="mock-rows">
        <MockRow
          logo={spotify}
          logoAlt="Spotify logo"
          name="Spotify Premium"
          pill="Active"
          sub="Renews Sep 19 · monthly"
          amount="€11.99"
          cycle="monthly"
        />
      </div>

      <div className="group-label">
        <span className="group-name">Fitness · 2</span>
        <span className="group-sum tnum">€29.15</span>
      </div>
      <div className="mock-rows">
        <MockRow
          logo={planetFitness}
          logoAlt="Planet Fitness logo"
          name="Planet Fitness"
          pill="in 7d"
          pillTone="warn"
          sub="Renews Sep 30 · monthly"
          amount="€24.99"
          cycle="monthly"
        />
        <MockRow
          logo={strava}
          logoAlt="Strava logo"
          name="Strava"
          pill="Active"
          sub="Renews Oct 3 · yearly"
          amount="€49.92"
          cycle="yearly"
        />
      </div>

      <div className="group-label">
        <span className="group-name">Wellness · 1</span>
        <span className="group-sum tnum">€5.99</span>
      </div>
      <div className="mock-rows">
        <MockRow
          logo={headspace}
          logoAlt="Headspace logo"
          name="Headspace"
          pill="Active"
          sub="Renews Oct 12 · monthly"
          amount="€5.99"
          cycle="monthly"
        />
      </div>
    </Phone>
  )
}

/* ---------- Calendar ---------- */

const CHARGES: Record<number, { amount: string; logo: string; logoAlt: string }> = {
  8: { amount: '€15.49', logo: netflix, logoAlt: 'Netflix logo' },
  12: { amount: '€11.99', logo: spotify, logoAlt: 'Spotify logo' },
  22: { amount: '€12.99', logo: youtubePremium, logoAlt: 'YouTube Premium logo' },
  27: { amount: '€5.99', logo: headspace, logoAlt: 'Headspace logo' },
}

const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export function CalendarMockup() {
  // September 2026 starts on a Tuesday → one leading blank in a Monday-first grid.
  const cells: Array<number | null> = [
    null,
    ...Array.from({ length: 30 }, (_, i) => i + 1),
    null,
    null,
    null,
    null,
  ]

  return (
    <Phone active="calendar">
      <div className="screen-head-row">
        <h3 className="screen-title">September</h3>
        <span className="screen-head-meta tnum">€94.00 this month</span>
      </div>

      <div className="cal-dow" aria-hidden="true">
        {DOW.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      <div className="cal-grid">
        {cells.map((day, i) => {
          if (day === null) {
            return <span key={i} className="cal-cell" aria-hidden="true" />
          }
          const charge = CHARGES[day]
          const isToday = day === 17
          return (
            <div key={i} className={`cal-cell${charge ? ' has-charge' : ''}${isToday ? ' today' : ''}`}>
              <span className="cal-day tnum">{day}</span>
              {charge ? (
                <>
                  <span className="cal-amount tnum">{charge.amount}</span>
                  <span className="tile xs">
                    <img src={charge.logo} alt={charge.logoAlt} />
                  </span>
                </>
              ) : isToday ? (
                <span className="cal-today-dot" aria-hidden="true" />
              ) : null}
            </div>
          )
        })}
      </div>

      <div className="day-card">
        <div className="day-card-head tnum">
          <span className="day-card-title">Tue, Sep 8</span>
          <span className="day-card-amount">€15.49</span>
        </div>
        <div className="mock-row">
          <span className="tile">
            <img src={netflix} alt="Netflix logo" />
          </span>
          <div className="row-body">
            <div className="row-top">
              <span className="row-name">Netflix Standard</span>
              <span className="pill ok">Renews today</span>
            </div>
            <p className="row-sub tnum">Standard · monthly</p>
          </div>
          <div className="row-end tnum">
            <p className="row-amount">€15.49</p>
          </div>
        </div>
      </div>
    </Phone>
  )
}
