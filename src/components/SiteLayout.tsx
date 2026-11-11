import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import messages from '../data/messages.json'
import site from '../data/site.json'

// The three page links in the header. "to" is the path after the "#".
const navLinks = [
  { to: '/research', label: 'Research' },
  { to: '/sources', label: 'Sources' },
  { to: '/about', label: 'About' },
]

// The three links, used in the header and in the phone menu.
// NavLink adds aria-current="page" to the link for the page we are on.
// The current link is also bold and underlined, so it never relies on color alone.
function NavList({ className }: { className: string }) {
  return (
    <ul className={`m-0 list-none p-0 ${className}`}>
      {navLinks.map((link) => (
        <li key={link.to}>
          <NavLink
            to={link.to}
            className={({ isActive }) => `text-ink underline-offset-4 hover:underline ${isActive ? 'font-bold underline' : 'no-underline'}`}
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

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

// Header, page content, the large name and the footer for the four website pages.
// Laptop and iPad: the three links and the demo button sit in the header.
// Phone (below 640 px): a menu button opens the same links and the demo button underneath.
function SiteLayout() {
  const { pathname } = useLocation()
  // The page the menu was opened on. Going to another page closes it, with no extra code.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const menuOpen = openOn === pathname

  return (
    <div className="flex min-h-screen flex-col">
      {/* Escape closes the phone menu. */}
      <header className="border-b border-border bg-surface" onKeyDown={(e) => e.key === 'Escape' && setOpenOn(null)}>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-x-6 gap-y-3 px-4 py-3">
          <Link to="/" className="mr-auto flex items-center gap-2 text-xl font-bold text-pine-deep no-underline">
            <PillIcon />
            PGx Result Wallet
          </Link>

          <nav aria-label="Main" className="hidden sm:block">
            <NavList className="flex gap-x-5" />
          </nav>

          <Link to="/demo" className="hidden rounded-md bg-pine px-4 py-2 font-bold text-surface no-underline hover:bg-pine-deep sm:inline-block">
            {site.buttons.previewDemo}
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? site.buttons.closeMenu : site.buttons.menu}
            onClick={() => setOpenOn(menuOpen ? null : pathname)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-border bg-surface sm:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Phone: the menu, under the header row. */}
        {menuOpen && (
          <nav id="site-menu" aria-label="Main" className="border-t border-border px-4 pt-1 pb-4.5 sm:hidden">
            <NavList className="flex flex-col [&_a]:block [&_a]:border-b [&_a]:border-border [&_a]:py-3.5 [&_a]:text-[1.1875rem]" />
            <Link to="/demo" className="mt-4 block rounded-[10px] bg-pine px-5 py-3.5 text-center text-lg font-bold text-surface no-underline">
              {site.buttons.previewDemo}
            </Link>
          </nav>
        )}
      </header>

      {/* The pages lay out their own sections, so the content area has no padding above or below.
          The header and footer keep their narrower width on every page. */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4">
        <Outlet />

        {/* Every website page ends with the name, large, like a signature. Decoration only. */}
        <p aria-hidden="true" className="m-0 mt-10 overflow-hidden text-[clamp(2.4rem,9.4vw,8.4rem)] leading-[0.9] font-bold tracking-[-0.04em] whitespace-nowrap text-pine-deep">
          {site.home.story.wordmark}
        </p>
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
