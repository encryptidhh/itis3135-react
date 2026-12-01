import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '../src/App.jsx'

// Entry point (kept in scripts/ like the original site's JS). Styles are linked in each page's
// <head> from styles/default.css, so they aren't imported here.
const root = document.getElementById('root')

createRoot(root).render(
  <StrictMode>
    <App page={root.dataset.page} />
  </StrictMode>,
)
