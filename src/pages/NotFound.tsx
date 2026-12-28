import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import '../styles/legal.css'

export default function NotFound() {
  usePageMeta('Page not found · Subyssos')

  return (
    <div className="notfound">
      <p className="eyebrow">Error 404</p>
      <h1 className="tnum">404</h1>
      <h2>This page never existed, and it never renews.</h2>
      <p>The link may be old or mistyped.</p>
      <Link to="/" className="btn primary">
        Back to subyssos.com
      </Link>
    </div>
  )
}
