import { Actions, Card, Grid, H2, Hero, Section } from "@/components/site/kit"

export const metadata = { title: "About", description: "CreAIve Labs builds one AI operating system around each local service business: it answers the phone, runs marketing and operations, and tells the owner what needs attention.", alternates: { canonical: "/about" } }

export default function AboutPage() {
  return (
    <>
      <Section>
        <Hero eyebrow="About CreAIve Labs" title="One AI operating system for every local business."
          lead="CreAIve Labs is built in Herndon, Virginia. Local businesses lose jobs every time they miss a call, and they pay for a stack of tools to run the rest. We replace that stack with one system built around your trade, named after your business, that answers your phone, runs your marketing and tells you what needs attention." />
        <Actions />
      </Section>
      <Section white>
        <H2>How it works</H2>
        <Grid>
          <Card title="1. Describe your business">Sign up and describe what you do in plain words: your front desk, your team and how you serve your customers. No developer, no setup fee, no contract.</Card>
          <Card title="2. Get a system for your trade">Restaurants, groomers, landscapers, contractors, spas and clinics get dashboards built for them. Any other trade gets its own system generated from your description and checked automatically before you see it.</Card>
          <Card title="3. Stay in control">You approve anything that spends money or texts your customers. The AI never does either on its own.</Card>
        </Grid>
      </Section>
      <Section>
        <H2>Every business has a loop</H2>
        <p className="max-w-[clamp(620px,48.4vw,868px)] text-[clamp(16px,1.25vw,22.4px)] leading-[1.65]" style={{ color: "#2d333b" }}>
          A customer reaches you, your front desk handles it, your team does the work, and you get paid. We find the place that loop breaks for your trade and build the fix: a lawn measured from satellite images instead of a drive out, a phone answered at the restaurant&apos;s peak hour, a groomer&apos;s &ldquo;ready for pickup&rdquo; call placed automatically.
        </p>
        <div><a href="/case-studies" className="text-[clamp(15px,1.17vw,21px)] font-bold" style={{ color: "#cc2020" }}>See the case studies &rarr;</a></div>
      </Section>
      <Section white>
        <H2>What we believe</H2>
        <Grid>
          <Card title="Your business, your name">Every business gets its own dashboard, not a shared template with your logo on it.</Card>
          <Card title="Your ad money is yours">Ads run on your own Google and Meta accounts. Your spend goes straight to the platform; we take no cut.</Card>
          <Card title="Plain answers">Business Brain answers questions from your own records and sends a daily briefing, so you are never guessing.</Card>
        </Grid>
        <Actions />
      </Section>
    </>
  )
}
