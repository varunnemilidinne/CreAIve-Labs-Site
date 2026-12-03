export const metadata = {
  title: "Security",
  description: "How CreAIve Labs protects your business data: isolation per business, encryption, tested daily backups and owner approval.",
  alternates: { canonical: "/security" },
}

// Every statement here must stay true. Certification wording (SOC 2, HIPAA) is added only after its audit gate
// is passed; see the Security and Compliance Pack.
export default function Security() {
  return (
    <div className="max-w-[clamp(760px,59.4vw,1064px)] mx-auto px-[var(--gutter)] py-[clamp(48px,6vw,112px)] text-[#2d333b]">
      <h1 className="text-3xl font-bold text-[#0d1117] mb-2">Security</h1>
      <p className="text-sm text-[#57606a] mb-12">Last updated: October 2026</p>

      <section className="mb-10">
        <h2 className="text-lg font-bold text-[#0d1117] mb-3">Overview</h2>
        <p className="leading-relaxed text-sm">
          CreAIve Labs runs calls, bookings, orders and customer records for local businesses, so we treat that data with care. This page explains how your business data is protected today.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-bold text-[#0d1117] mb-3">How We Protect Your Data</h2>
        <ul className="list-disc list-inside text-sm space-y-2">
          <li><strong className="text-[#0d1117]">Isolated per business</strong> — each business can only see its own records, and the separation is enforced in the database itself</li>
          <li><strong className="text-[#0d1117]">Signed-in access only</strong> — every request to your data requires a signed-in user; only pages meant to be public skip sign-in</li>
          <li><strong className="text-[#0d1117]">Encryption</strong> — your data is encrypted in transit and at rest</li>
          <li><strong className="text-[#0d1117]">Verified events</strong> — payment and phone updates are accepted only when the provider has signed them</li>
          <li><strong className="text-[#0d1117]">Owner approval</strong> — the AI never spends money or texts your customers without your approval</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-bold text-[#0d1117] mb-3">Backups</h2>
        <p className="leading-relaxed text-sm">
          Business data is backed up every day. Each backup is encrypted and automatically restored in a test to prove it works.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-bold text-[#0d1117] mb-3">Privacy</h2>
        <ul className="list-disc list-inside text-sm space-y-2">
          <li>We do not sell your data or your customers&apos; data</li>
          <li>You can ask us to delete your business data at any time</li>
          <li>Calls answered by the AI phone agent include a recording notice</li>
        </ul>
        <p className="leading-relaxed text-sm mt-3">
          Read the full{" "}
          <a href="/privacy" className="text-[#cc2020] hover:underline">Privacy Policy</a>.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-bold text-[#0d1117] mb-3">Security Reviews</h2>
        <p className="leading-relaxed text-sm">
          Need a security questionnaire completed or have compliance questions for your business? Contact us at{" "}
          <a href="mailto:hello@creaivelabs.com" className="text-[#cc2020] hover:underline">hello@creaivelabs.com</a>.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-bold text-[#0d1117] mb-3">Report a Security Issue</h2>
        <p className="leading-relaxed text-sm">
          If you believe you have found a security problem, email{" "}
          <a href="mailto:hello@creaivelabs.com" className="text-[#cc2020] hover:underline">hello@creaivelabs.com</a>{" "}
          with the details. We review every report and will reply as quickly as we can.
        </p>
      </section>
    </div>
  )
}
