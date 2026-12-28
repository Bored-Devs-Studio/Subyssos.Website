import { useRef, useState, type ReactNode } from 'react'
import netflix from '../assets/logos/netflix.webp'
import spotify from '../assets/logos/spotify.webp'
import youtubePremium from '../assets/logos/youtube_premium.webp'
import planetFitness from '../assets/logos/planet_fitness.webp'
import strava from '../assets/logos/strava.webp'
import headspace from '../assets/logos/headspace.webp'
import '../styles/phones.css'

/* ============================================================
   Interactive in-app previews (marketing visuals). Each mockup
   wraps a self-contained <Phone> app: the bottom nav switches
   between five screens, and the visible controls work. Every
   phone keeps its own state, so the hero and showcase previews
   never interfere with one another.
   ============================================================ */

type NavKey = 'home' | 'subs' | 'create' | 'calendar' | 'settings'
type PillTone = 'ok' | 'warn' | 'muted'
type SubStatus = 'active' | 'cancelled'
type Cycle = 'monthly' | 'yearly'
type SubGroupName = 'Streaming' | 'Music' | 'Fitness' | 'Wellness'

function euro(value: number) {
  return `€${value.toFixed(2)}`
}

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

/* ---------- shared data ---------- */

interface SubItem {
  id: string
  logo: string
  logoAlt: string
  name: string
  pill?: string
  pillTone?: PillTone
  sub: string
  amount: number
  cycle: Cycle
  status: SubStatus
  group: SubGroupName
  /** Monthly equivalent, used for group totals. */
  monthly: number
}

const DEFAULT_SUBS: SubItem[] = [
  {
    id: 'netflix',
    logo: netflix,
    logoAlt: 'Netflix logo',
    name: 'Netflix Standard',
    pill: 'Active',
    sub: 'Renews Sep 17 · monthly',
    amount: 15.49,
    cycle: 'monthly',
    status: 'active',
    group: 'Streaming',
    monthly: 15.49,
  },
  {
    id: 'youtube',
    logo: youtubePremium,
    logoAlt: 'YouTube Premium logo',
    name: 'YouTube Premium',
    pill: 'Active',
    sub: 'Renews Sep 24 · monthly',
    amount: 12.99,
    cycle: 'monthly',
    status: 'active',
    group: 'Streaming',
    monthly: 12.99,
  },
  {
    id: 'spotify',
    logo: spotify,
    logoAlt: 'Spotify logo',
    name: 'Spotify Premium',
    pill: 'Active',
    sub: 'Renews Sep 19 · monthly',
    amount: 11.99,
    cycle: 'monthly',
    status: 'active',
    group: 'Music',
    monthly: 11.99,
  },
  {
    id: 'planet-fitness',
    logo: planetFitness,
    logoAlt: 'Planet Fitness logo',
    name: 'Planet Fitness',
    pill: 'in 7d',
    pillTone: 'warn',
    sub: 'Renews Sep 30 · monthly',
    amount: 24.99,
    cycle: 'monthly',
    status: 'active',
    group: 'Fitness',
    monthly: 24.99,
  },
  {
    id: 'strava',
    logo: strava,
    logoAlt: 'Strava logo',
    name: 'Strava',
    pill: 'Cancelled',
    pillTone: 'muted',
    sub: 'Ended Sep 12 · yearly',
    amount: 49.92,
    cycle: 'yearly',
    status: 'cancelled',
    group: 'Fitness',
    monthly: 4.16,
  },
  {
    id: 'headspace',
    logo: headspace,
    logoAlt: 'Headspace logo',
    name: 'Headspace',
    pill: 'Active',
    sub: 'Renews Oct 12 · monthly',
    amount: 5.99,
    cycle: 'monthly',
    status: 'active',
    group: 'Wellness',
    monthly: 5.99,
  },
]

const GROUP_ORDER: SubGroupName[] = ['Streaming', 'Music', 'Fitness', 'Wellness']

interface CatalogService {
  id: string
  label: string
  name: string
  logo: string
  logoAlt: string
  group: SubGroupName
  monthly: number
  yearly: number
}

