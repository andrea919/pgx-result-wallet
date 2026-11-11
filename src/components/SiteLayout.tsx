import { Link, NavLink, Outlet, useLocation } from 'react-router'
import messages from '../data/messages.json'

// The five page links in the header. "to" is the path after the "#".
const navLinks = [
  { to: '/research', label: 'Research' },
  { to: '/idea', label: 'The idea' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/sources', label: 'Sources' },
  { to: '/about', label: 'About' },
]

// A small pill (capsule) drawn as an inline SVG, so no image file is loaded.
function PillIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" className="text-pine">
      <g transform="rotate(-45 14 14)">
        <rect x="2" y="8" width="24" height="12" rx="6" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M14 8v12" stroke="currentColor" strokeWidth="2.5" />
        <path d="M8 8h6v12H8a6 6 0 0 1 0-12z" fill="currentColor" />
      </g>
    </svg>
  )
}

// Header, page content and footer for the six website pages.
function SiteLayout() {
  // The home page story needs room for the 3D stage beside the text, so its content area is wider.
  // The header and footer keep the same width on every page.
  const onHome = useLocation().pathname === '/'

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-surface">
        {/* flex-wrap lets the name, links and button drop onto new lines on a phone. */}
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-pine-deep no-underline">
            <PillIcon />
            PGx Result Wallet
          </Link>

          <nav aria-label="Main">
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
              {navLinks.map((link) => (
                <li key={link.to}>
                  {/* NavLink adds aria-current="page" to the link for the page we are on.
                      The current link is also bold and underlined, so it never relies on color alone. */}
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `text-ink underline-offset-4 hover:underline ${isActive ? 'font-bold underline' : 'no-underline'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Link to="/demo" className="rounded-md bg-pine px-4 py-2 font-bold text-surface no-underline hover:bg-pine-deep">
            Preview the demo
          </Link>
        </div>
      </header>

      <main className={`mx-auto w-full flex-1 px-4 ${onHome ? 'max-w-7xl py-0' : 'max-w-5xl py-8'}`}>
        <Outlet />
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-4 text-ink-muted">
          <p className="m-0">{messages.notices.websiteFooter}</p>
          <p className="m-0">CS 492A, Monmouth University, Fall 2026.</p>
        </div>
      </footer>
    </div>
  )
}

export default SiteLayout
