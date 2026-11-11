// Small building blocks shared by the website pages (Research, Sources, About).
// They use the home page's look, but nothing on these pages moves (.claude/rules/motion.md).
// They only lay out text. All wording comes from src/data/site.json.

import type { ReactNode } from 'react'
import { Link } from 'react-router'
import HelixStill from '../site/home/HelixStill.tsx'

// The small label above a heading, like the home page chapters: "01 · The core problem".
export function Kicker({ children }: { children: ReactNode }) {
  return <p className="m-0 text-sm font-bold tracking-wider text-pine uppercase sm:text-[0.9375rem]">{children}</p>
}

// The opening of a page: label, big headline, one short paragraph, and a still drawing of the helix.
// The drawing ties the page to the home page. It shrinks on smaller screens but stays beside the headline.
export function PageHero({ kicker, title, intro, children }: { kicker: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="flex items-center gap-4 py-10 sm:gap-10 sm:py-14 lg:py-18">
      <div className="min-w-0 flex-1">
        <Kicker>{kicker}</Kicker>
        <h1 className="mt-3.5 mb-0 text-[clamp(2.5rem,7vw,4rem)] leading-[1.04] tracking-tight text-pine-deep">{title}</h1>
        <p className="mt-5 mb-0 max-w-[32em] text-[clamp(1.125rem,2.2vw,1.3125rem)] leading-snug">{intro}</p>
        {children}
      </div>
      {/* The drawing is tilted, so its corners reach out sideways: the margin keeps them inside the page. */}
      <div aria-hidden="true" className="mr-3 h-[clamp(8rem,22vw,18rem)] w-[clamp(3.5rem,11vw,9rem)] shrink-0 -rotate-[14deg] opacity-60 sm:mr-6">
        <HelixStill lit={[]} />
      </div>
    </section>
  )
}

// A numbered part of a page: label, heading, and its content.
export function PageSection({ id, kicker, title, children }: { id?: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="scroll-mt-6 py-8 sm:py-10">
      <Kicker>{kicker}</Kicker>
      <h2 id={id ? `${id}-title` : undefined} className="mt-3 mb-0 text-[clamp(1.875rem,5vw,2.75rem)] leading-tight font-bold text-pine-deep">
        {title}
      </h2>
      {children}
    </section>
  )
}

// A white panel with soft corners and a faint shadow, as on the home page.
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[18px] border border-border bg-surface shadow-[0_24px_60px_rgba(21,63,49,0.06)] ${className}`}>{children}</div>
}

// The dark band at the end of a page: one sentence and where to go next.
export function NextSteps({ text, children }: { text: string; children: ReactNode }) {
  return (
    <section className="py-8 sm:py-10">
      <div className="flex flex-wrap items-center gap-x-10 gap-y-5 rounded-[22px] bg-pine-deep px-[clamp(1.25rem,5vw,3rem)] py-[clamp(1.5rem,4.5vw,2.5rem)] text-surface">
        <p className="m-0 min-w-0 flex-[1_1_26rem] text-[clamp(1.3125rem,2.8vw,1.75rem)] leading-snug font-bold">{text}</p>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  )
}

// The two links inside the dark band: a white button, and a white outline.
export function LightLink({ to, children, outline = false }: { to: string; children: ReactNode; outline?: boolean }) {
  return (
    <Link
      to={to}
      className={`inline-block rounded-[10px] px-6 py-3.5 text-lg font-bold no-underline ${
        outline ? 'border-2 border-surface text-surface hover:bg-surface/10' : 'bg-surface text-pine-deep hover:bg-page-bg'
      }`}
    >
      {children}
    </Link>
  )
}

// A bulleted list. Tailwind removes bullets by default, so list-disc puts them back.
export function BulletList({ children }: { children: ReactNode }) {
  return <ul className="m-0 list-disc space-y-2 pl-6">{children}</ul>
}

// A small link under a claim that names its source, for example "Source 12: Vanderbilt news, 2021".
// It opens the Sources page at that source's entry (see SourcesPage.tsx), where the full citation is.
export function SourceTag({ number, label }: { number: number; label: string }) {
  return (
    <Link to={`/sources?source=${number}`} className="text-sm text-ink-muted">
      Source {number}: {label}
    </Link>
  )
}

// The two buttons used on the Home page.
// "large" makes the button bigger, for the main buttons on the Home page.
const buttonBase = 'inline-block rounded-md font-bold no-underline'
// The large secondary button has a 2px border, so its padding is 2px smaller to match the primary button's height.
const primarySize = { normal: 'px-5 py-3', large: 'px-7 py-4 text-xl' }
const secondarySize = { normal: 'px-5 py-3', large: 'px-6 py-3.5 text-xl' }

type ButtonProps = { to: string; children: ReactNode; large?: boolean }

export function PrimaryLink({ to, children, large = false }: ButtonProps) {
  return (
    <Link
      to={to}
      className={`${buttonBase} ${primarySize[large ? 'large' : 'normal']} bg-pine text-surface hover:bg-pine-deep`}
    >
      {children}
    </Link>
  )
}

export function SecondaryLink({ to, children, large = false }: ButtonProps) {
  return (
    <Link
      to={to}
      className={`${buttonBase} ${secondarySize[large ? 'large' : 'normal']} border-2 border-pine text-pine hover:bg-page-bg`}
    >
      {children}
    </Link>
  )
}
