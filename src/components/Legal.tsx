import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

/**
 * Shared layout for legal/policy pages (Privacy, Terms).
 * Styles live in src/styles/legal.css, scoped under `.legal`.
 */
export default function Legal({ title, effective, lede, children }: {
  title: string
  effective?: string
  lede?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="legal">
      <Link to="/" className="legal-back" aria-label="Back to the Subyssos home page">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 5l-7 7 7 7" />
        </svg>
        Subyssos
      </Link>
      <h1>{title}</h1>
      {effective ? <p className="effective tnum">{effective}</p> : null}
      {lede ? <div className="lede">{lede}</div> : null}
      {children}
    </div>
  )
}
