import { notFound } from "next/navigation"
import { Actions, Card, Grid, H2, Hero, List, Section } from "@/components/site/kit"
import { caseStudiesData, serviceBySlug, servicesData } from "@/lib/content"

export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params
  const item = serviceBySlug(slug)
  return item ? { title: item.title, description: `${item.tagline} ${item.summary}`.slice(0, 160), alternates: { canonical: `/services/${slug}` } } : {}
}

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }))
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params
  const s = serviceBySlug(slug)
  if (!s) notFound()
  const related = s.worksWith.map(serviceBySlug).filter(Boolean)
  const stories = caseStudiesData.filter((c) => c.uses.includes(s.slug))
  return (
    <>
      <Section>
        <Hero back={{ href: "/services", label: "All services" }} eyebrow={`Services / ${s.title}`} title={s.tagline} lead={s.summary} />
      </Section>
      <Section white>
        <Grid>
          <Card title="What it does"><List items={s.does} /></Card>
          <Card title="What it never does"><List items={s.never} /></Card>
          <Card title="Works with"><List items={related.map((r) => r!.title)} /></Card>
        </Grid>
      </Section>
      {stories.length > 0 && (
        <Section>
          <H2>Where it fits in a real business</H2>
          <Grid>{stories.map((c) => <Card key={c.slug} tag={c.trade} title={c.title} href={`/case-studies/${c.slug}`} cta="Read the case study">{c.problem.split(". ")[0]}.</Card>)}</Grid>
          <Actions />
        </Section>
      )}
    </>
  )
}
