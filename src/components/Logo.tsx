import appIcon from '../assets/app-icon.png'

/** The brand mark: four green "depth" bars of decreasing width. */
export function DepthBars({ size = 22 }: { size?: number }) {
  const bar = (w: number, opacity: number) => (
    <i style={{ width: `${w}px`, opacity }} />
  )
  return (
    <span className="depth-bars" style={{ height: `${size}px` }} aria-hidden="true">
      {bar(size, 1)}
      {bar(size * 0.77, 0.7)}
      {bar(size * 0.55, 0.45)}
      {bar(size * 0.32, 0.25)}
    </span>
  )
}

/** Bars + wordmark, used in the site header and footer. */
export default function Logo({ size = 22 }: { size?: number }) {
  return (
    <span className="logo">
      <DepthBars size={size} />
      <span className="logo-word">Subyssos</span>
    </span>
  )
}

/** The app's launcher icon (folded-S on a white rounded square). */
export function AppIcon({ size = 64 }: { size?: number }) {
  return (
    <img
      className="app-icon"
      src={appIcon}
      width={size}
      height={size}
      alt="Subyssos app icon"
      style={{ width: size, height: size }}
    />
  )
}
