import { Link } from 'react-router'
import site from '../data/site.json'
import { BulletList, PageSection, SourceTag, TextPage } from './PageParts.tsx'

function ResearchPage() {
  const { research } = site

  return (
    <TextPage title={research.title}>
      <p>{research.intro}</p>

      <PageSection title={research.problemTitle}>
        <p>{research.problem}</p>
      </PageSection>

      <PageSection title={research.findingsTitle}>
        <BulletList>
          {research.findings.map((finding) => (
            <li key={finding.sourceNumber}>
              {finding.text} <SourceTag number={finding.sourceNumber} label={finding.sourceLabel} />
            </li>
          ))}
        </BulletList>
      </PageSection>

      <PageSection title={research.gapsTitle}>
        <p>{research.gapsIntro}</p>
        <BulletList>
          {research.gaps.map((gap) => (
            <li key={gap.text}>
              {gap.text}
              {/* Only some gaps have a source number in the research notes. */}
              {gap.sourceNumber !== undefined && gap.sourceLabel !== undefined && (
                <>
                  {' '}
                  <SourceTag number={gap.sourceNumber} label={gap.sourceLabel} />
                </>
              )}
            </li>
          ))}
        </BulletList>
      </PageSection>

      <p className="mt-8">
        <Link to="/sources">{research.sourcesLink}</Link>
      </p>
    </TextPage>
  )
}

export default ResearchPage