const CATALOG: CatalogService[] = [
  {
    id: 'netflix',
    label: 'Netflix',
    name: 'Netflix Standard',
    logo: netflix,
    logoAlt: 'Netflix logo',
    group: 'Streaming',
    monthly: 15.49,
    yearly: 154.9,
  },
  {
    id: 'spotify',
    label: 'Spotify',
    name: 'Spotify Premium',
    logo: spotify,
    logoAlt: 'Spotify logo',
    group: 'Music',
    monthly: 11.99,
    yearly: 119.9,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    name: 'YouTube Premium',
    logo: youtubePremium,
    logoAlt: 'YouTube Premium logo',
    group: 'Streaming',
    monthly: 12.99,
    yearly: 129.9,
  },
  {
    id: 'planet-fitness',
    label: 'Planet Fitness',
    name: 'Planet Fitness',
    logo: planetFitness,
    logoAlt: 'Planet Fitness logo',
    group: 'Fitness',
    monthly: 24.99,
    yearly: 249.9,
  },
  {
    id: 'strava',
    label: 'Strava',
    name: 'Strava',
    logo: strava,
    logoAlt: 'Strava logo',
    group: 'Fitness',
    monthly: 4.16,
    yearly: 49.92,
  },
  {
    id: 'headspace',
    label: 'Headspace',
    name: 'Headspace',
    logo: headspace,
    logoAlt: 'Headspace logo',
    group: 'Wellness',
    monthly: 5.99,
    yearly: 59.9,
  },
]

/* ---------- phone shell ---------- */

/** Phone frame: bezel, status bar, five swappable screens, bottom nav, gesture bar. */
function Phone({ initial = 'home', label = 'App preview' }: { initial?: NavKey; label?: string }) {
  const [screen, setScreen] = useState<NavKey>(initial)
  const [items, setItems] = useState<SubItem[]>(DEFAULT_SUBS)
  const [subsKey, setSubsKey] = useState(0)
  const contentRef = useRef<HTMLDivElement>(null)

  const goTo = (key: NavKey) => {
    setScreen(key)
    contentRef.current?.scrollTo({ top: 0 })
  }

  const addSubscription = (item: SubItem) => {
    setItems((current) => [...current, item])
    // Remount the list on a fresh filter so the new item is visible.
    setSubsKey((key) => key + 1)
    goTo('subs')
  }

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
        <div className="phone-content" ref={contentRef}>
          <div hidden={screen !== 'home'}>
            <HomeScreen />
          </div>
          <div hidden={screen !== 'subs'}>
            <SubscriptionsScreen key={subsKey} items={items} />
          </div>
          <div hidden={screen !== 'create'}>
            <CreateScreen onAdd={addSubscription} />
          </div>
          <div hidden={screen !== 'calendar'}>
            <CalendarScreen />
          </div>
          <div hidden={screen !== 'settings'}>
            <SettingsScreen />
          </div>
        </div>
        <nav className="phone-nav" aria-label={`${label} navigation`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => goTo(item.key)}
              aria-current={screen === item.key ? 'page' : undefined}
              className={`nav-item${screen === item.key ? ' active' : ''}`}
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
  pillTone?: PillTone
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

type SpendRange = 'weekly' | 'monthly' | 'yearly'

const SPEND_RANGES: Record<
  SpendRange,
  Array<{ label: string; value: string; height: number; current?: boolean }>
> = {
  weekly: [
    { label: 'W1', value: '€16', height: 67 },
    { label: 'W2', value: '€21', height: 88 },
    { label: 'W3', value: '€16', height: 67 },
    { label: 'W4', value: '€19', height: 79 },
    { label: 'W5', value: '€20', height: 83 },
    { label: 'W6', value: '€18', height: 75 },
    { label: 'W7', value: '€22', height: 92 },
    { label: 'W8', value: '€24', height: 100, current: true },
  ],
  monthly: [
    { label: 'Oct', value: '€64', height: 68 },
    { label: 'Nov', value: '€64', height: 68 },
    { label: 'Dec', value: '€68', height: 72 },
    { label: 'Jan', value: '€68', height: 72 },
    { label: 'Feb', value: '€72', height: 77 },
    { label: 'Mar', value: '€78', height: 83 },
    { label: 'Apr', value: '€82', height: 87 },
    { label: 'May', value: '€94', height: 100, current: true },
  ],
  yearly: [
    { label: '2019', value: '€12', height: 51 },
    { label: '2020', value: '€28', height: 62 },
    { label: '2021', value: '€35', height: 70 },
    { label: '2022', value: '€42', height: 77 },
    { label: '2023', value: '€56', height: 85 },
    { label: '2024', value: '€64', height: 91 },
    { label: '2025', value: '€74', height: 96 },
    { label: '2026', value: '€94', height: 100, current: true },
  ],
}

const SPEND_RANGE_OPTIONS: Array<{ key: SpendRange; label: string }> = [
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'yearly', label: 'Yearly' },
]

