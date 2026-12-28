import { useRef, useState, type FocusEvent, type ReactNode } from 'react'
import netflix from '../assets/logos/netflix.webp'
import spotify from '../assets/logos/spotify.webp'
import youtubePremium from '../assets/logos/youtube_premium.webp'
import disneyPlus from '../assets/logos/disney_plus.webp'
import hboMax from '../assets/logos/hbo_max.webp'
import appleTvPlus from '../assets/logos/apple_tv_plus.webp'
import appleMusic from '../assets/logos/apple_music.webp'
import googleOne from '../assets/logos/google_one.webp'
import planetFitness from '../assets/logos/planet_fitness.webp'
import strava from '../assets/logos/strava.webp'
import headspace from '../assets/logos/headspace.webp'
import chatgpt from '../assets/logos/chatgpt.webp'
import '../styles/phones.css'

/* ============================================================
   In-app previews (marketing visuals). Each mockup wraps a
   self-contained <Phone> app. Only the hero phone is interactive;
   the showcase phones are inert and stay locked on their screen.
   The Create flow mirrors CreateSubscriptionScreen.kt: a
   full-screen route (no bottom nav) with its own top bar.
   ============================================================ */

type NavKey = 'home' | 'subs' | 'create' | 'calendar' | 'settings'
type PillTone = 'ok' | 'warn' | 'muted'
type SubStatus = 'active' | 'cancelled'
type Cycle = 'weekly' | 'monthly' | 'yearly'

function euro(value: number) {
  return `€${value.toFixed(2)}`
}

function formatAmount(value: number, symbol = '€') {
  return `${symbol}${value.toFixed(2)}`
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
  serviceId: string
  logo: string
  logoAlt: string
  name: string
  pill?: string
  pillTone?: PillTone
  sub: string
  amount: number
  symbol?: string
  cycle: Cycle
  status: SubStatus
  group: string
  /** Monthly equivalent, used for group totals. */
  monthly: number
}

const DEFAULT_SUBS: SubItem[] = [
  {
    id: 'netflix',
    serviceId: 'netflix',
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
    serviceId: 'youtube',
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
    serviceId: 'spotify',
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
    serviceId: 'planet-fitness',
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
    serviceId: 'strava',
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
    serviceId: 'headspace',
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

const GROUP_ORDER = ['Streaming', 'Music', 'Fitness', 'Wellness']

interface CatalogService {
  id: string
  label: string
  logo: string
  logoAlt: string
  category: string
  defaultPlan: string
  defaultPrice: number
}

const CATALOG: CatalogService[] = [
  {
    id: 'disney-plus',
    label: 'Disney+',
    logo: disneyPlus,
    logoAlt: 'Disney+ logo',
    category: 'Streaming',
    defaultPlan: 'Standard',
    defaultPrice: 9.99,
  },
  {
    id: 'netflix',
    label: 'Netflix',
    logo: netflix,
    logoAlt: 'Netflix logo',
    category: 'Streaming',
    defaultPlan: 'Standard',
    defaultPrice: 15.49,
  },
  {
    id: 'spotify',
    label: 'Spotify',
    logo: spotify,
    logoAlt: 'Spotify logo',
    category: 'Music',
    defaultPlan: 'Premium',
    defaultPrice: 11.99,
  },
  {
    id: 'youtube',
    label: 'YouTube Premium',
    logo: youtubePremium,
    logoAlt: 'YouTube Premium logo',
    category: 'Streaming',
    defaultPlan: 'Premium',
    defaultPrice: 12.99,
  },
  {
    id: 'hbo-max',
    label: 'HBO Max',
    logo: hboMax,
    logoAlt: 'HBO Max logo',
    category: 'Streaming',
    defaultPlan: 'Standard',
    defaultPrice: 9.99,
  },
  {
    id: 'apple-tv-plus',
    label: 'Apple TV+',
    logo: appleTvPlus,
    logoAlt: 'Apple TV+ logo',
    category: 'Streaming',
    defaultPlan: 'Standard',
    defaultPrice: 9.99,
  },
  {
    id: 'apple-music',
    label: 'Apple Music',
    logo: appleMusic,
    logoAlt: 'Apple Music logo',
    category: 'Music',
    defaultPlan: 'Individual',
    defaultPrice: 10.99,
  },
  {
    id: 'google-one',
    label: 'Google One',
    logo: googleOne,
    logoAlt: 'Google One logo',
    category: 'Cloud storage',
    defaultPlan: 'Basic',
    defaultPrice: 1.99,
  },
  {
    id: 'chatgpt',
    label: 'ChatGPT',
    logo: chatgpt,
    logoAlt: 'ChatGPT logo',
    category: 'AI',
    defaultPlan: 'Plus',
    defaultPrice: 20,
  },
  {
    id: 'planet-fitness',
    label: 'Planet Fitness',
    logo: planetFitness,
    logoAlt: 'Planet Fitness logo',
    category: 'Fitness',
    defaultPlan: 'Classic',
    defaultPrice: 24.99,
  },
  {
    id: 'strava',
    label: 'Strava',
    logo: strava,
    logoAlt: 'Strava logo',
    category: 'Fitness',
    defaultPlan: 'Subscription',
    defaultPrice: 4.16,
  },
  {
    id: 'headspace',
    label: 'Headspace',
    logo: headspace,
    logoAlt: 'Headspace logo',
    category: 'Health',
    defaultPlan: 'Monthly',
    defaultPrice: 5.99,
  },
]

const CURRENCIES: Array<{ code: string; symbol: string; name: string; rateToEur: number }> = [
  { code: 'EUR', symbol: '€', name: 'Euro', rateToEur: 1 },
  { code: 'USD', symbol: '$', name: 'US Dollar', rateToEur: 0.92 },
  { code: 'GBP', symbol: '£', name: 'British Pound', rateToEur: 1.17 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rateToEur: 0.006 },
  { code: 'CNY', symbol: 'CN¥', name: 'Chinese Yuan', rateToEur: 0.13 },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rateToEur: 0.011 },
  { code: 'RUB', symbol: '₽', name: 'Russian Ruble', rateToEur: 0.011 },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', rateToEur: 0.0007 },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira', rateToEur: 0.03 },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', rateToEur: 0.18 },
]

