import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* HashRouter keeps the page in the URL after the "#" (for example #/research).
        It needs no server setup, so it works on Vercel without rewrite rules. */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
