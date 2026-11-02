// Small building blocks shared by the website pages.
// They only lay out text. All wording comes from src/data/site.json.

import type { ReactNode } from 'react'
import { Link } from 'react-router'

// The shared layout of the five text pages: one readable column, about 70 characters wide.
export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="max-w-[70ch]">
      <h1>{title}</h1>
      {children}
    </article>
  )
}

// A titled part of a page.
export function PageSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-2xl font-bold text-ink">{title}</h2>
      {children}
    </section>
  )
}

// A bulleted list. Tailwind removes bullets by default, so list-disc puts them back.
export function BulletList({ children }: { children: ReactNode }) {
  return <ul className="m-0 list-disc space-y-2 pl-6">{children}</ul>
}

// A small link under a claim that names its source, for example "Source 12: Vanderbilt news, 2021".
// It opens the Sources page, where the full citation is.
export function SourceTag({ number, label }: { number: number; label: string }) {
  return (
    <Link to="/sources" className="text-sm text-ink-muted">
      Source {number}: {label}
    </Link>
  )
}

// The two buttons used on the Home page and the Idea page.
const buttonBase = 'inline-block rounded-md px-5 py-3 font-bold no-underline'

export function PrimaryLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={`${buttonBase} bg-pine text-surface hover:bg-pine-deep`}>
      {children}
    </Link>
  )
}

export function SecondaryLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={`${buttonBase} border-2 border-pine text-pine hover:bg-page-bg`}>
      {children}
    </Link>
  )
}
