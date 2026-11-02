import site from '../data/site.json'
import { BulletList, PageSection, PrimaryLink, TextPage } from './PageParts.tsx'

function IdeaPage() {
  const { idea, buttons } = site

  return (
    <TextPage title={idea.title}>
      <PageSection title={idea.problemTitle}>
        {idea.problem.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </PageSection>

      <PageSection title={idea.ideaTitle}>
        <p>{idea.idea}</p>
      </PageSection>

      <PageSection title={idea.doesTitle}>
        <BulletList>
          {idea.does.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </BulletList>
      </PageSection>

      <PageSection title={idea.doesNotTitle}>
        <BulletList>
          {idea.doesNot.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </BulletList>
      </PageSection>

      <p className="mt-8">
        <PrimaryLink to="/demo">{buttons.previewDemo}</PrimaryLink>
      </p>
    </TextPage>
  )
}

export default IdeaPage
