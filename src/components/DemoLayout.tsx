import { Link, Outlet, useLocation } from 'react-router'
import messages from '../data/messages.json'
import CheckedProvider from '../demo/CheckedProvider.tsx'

// Dark header, page content and footer for the demo screens.
function DemoLayout() {
  const { pathname } = useLocation()

  // On the first demo screen the link goes back to the website.
  // On every other demo screen it goes back to the patient list.
  const onFirstScreen = pathname.replace(/\/$/, '') === '/demo'
  const linkTo = onFirstScreen ? '/' : '/demo'
  const linkLabel = onFirstScreen ? 'Back to the project site' : 'Change patient'

  return (
    // "on-dark" makes the focus outline white inside the dark header (see index.css).
    // "print:hidden": when printing the summary, only the summary page itself is printed.
    <div className="flex min-h-screen flex-col">
      <header className="on-dark bg-pine-deep text-surface print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3">
          <span className="text-xl font-bold">PGx Result Wallet</span>
          {/* A see-through white pill, as in the mockup. The safety tint is kept for the doctor box only (DESIGN.md). */}
          <span className="rounded-full bg-white/15 px-3 py-1 text-surface">{messages.notices.demoHeader}</span>
          <Link to={linkTo} className="font-bold text-surface underline underline-offset-4">
            {linkLabel}
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 print:max-w-none print:p-0">
        {/* The medicines checked so far stay in memory while moving between demo screens. */}
        <CheckedProvider>
          <Outlet />
        </CheckedProvider>
      </main>

      <footer className="border-t border-border bg-surface print:hidden">
        <p className="mx-auto m-0 max-w-7xl px-4 py-4 text-ink-muted">{messages.notices.studentPrototype}</p>
      </footer>
    </div>
  )
}

export default DemoLayout