function HomeScreen() {
  const [range, setRange] = useState<SpendRange>('monthly')
  const months = SPEND_RANGES[range]

  return (
    <>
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
          {SPEND_RANGE_OPTIONS.map((option) => (
            <button
              key={option.key}
              type="button"
              className={`chip${range === option.key ? ' active' : ''}`}
              aria-pressed={range === option.key}
              onClick={() => setRange(option.key)}
            >
              {option.label}
            </button>
          ))}
        </span>
      </div>
      <div className="mock-card chart-card">
        <div className="chart-cols">
          {months.map((m) => (
            <div key={m.label} className={`chart-col${m.current ? ' current' : ''}`}>
              <span className="chart-value tnum">{m.value}</span>
              <span className="chart-track">
                <span className="chart-bar" style={{ height: `${m.height}%` }} />
              </span>
              <span className="chart-month">{m.label}</span>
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
    </>
  )
}

/* ---------- Subscriptions ---------- */

type SubFilter = 'all' | 'active' | 'cancelled'

const SUB_FILTERS: Array<{ key: SubFilter; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'cancelled', label: 'Cancelled' },
]

function SubscriptionsScreen({ items }: { items: SubItem[] }) {
  const [filter, setFilter] = useState<SubFilter>('all')
  const [query, setQuery] = useState('')

  const counts: Record<SubFilter, number> = {
    all: items.length,
    active: items.filter((item) => item.status === 'active').length,
    cancelled: items.filter((item) => item.status === 'cancelled').length,
  }

  const normalizedQuery = query.trim().toLowerCase()
  const visible = items.filter(
    (item) =>
      (filter === 'all' || item.status === filter) &&
      (!normalizedQuery || item.name.toLowerCase().includes(normalizedQuery)),
  )

  const groups = GROUP_ORDER.map((name) => ({
    name,
    items: visible.filter((item) => item.group === name),
  })).filter((group) => group.items.length > 0)

  return (
    <>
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
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search subscriptions"
          aria-label="Search subscriptions"
        />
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
        {SUB_FILTERS.map((option) => (
          <button
            key={option.key}
            type="button"
            className={`chip${filter === option.key ? ' active' : ''}`}
            aria-pressed={filter === option.key}
            onClick={() => setFilter(option.key)}
          >
            {option.label} {counts[option.key]}
          </button>
        ))}
      </div>

      {groups.length === 0 ? (
        <p className="empty-state">No subscriptions match.</p>
      ) : (
        groups.map((group) => {
          const groupTotal = group.items.reduce((total, item) => total + item.monthly, 0)
          return (
            <div key={group.name}>
              <div className="group-label">
                <span className="group-name">
                  {group.name} · {group.items.length}
                </span>
                <span className="group-sum tnum">{euro(groupTotal)}</span>
              </div>
              <div className="mock-rows">
                {group.items.map((item) => (
                  <MockRow
                    key={item.id}
                    logo={item.logo}
                    logoAlt={item.logoAlt}
                    name={item.name}
                    pill={item.pill}
                    pillTone={item.pillTone}
                    sub={item.sub}
                    amount={euro(item.amount)}
                    cycle={item.cycle}
                  />
                ))}
              </div>
            </div>
          )
        })
      )}
    </>
  )
}

/* ---------- Create ---------- */

function CreateScreen({ onAdd }: { onAdd: (item: SubItem) => void }) {
  const [serviceId, setServiceId] = useState(CATALOG[0].id)
  const [cycle, setCycle] = useState<Cycle>('monthly')
  const service = CATALOG.find((item) => item.id === serviceId) ?? CATALOG[0]
  const price = cycle === 'monthly' ? service.monthly : service.yearly

  const submit = () => {
    onAdd({
      id: `${service.id}-${Date.now()}`,
      logo: service.logo,
      logoAlt: service.logoAlt,
      name: service.name,
      pill: 'Active',
      pillTone: 'ok',
      sub: `Renews Oct 5 · ${cycle}`,
      amount: price,
      cycle,
      status: 'active',
      group: service.group,
      monthly: cycle === 'monthly' ? service.monthly : service.yearly / 12,
    })
    setServiceId(CATALOG[0].id)
    setCycle('monthly')
  }

  return (
    <>
      <div className="screen-head-row">
        <h3 className="screen-title">Add subscription</h3>
      </div>

      <p className="form-label">Choose a service</p>
      <div className="service-grid">
        {CATALOG.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`service-option${item.id === serviceId ? ' selected' : ''}`}
            aria-pressed={item.id === serviceId}
            aria-label={item.label}
            onClick={() => setServiceId(item.id)}
          >
            <span className="tile sm">
              <img src={item.logo} alt="" />
            </span>
            <span className="service-option-name">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mock-card create-card">
        <div className="create-preview">
          <span className="tile">
            <img src={service.logo} alt={service.logoAlt} />
          </span>
          <div className="row-body">
            <p className="row-name">{service.name}</p>
            <p className="row-sub tnum">
              {cycle === 'monthly' ? 'Billed monthly' : 'Billed yearly'}
            </p>
          </div>
          <div className="row-end tnum">
            <p className="row-amount">{euro(price)}</p>
            <p className="row-cycle">{cycle}</p>
          </div>
        </div>

        <div className="create-cycle">
          <span className="form-label">Billing cycle</span>
          <div className="chip-row">
            <button
              type="button"
              className={`chip${cycle === 'monthly' ? ' active' : ''}`}
              aria-pressed={cycle === 'monthly'}
              onClick={() => setCycle('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`chip${cycle === 'yearly' ? ' active' : ''}`}
              aria-pressed={cycle === 'yearly'}
              onClick={() => setCycle('yearly')}
            >
              Yearly
            </button>
          </div>
        </div>
      </div>

      <button type="button" className="phone-action" onClick={submit}>
        Add subscription
      </button>
    </>
  )
}

/* ---------- Calendar ---------- */

interface Charge {
  amount: number
  logo: string
  logoAlt: string
  name: string
  detail: string
}

const CHARGES: Record<number, Charge> = {
  8: {
    amount: 15.49,
    logo: netflix,
    logoAlt: 'Netflix logo',
    name: 'Netflix Standard',
    detail: 'Standard · monthly',
  },
  12: {
    amount: 11.99,
    logo: spotify,
    logoAlt: 'Spotify logo',
    name: 'Spotify Premium',
    detail: 'Premium · monthly',
  },
  22: {
    amount: 12.99,
    logo: youtubePremium,
    logoAlt: 'YouTube Premium logo',
    name: 'YouTube Premium',
    detail: 'Premium · monthly',
  },
  27: {
    amount: 5.99,
    logo: headspace,
    logoAlt: 'Headspace logo',
    name: 'Headspace',
    detail: 'Standard · monthly',
  },
}

const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const DOW_FULL = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DAY_KEY_OFFSETS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
}
const TODAY = 17

function CalendarScreen() {
  const [selectedDay, setSelectedDay] = useState(8)
  const dayRefs = useRef<Array<HTMLButtonElement | null>>([])
  // September 2026 starts on a Tuesday → one leading blank in a Monday-first grid.
  const cells: Array<number | null> = [
    null,
    ...Array.from({ length: 30 }, (_, i) => i + 1),
    null,
    null,
    null,
    null,
  ]

  const selectedCharge = CHARGES[selectedDay]
  // Sep 1, 2026 is a Tuesday (DOW_FULL[1]), so day N maps to N % 7.
  const selectedWeekday = DOW_FULL[selectedDay % 7]

  const moveDay = (day: number, offset: number) => {
    const next = day + offset
    if (next < 1 || next > 30) return
    setSelectedDay(next)
    requestAnimationFrame(() => dayRefs.current[next]?.focus())
  }
  const selectedPill =
    selectedDay < TODAY ? 'Paid' : selectedDay === TODAY ? 'Renews today' : 'Upcoming'
  const selectedTone: PillTone = selectedDay <= TODAY ? 'ok' : 'warn'

  return (
    <>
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
            return <span key={i} className="cal-cell blank" aria-hidden="true" />
          }
          const charge = CHARGES[day]
          const isToday = day === TODAY
          const isSelected = day === selectedDay
          return (
            <button
              key={i}
              ref={(el) => {
                dayRefs.current[day] = el
              }}
              type="button"
              tabIndex={isSelected ? 0 : -1}
              className={`cal-cell${charge ? ' has-charge' : ''}${isToday ? ' today' : ''}${
                isSelected ? ' selected' : ''
              }`}
              aria-pressed={isSelected}
              aria-label={`September ${day}${isToday ? ', today' : ''}${
                charge ? `, ${euro(charge.amount)} charge` : ', no charge'
              }`}
              onClick={() => setSelectedDay(day)}
              onKeyDown={(event) => {
                const offset = DAY_KEY_OFFSETS[event.key]
                if (offset === undefined) return
                event.preventDefault()
                moveDay(day, offset)
              }}
            >
              <span className="cal-day tnum">{day}</span>
              {charge ? (
                <>
                  <span className="cal-amount tnum">{euro(charge.amount)}</span>
                  <span className="tile xs">
                    <img src={charge.logo} alt="" />
                  </span>
                </>
              ) : isToday ? (
                <span className="cal-today-dot" aria-hidden="true" />
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="day-card">
        <div className="day-card-head tnum">
          <span className="day-card-title">
            {selectedWeekday}, Sep {selectedDay}
          </span>
          {selectedCharge ? (
            <span className="day-card-amount">{euro(selectedCharge.amount)}</span>
          ) : null}
        </div>
        {selectedCharge ? (
          <div className="mock-row">
            <span className="tile">
              <img src={selectedCharge.logo} alt={selectedCharge.logoAlt} />
            </span>
            <div className="row-body">
              <div className="row-top">
                <span className="row-name">{selectedCharge.name}</span>
                <span className={`pill ${selectedTone}`}>{selectedPill}</span>
              </div>
              <p className="row-sub tnum">{selectedCharge.detail}</p>
            </div>
            <div className="row-end tnum">
              <p className="row-amount">{euro(selectedCharge.amount)}</p>
            </div>
          </div>
        ) : (
          <p className="day-empty">No renewals this day.</p>
        )}
      </div>
    </>
  )
}

/* ---------- Settings ---------- */

function SettingsScreen() {
  const [reminders, setReminders] = useState(true)

  return (
    <>
      <div className="screen-head-row">
        <h3 className="screen-title">Settings</h3>
      </div>

      <div className="mock-card settings-card">
        <div className="setting-row">
          <div className="setting-copy">
            <span className="setting-name">Renewal reminders</span>
            <span className="setting-sub">Scheduled locally on your device</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={reminders}
            aria-label="Renewal reminders"
            className={`switch${reminders ? ' on' : ''}`}
            onClick={() => setReminders((value) => !value)}
          >
            <span className="switch-thumb" />
          </button>
        </div>
      </div>
    </>
  )
}

/* ============================================================
   Exported previews — each starts on its own screen, then can
   be explored with the in-phone navigation.
   ============================================================ */

export function HomeMockup({ label }: { label?: string }) {
  return <Phone initial="home" label={label} />
}

export function SubscriptionsMockup({ label }: { label?: string }) {
  return <Phone initial="subs" label={label} />
}

export function CalendarMockup({ label }: { label?: string }) {
  return <Phone initial="calendar" label={label} />
}
