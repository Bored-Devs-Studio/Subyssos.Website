import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/theme.css'

// During migration the site is also served from the GitHub Pages project URL
// (/Subyssos.Website/...). Detect that prefix and use it as the router basename
// so both https://subyssos.com and the github.io URL keep working.
const basename = window.location.pathname.startsWith('/Subyssos.Website')
  ? '/Subyssos.Website'
  : '/'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
