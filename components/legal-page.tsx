import { PageHero, Section } from '@/components/site-ui'

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string
  updated: string
  sections: { heading: string; body: string }[]
}) {
  return (
    <>
      <PageHero crumb={title} title={title} description={`Last updated: ${updated}`} />
      <Section>
        <div className="mx-auto flex max-w-3xl flex-col gap-10">
          {sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-gold">{s.heading}</h2>
              <p className="leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  )
}
