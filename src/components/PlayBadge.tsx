import { PLAY_URL } from '../site'

/** Google-Play triangle glyph. */
function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.6 1.8 14 12 3.6 22.2c-.37-.26-.6-.7-.6-1.28V3.08c0-.58.23-1.02.6-1.28Z" />
      <path d="M17.4 8.6 5.4 1.1l-.5-.3L15.3 11l2.1-2.4Z" opacity=".85" />
      <path d="M17.4 15.4 15.3 13 4.9 23.2l.5-.3 12-7.5Z" opacity=".85" />
      <path d="m20.7 10.6-3.3-2L15.3 12l2.1 2.4 3.3-2c.9-.55.9-1.85 0-2.4Z" />
    </svg>
  )
}

/**
 * Link to the Play listing.
 * variant="badge" - the official-looking black store badge (hero + CTA).
 * variant="pill"  - a compact green pill button (header, footers).
 */
export default function PlayBadge({
  variant = 'badge',
  className = '',
}: {
  variant?: 'badge' | 'pill'
  className?: string
}) {
  if (variant === 'pill') {
    return (
      <a
        className={`btn primary play-pill ${className}`}
        href={PLAY_URL}
        target="_blank"
        rel="noreferrer noopener"
      >
        <PlayGlyph />
        Get it on Google Play
      </a>
    )
  }
  return (
    <a
      className={`play-badge ${className}`}
      href={PLAY_URL}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Get Subyssos on Google Play"
    >
      <PlayGlyph />
      <span className="play-badge-text">
        <small>GET IT ON</small>
        <b>Google Play</b>
      </span>
    </a>
  )
}
