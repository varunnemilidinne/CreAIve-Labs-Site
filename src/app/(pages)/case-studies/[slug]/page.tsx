import { notFound } from "next/navigation"
import { Actions, Card, Grid, H2, Hero, List, Section, T } from "@/components/site/kit"
import { caseStudiesData, serviceBySlug } from "@/lib/content"

export async function generateMetadata(props: PageProps<"/case-studies/[slug]">) {
  const { slug } = await props.params
  const c = caseStudiesData.find((x) => x.slug === slug)
  return c ? { title: `${c.title}: ${c.trade}`, description: c.problem.slice(0, 160), alternates: { canonical: `/case-studies/${slug}` } } : {}
}

export function generateStaticParams() {
  return caseStudiesData.map((c) => ({ slug: c.slug }))
}

export default async function CaseStudyPage(props: PageProps<"/case-studies/[slug]">) {
  const { slug } = await props.params
  const c = caseStudiesData.find((x) => x.slug === slug)
  if (!c) notFound()
  const services = c.uses.map(serviceBySlug).filter(Boolean)
  return (
    <>
      <Section>
        <Hero back={{ href: "/case-studies", label: "All case studies" }} eyebrow={`Case study / ${c.trade}`} title={c.title} lead={c.problem} />
      </Section>
      <Section white>
        <div className="grid items-start gap-[clamp(20px,3vw,56px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))" }}>
          <div className="flex flex-col gap-4">
            <H2>What we built</H2>
            <p className="text-[clamp(16px,1.25vw,22.4px)] leading-[1.65]" style={{ color: T.dim }}>{c.built}</p>
            <Card title="Built with"><List items={c.builtWith} /></Card>
          </div>
          <Card title="How the loop runs"><List items={c.how} /></Card>
        </div>
      </Section>
      <Section>
        <H2>The parts of CreAIve it uses</H2>
        <Grid>{services.map((s) => <Card key={s!.slug} title={s!.title} href={`/services/${s!.slug}`} cta={s!.title}>{s!.tagline}</Card>)}</Grid>
        <Actions />
      </Section>
    </>
  )
}
