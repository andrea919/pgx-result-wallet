import messages from '../data/messages.json'
import researchSources from '../data/researchSources.json'
import ruleSources from '../data/sources.json'
import site from '../data/site.json'
import { BulletList, PageSection, TextPage } from './PageParts.tsx'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// "2026-10-27" becomes "Oct 27, 2026". The text is split by hand,
// so no time zone can move the date by a day.
function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${MONTHS[month - 1]} ${day}, ${year}`
}

function SourcesPage() {
  const { sources } = site

  return (
    <TextPage title={sources.title}>
      <p>{sources.intro}</p>

      <PageSection title={sources.researchTitle}>
        <p>{sources.researchIntro}</p>
        <p>{sources.withheldNote}</p>
        {/* Each number is written out, so it matches the source labels on the other pages. */}
        <ul className="m-0 list-none space-y-3 p-0">
          {researchSources.map((source) => (
            <li key={source.number} className="flex gap-3">
              <span className="w-8 shrink-0 text-right font-bold">{source.number}.</span>
              <span className="min-w-0 break-words">
                {/* A source with no link (url is null) shows plain text. */}
                {source.url ? <a href={source.url}>{source.text}</a> : source.text}
              </span>
            </li>
          ))}
        </ul>

        <h3 className="mb-2 mt-8 text-lg font-bold text-ink">{sources.secondaryTitle}</h3>
        <p>{sources.secondaryIntro}</p>
        <BulletList>
          {sources.secondary.map((group) => (
            <li key={group.label}>
              {group.label}: {group.numbers.join(', ')}
            </li>
          ))}
        </BulletList>
      </PageSection>

      <PageSection title={sources.rulesTitle}>
        <p>{sources.rulesIntro}</p>
        <p>{messages.glossary.cpic}</p>
        <ul className="m-0 list-none space-y-4 p-0">
          {ruleSources.map((source) => (
            <li key={source.id} className="rounded-lg border border-border bg-surface p-4">
              <a href={source.url} className="break-words font-bold">
                {source.title}
              </a>
              <p className="m-0 text-ink-muted">{source.publisher}</p>
              <p className="m-0 text-ink-muted">
                {sources.openedLabel} {formatDate(source.openedOn)}
              </p>
            </li>
          ))}
        </ul>
      </PageSection>
    </TextPage>
  )
}

export default SourcesPage
