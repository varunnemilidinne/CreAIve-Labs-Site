import { Actions, Card, Grid, Hero, Section } from "@/components/site/kit"
import { servicesData } from "@/lib/content"

export const metadata = { title: "Services", description: "What CreAIve Labs runs for your business: AI phone agent, operations, advertising, post scheduling, customer follow-up and Business Brain.", alternates: { canonical: "/services" } }

export default function ServicesPage() {
  return (
    <>
      <Section>
        <Hero eyebrow="What CreAIve runs for you" title="Everything your business runs on, in one login."
          lead="Six parts, one system. Every business gets all of them, set up for its trade." />
        <Grid>
          {servicesData.map((s) => <Card key={s.slug} title={s.title} href={`/services/${s.slug}`} cta={s.title}>{s.summary}</Card>)}
        </Grid>
      </Section>
      <Section white>
        <Card title="Coming next">In-product Stripe payments and a kitchen display for restaurants. They are not available today.</Card>
        <Actions />
      </Section>
    </>
  )
}
