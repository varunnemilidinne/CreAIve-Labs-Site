import { Actions, Card, Grid, H2, Hero, List, Section, T } from "@/components/site/kit"
import { caseStudiesData, type Example } from "@/lib/content"

export const metadata = {
  title: "Case Studies",
  description: "Every business has a loop. How the CreAIve Labs operating system predicts, runs and reports on a business, runs marketing like an agency, and fixes the step that breaks for each trade.",
  alternates: { canonical: "/case-studies" },
}

const FEATURED = ["business-brain", "marketing"]

function Featured({ c, white }: { c: Example; white?: boolean }) {
  return (
    <Section white={white}>
      <div className="grid items-start gap-[clamp(20px,3vw,56px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))" }}>
        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full px-2.5 py-0.5 text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ background: "#fbeaea", color: T.red }}>{c.trade}</span>
          <H2>{c.title}</H2>
          <p className="text-[clamp(16px,1.25vw,22.4px)] leading-[1.65]" style={{ color: T.dim }}><b>The problem.</b> {c.problem}</p>
          <p className="text-[clamp(16px,1.25vw,22.4px)] leading-[1.65]" style={{ color: T.dim }}><b>What we built.</b> {c.built}</p>
          <a href={`/case-studies/${c.slug}`} className="w-fit text-[clamp(15px,1.17vw,21px)] font-bold" style={{ color: T.red }}>Read the case study &rarr;</a>
        </div>
        <Card title="How the loop runs"><List items={c.how} /></Card>
      </div>
    </Section>
  )
}

export default function CaseStudiesPage() {
  const featured = FEATURED.map((s) => caseStudiesData.find((c) => c.slug === s)!).filter(Boolean)
  const rest = caseStudiesData.filter((c) => !FEATURED.includes(c.slug))
  return (
    <>
      <Section>
        <Hero eyebrow="Case studies" title="Every business has a loop. We find where it breaks."
          lead="A customer reaches you, your team does the work, you get paid, and someone has to keep track of it all. CreAIve is one operating system for that whole loop: it runs the work, predicts what is coming, guides you and reports back, with AI agents where judgment is needed and plain math where it is not. These describe how the product works; customer stories will be added with their permission." />
      </Section>
      {featured.map((c, i) => <Featured key={c.slug} c={c} white={i % 2 === 0} />)}
      <Section white={featured.length % 2 === 0}>
        <H2>By trade: the step that breaks, and the fix</H2>
        <Grid min={300}>
          {rest.map((c) => <Card key={c.slug} tag={c.trade} title={c.title} href={`/case-studies/${c.slug}`} cta="Read the case study">{c.problem.split(". ")[0]}.</Card>)}
        </Grid>
        <Actions />
      </Section>
    </>
  )
}
