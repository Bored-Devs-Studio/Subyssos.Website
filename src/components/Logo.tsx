import appIcon from '../assets/app-icon.png'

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

/** App icon + wordmark, used in the site header and footer. */
export default function Logo({ size = 26 }: { size?: number }) {
  return (
    <span className="logo">
      <AppIcon size={size} />
      <span className="logo-word">Subyssos</span>
    </span>
  )
}