const PAYMENT_METHODS = [
  'Card',
  'PayPal',
  'Apple Pay',
  'Google Pay',
  'App store',
  'Bank account',
  'Carrier',
  'Cash',
  'Other',
]

const CATEGORIES = [
  'Streaming',
  'Pay TV',
  'Fitness',
  'Music',
  'Gaming',
  'AI',
  'Software',
  'Cloud storage',
  'News',
  'Reading',
  'Education',
  'Productivity',
  'Shopping',
  'Food',
  'Travel',
  'Utilities',
  'Insurance',
  'Health',
  'Other',
  'Security',
  'Finance',
  'Dating',
  'Creator',
  'Mobility',
  'Hosting',
  'Pets',
  'Home',
  'Social',
  'Photo & video',
  'Business',
  'Sports',
  'Developer',
]

/* ---------- phone shell ---------- */

/** Phone frame: bezel, status bar, five swappable screens, bottom nav, gesture bar. */
function Phone({
  initial = 'home',
  label = 'App preview',
  interactive = true,
}: {
  initial?: NavKey
  label?: string
  interactive?: boolean
}) {
  const [screen, setScreen] = useState<NavKey>(initial)
  const [items, setItems] = useState<SubItem[]>(DEFAULT_SUBS)
  const [subsKey, setSubsKey] = useState(0)
  const [createKey, setCreateKey] = useState(0)
  const previousScreenRef = useRef<NavKey>(initial)
  const contentRef = useRef<HTMLDivElement>(null)

  const goTo = (key: NavKey) => {
    if (key === 'create') {
      if (screen !== 'create') previousScreenRef.current = screen
      setCreateKey((value) => value + 1)
    }
    setScreen(key)
    contentRef.current?.scrollTo({ top: 0 })
  }

  const closeCreate = () => {
    const previous = previousScreenRef.current
    setScreen(previous === 'create' ? 'home' : previous)
    contentRef.current?.scrollTo({ top: 0 })
  }

  const addSubscription = (item: SubItem) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.serviceId === item.serviceId)
      if (existing) {
        return current.map((entry) =>
          entry.serviceId === item.serviceId ? { ...entry, ...item, id: entry.id } : entry,
        )
      }
      return [...current, item]
    })
    // Remount the list on a fresh filter so the new item is visible.
    setSubsKey((key) => key + 1)
    goTo('subs')
  }

  return (
    <div
      className={`phone screen-${screen}${interactive ? '' : ' phone-locked'}`}
      aria-hidden={interactive ? undefined : true}
      inert={interactive ? undefined : true}
    >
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
        <div
          className={`phone-content${screen === 'create' ? ' phone-content-full' : ''}`}
          ref={contentRef}
        >
          <div hidden={screen !== 'home'}>
            <HomeScreen />
          </div>
          <div hidden={screen !== 'subs'}>
            <SubscriptionsScreen key={subsKey} items={items} />
          </div>
          <div hidden={screen !== 'create'}>
            <CreateScreen
              key={createKey}
              items={items}
              onAdd={addSubscription}
              onClose={closeCreate}
            />
          </div>
          <div hidden={screen !== 'calendar'}>
            <CalendarScreen />
          </div>
          <div hidden={screen !== 'settings'}>
            <SettingsScreen />
          </div>
        </div>
        {screen !== 'create' ? (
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
        ) : null}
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

  const extraGroups = Array.from(new Set(visible.map((item) => item.group))).filter(
    (name) => !GROUP_ORDER.includes(name),
  )
  const groups = [...GROUP_ORDER, ...extraGroups]
    .map((name) => ({
      name,
      items: visible.filter((item) => item.group === name),
    }))
    .filter((group) => group.items.length > 0)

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
                    amount={formatAmount(item.amount, item.symbol)}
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

type CreateMenu = 'service' | 'currency' | 'cycle' | 'payment' | 'category' | null

function ChevronIcon({ open = false }: { open?: boolean }) {
  return (
    <svg
      className={`sub-field-icon${open ? ' open' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg
      className="sub-field-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="16" rx="3" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  )
}

function PickerField({
  label,
  value,
  open,
  onToggle,
  onBlur,
  hideLabel = false,
  children,
}: {
  label: string
  value: string
  open: boolean
  onToggle: () => void
  onBlur: (event: FocusEvent<HTMLDivElement>) => void
  hideLabel?: boolean
  children?: ReactNode
}) {
  return (
    <div
      className="form-field create-picker"
      onBlur={onBlur}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault()
          onToggle()
        }
      }}
    >
      <button
        type="button"
        className={`sub-field sub-field-select${hideLabel ? ' sub-field-no-label' : ''}`}
        aria-label={hideLabel ? label : undefined}
        aria-expanded={open}
        onClick={onToggle}
      >
        {hideLabel ? null : <span className="sub-field-label">{label}</span>}
        <span className="sub-field-row">
          <span className="sub-field-value">{value}</span>
          <ChevronIcon open={open} />
        </span>
      </button>
      {open ? <div className="picker-menu">{children}</div> : null}
    </div>
  )
}

function MenuButton({
  children,
  onSelect,
  selected = false,
  disabled = false,
  note,
}: {
  children: ReactNode
  onSelect: () => void
  selected?: boolean
  disabled?: boolean
  note?: string
}) {
  return (
    <button
      type="button"
      className={`picker-item${selected ? ' selected' : ''}`}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onSelect}
    >
      {children}
      {note ? <span className="picker-item-note">{note}</span> : null}
    </button>
  )
}

function DateField({ label, value }: { label: string; value: string }) {
  return (
    <div className="form-field">
      <div className="sub-field sub-field-static">
        <span className="sub-field-label">{label}</span>
        <span className="sub-field-row">
          <span className="sub-field-value">{value}</span>
          <CalendarIcon />
        </span>
      </div>
    </div>
  )
}

function CreateScreen({
  items,
  onAdd,
  onClose,
}: {
  items: SubItem[]
  onAdd: (item: SubItem) => void
  onClose: () => void
}) {
  const existingIds = new Set(items.map((item) => item.serviceId))
  const initialService = CATALOG.find((service) => !existingIds.has(service.id)) ?? CATALOG[0]

  const [serviceId, setServiceId] = useState(initialService.id)
  const [serviceQuery, setServiceQuery] = useState(initialService.label)
  const [openMenu, setOpenMenu] = useState<CreateMenu>(null)
  const [plan, setPlan] = useState(initialService.defaultPlan)
  const [price, setPrice] = useState(initialService.defaultPrice.toFixed(2))
  const [priceError, setPriceError] = useState(false)
  const [currency, setCurrency] = useState(CURRENCIES[0].code)
  const [cycle, setCycle] = useState<Cycle>('monthly')
  const [startDate] = useState('Sep 17, 2026')
  const [hasTrial, setHasTrial] = useState(false)
  const [hasIntroPrice, setHasIntroPrice] = useState(false)
  const [introPrice, setIntroPrice] = useState('')
  const [payment, setPayment] = useState(PAYMENT_METHODS[0])
  const [category, setCategory] = useState(initialService.category)

  const selectedService = CATALOG.find((service) => service.id === serviceId) ?? CATALOG[0]
  const selectedCurrency = CURRENCIES.find((entry) => entry.code === currency) ?? CURRENCIES[0]
  const normalizedQuery = serviceQuery.trim().toLowerCase()
  const filteredServices = normalizedQuery
    ? CATALOG.filter((service) => service.label.toLowerCase().includes(normalizedQuery))
    : CATALOG

  const closeMenuIfOutside = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpenMenu(null)
    }
  }

  const handleServiceBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpenMenu(null)
      setServiceQuery(selectedService.label)
    }
  }

  const toggleMenu = (menu: Exclude<CreateMenu, null>) => {
    setOpenMenu((current) => (current === menu ? null : menu))
  }

  const selectService = (service: CatalogService) => {
    setServiceId(service.id)
    setServiceQuery(service.label)
    setPlan(service.defaultPlan)
    setPrice(service.defaultPrice.toFixed(2))
    setPriceError(false)
    setCategory(service.category)
    setOpenMenu(null)
  }

  const openServicePicker = () => {
    setOpenMenu('service')
    if (serviceQuery === selectedService.label) setServiceQuery('')
  }

  const submit = () => {
    const trimmedPrice = price.trim().replace(',', '.')
    const value = Number(trimmedPrice)
    if (!/^\d+(\.\d{1,2})?$/.test(trimmedPrice) || !Number.isFinite(value) || value <= 0) {
      setPriceError(true)
      return
    }
    const service = selectedService
    const valueInEur = value * selectedCurrency.rateToEur
    const monthly =
      cycle === 'weekly'
        ? (valueInEur * 52) / 12
        : cycle === 'yearly'
          ? valueInEur / 12
          : valueInEur
    const name = plan.trim() ? `${service.label} ${plan.trim()}` : service.label
    const dateLabel = startDate.split(',')[0]
    onAdd({
      id: `${service.id}-${Date.now()}`,
      serviceId: service.id,
      logo: service.logo,
      logoAlt: service.logoAlt,
      name,
      pill: 'Active',
      pillTone: 'ok',
      sub: `Renews ${dateLabel} · ${cycle}`,
      amount: value,
      symbol: selectedCurrency.symbol,
      cycle,
      status: 'active',
      group: category,
      monthly,
    })
  }

  return (
    <div className="create-screen">
      <header className="create-topbar">
        <button type="button" className="create-close" aria-label="Close" onClick={onClose}>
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
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <h3 className="create-title">Create subscription</h3>
      </header>

      <div className="create-scroll">
        <p className="create-subtitle">Track anything with a recurring charge.</p>

        <div
          className="form-field create-picker"
          onBlur={handleServiceBlur}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpenMenu(null)
              setServiceQuery(selectedService.label)
              if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
            }
          }}
        >
          <label className="sub-field">
            <span className="sub-field-label">Search for service</span>
            <span className="sub-field-row">
              <input
                className="sub-field-input"
                type="text"
                value={serviceQuery}
                placeholder="Search for service"
                aria-label="Search for service"
                onChange={(event) => {
                  setServiceQuery(event.target.value)
                  setOpenMenu('service')
                }}
                onFocus={openServicePicker}
                onClick={openServicePicker}
              />
              <ChevronIcon open={openMenu === 'service'} />
            </span>
          </label>
          {openMenu === 'service' ? (
            <div className="picker-menu" role="group" aria-label="Services">
              {serviceQuery.trim() === '' ? <p className="picker-group-label">Popular</p> : null}
              {filteredServices.length === 0 ? (
                <p className="picker-hint">No services match. Try another name.</p>
              ) : (
                filteredServices.map((service) => {
                  const added = existingIds.has(service.id)
                  return (
                    <MenuButton
                      key={service.id}
                      selected={service.id === serviceId}
                      disabled={added}
                      note={added ? 'Added' : undefined}
                      onSelect={() => selectService(service)}
                    >
                      <span className="tile sm">
                        <img src={service.logo} alt="" />
                      </span>
                      <span className="picker-item-label">{service.label}</span>
                    </MenuButton>
                  )
                })
              )}
              {serviceQuery.trim() === '' ? (
                <p className="picker-hint">Type to search 250+ services</p>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="form-field">
          <label className="sub-field">
            <span className="sub-field-label">Plan (optional)</span>
            <input
              className="sub-field-input"
              type="text"
              value={plan}
              placeholder="e.g. Standard"
              aria-label="Plan (optional)"
              onChange={(event) => setPlan(event.target.value)}
            />
          </label>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className={`sub-field${priceError ? ' has-error' : ''}`}>
              <span className="sub-field-label">Price</span>
              <input
                className="sub-field-input"
                type="text"
                inputMode="decimal"
                value={price}
                placeholder="9.99"
                aria-label="Price"
                aria-invalid={priceError || undefined}
                onChange={(event) => {
                  setPrice(event.target.value)
                  setPriceError(false)
                }}
              />
            </label>
            {priceError ? <p className="form-error">Enter a valid amount.</p> : null}
          </div>
          <PickerField
            label="Currency"
            value={`${selectedCurrency.symbol}  ${selectedCurrency.name}`}
            open={openMenu === 'currency'}
            onToggle={() => toggleMenu('currency')}
            onBlur={closeMenuIfOutside}
          >
            {CURRENCIES.map((entry) => (
              <MenuButton
                key={entry.code}
                selected={entry.code === currency}
                onSelect={() => {
                  setCurrency(entry.code)
                  setOpenMenu(null)
                }}
              >
                <span className="picker-symbol">{entry.symbol}</span>
                <span className="picker-item-label">{entry.name}</span>
              </MenuButton>
            ))}
          </PickerField>
        </div>

        <PickerField
          label="Cycle"
          value={cycle[0].toUpperCase() + cycle.slice(1)}
          open={openMenu === 'cycle'}
          onToggle={() => toggleMenu('cycle')}
          onBlur={closeMenuIfOutside}
        >
          {(['weekly', 'monthly', 'yearly'] as Cycle[]).map((option) => (
            <MenuButton
              key={option}
              selected={option === cycle}
              onSelect={() => {
                setCycle(option)
                setOpenMenu(null)
              }}
            >
              <span className="picker-item-label">
                {option[0].toUpperCase() + option.slice(1)}
              </span>
            </MenuButton>
          ))}
        </PickerField>

        <DateField label="Start date" value={startDate} />

        <button
          type="button"
          role="switch"
          aria-checked={hasTrial}
          className="toggle-row"
          onClick={() => setHasTrial((value) => !value)}
        >
          <span className="toggle-row-label">Free trial</span>
          <span className={`switch${hasTrial ? ' on' : ''}`} aria-hidden="true">
            <span className="switch-thumb" />
          </span>
        </button>
        {hasTrial ? <DateField label="Trial ends" value="Oct 17, 2026" /> : null}

        <button
          type="button"
          role="switch"
          aria-checked={hasIntroPrice}
          className="toggle-row"
          onClick={() => setHasIntroPrice((value) => !value)}
        >
          <span className="toggle-row-label">Intro price</span>
          <span className={`switch${hasIntroPrice ? ' on' : ''}`} aria-hidden="true">
            <span className="switch-thumb" />
          </span>
        </button>
        {hasIntroPrice ? (
          <>
            <div className="form-field">
              <label className="sub-field">
                <span className="sub-field-label">Intro price</span>
                <input
                  className="sub-field-input"
                  type="text"
                  inputMode="decimal"
                  value={introPrice}
                  placeholder="9.99"
                  aria-label="Intro price"
                  onChange={(event) => setIntroPrice(event.target.value)}
                />
              </label>
            </div>
            <DateField label="Full price from" value="Dec 17, 2026" />
          </>
        ) : null}

        <PickerField
          label="Payment method"
          value={payment}
          open={openMenu === 'payment'}
          onToggle={() => toggleMenu('payment')}
          onBlur={closeMenuIfOutside}
        >
          {PAYMENT_METHODS.map((method) => (
            <MenuButton
              key={method}
              selected={method === payment}
              onSelect={() => {
                setPayment(method)
                setOpenMenu(null)
              }}
            >
              <span className="picker-item-label">{method}</span>
            </MenuButton>
          ))}
        </PickerField>

        <PickerField
          label="Choose a category"
          value={category}
          open={openMenu === 'category'}
          onToggle={() => toggleMenu('category')}
          onBlur={closeMenuIfOutside}
        >
          {CATEGORIES.map((option) => (
            <MenuButton
              key={option}
              selected={option === category}
              onSelect={() => {
                setCategory(option)
                setOpenMenu(null)
              }}
            >
              <span className="picker-item-label">{option}</span>
            </MenuButton>
          ))}
        </PickerField>

        <div className="create-actions">
          <button type="button" className="btn outline" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={submit}>
            Track it
          </button>
        </div>
      </div>
    </div>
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

const THEME_OPTIONS = [
  {
    label: 'System',
    icon: (
      <>
        <path d="M12 4.2v1.4M12 18.4v1.4M4.2 12h1.4M18.4 12h1.4M6.5 6.5l1 1M16.5 16.5l1 1M17.5 6.5l-1 1M7.5 16.5l-1 1" />
        <circle cx="12" cy="12" r="3.4" />
      </>
    ),
  },
  {
    label: 'Light',
    icon: (
      <>
        <circle cx="12" cy="12" r="3.6" />
        <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18" />
      </>
    ),
  },
  {
    label: 'Dark',
    icon: <path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7Z" />,
  },
]
const REMINDER_OPTIONS = ['On the day', '1 day before', '3 days before', '1 week before']

function SettingsScreen() {
  const [themeChoice, setThemeChoice] = useState('Dark')
  const [currency, setCurrency] = useState('USD')
  const [reminder, setReminder] = useState('1 day before')
  const [openMenu, setOpenMenu] = useState<'currency' | 'reminder' | null>(null)

  const selectedCurrency = CURRENCIES.find((entry) => entry.code === currency) ?? CURRENCIES[1]

  const closeMenuIfOutside = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpenMenu(null)
    }
  }

  return (
    <>
      <p className="settings-section">Appearance</p>
      <div className="mock-card settings-card">
        <div className="seg" role="group" aria-label="Theme">
          {THEME_OPTIONS.map((option) => (
            <button
              key={option.label}
              type="button"
              className={themeChoice === option.label ? 'active' : undefined}
              aria-pressed={themeChoice === option.label}
              onClick={() => setThemeChoice(option.label)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {option.icon}
              </svg>
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <p className="settings-section">Display currency</p>
      <div className="mock-card settings-card">
        <PickerField
          label="Display currency"
          hideLabel
          value={`${selectedCurrency.symbol}  ${selectedCurrency.name}`}
          open={openMenu === 'currency'}
          onToggle={() => setOpenMenu((current) => (current === 'currency' ? null : 'currency'))}
          onBlur={closeMenuIfOutside}
        >
          {CURRENCIES.map((entry) => (
            <MenuButton
              key={entry.code}
              selected={entry.code === currency}
              onSelect={() => {
                setCurrency(entry.code)
                setOpenMenu(null)
              }}
            >
              <span className="picker-symbol">{entry.symbol}</span>
              <span className="picker-item-label">{entry.name}</span>
            </MenuButton>
          ))}
        </PickerField>
      </div>

      <p className="settings-section">Default reminder timing</p>
      <div className="mock-card settings-card">
        <PickerField
          label="Default reminder timing"
          hideLabel
          value={reminder}
          open={openMenu === 'reminder'}
          onToggle={() => setOpenMenu((current) => (current === 'reminder' ? null : 'reminder'))}
          onBlur={closeMenuIfOutside}
        >
          {REMINDER_OPTIONS.map((option) => (
            <MenuButton
              key={option}
              selected={option === reminder}
              onSelect={() => {
                setReminder(option)
                setOpenMenu(null)
              }}
            >
              <span className="picker-item-label">{option}</span>
            </MenuButton>
          ))}
        </PickerField>
      </div>
    </>
  )
}

/* ============================================================
   Exported previews — each starts on its own screen, then can
   be explored with the in-phone navigation.
   ============================================================ */

export function HomeMockup({
  label,
  interactive = true,
}: {
  label?: string
  interactive?: boolean
}) {
  return <Phone initial="home" label={label} interactive={interactive} />
}

export function SubscriptionsMockup({
  label,
  interactive = true,
}: {
  label?: string
  interactive?: boolean
}) {
  return <Phone initial="subs" label={label} interactive={interactive} />
}

export function CalendarMockup({
  label,
  interactive = true,
}: {
  label?: string
  interactive?: boolean
}) {
  return <Phone initial="calendar" label={label} interactive={interactive} />
}
