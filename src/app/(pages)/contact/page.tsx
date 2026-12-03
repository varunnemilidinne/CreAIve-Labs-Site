"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { servicesData } from "@/lib/content";

const T = { bg: "#f0f2f5", surface: "#ffffff", subtle: "#d8dce2", text: "#0d1117", dim: "#2d333b", muted: "#57606a", red: "#cc2020" }
const input = "w-full rounded-xl border px-3.5 py-3 text-[clamp(15px,1.17vw,21px)] outline-none focus:border-[#cc2020]"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true); setError("")
    const fd = new FormData(e.currentTarget)
    // Saved to the admin dashboard's leads, and emailed through Web3Forms.
    await supabase.from("leads").insert([{
      name: fd.get("name") as string, email: fd.get("email") as string, company: fd.get("company") as string,
      service: fd.get("service") as string, message: fd.get("message") as string, source: "contact-page", status: "new",
    }])
    fd.append("access_key", "2cc16080-a24e-45c3-bf1e-059390d77a26")
    fd.append("subject", "New inquiry — CreAIve Labs")
    const data = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd }).then((r) => r.json()).catch(() => ({ success: false }))
    setSending(false)
    if (data.success) setSubmitted(true)
    else setError("Your message could not be sent. Please email hello@creaivelabs.com.")
  }

  const label = "mb-1.5 block text-[clamp(13px,0.98vw,17.5px)] font-semibold"
  return (
    <section className="px-[var(--gutter)] py-[clamp(48px,6vw,112px)]" style={{ background: T.bg }}>
      <div className="mx-auto grid max-w-[var(--page-max)] items-start gap-[clamp(24px,4vw,72px)]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))" }}>
        <div className="flex flex-col gap-4">
          <span className="inline-block w-fit rounded-[20px] border px-3.5 py-[5px] text-[clamp(12px,0.86vw,15.4px)] font-bold tracking-[1px]" style={{ color: T.red, borderColor: T.red + "33" }}>Contact</span>
          <h1 className="text-balance text-[clamp(36px,5.2vw,96px)] font-black leading-[1.03] tracking-[-0.03em]" style={{ color: T.text }}>Talk to CreAIve Labs.</h1>
          <p className="max-w-[clamp(560px,43.75vw,784px)] text-[clamp(17px,1.4vw,25px)] leading-[1.6]" style={{ color: T.dim }}>
            Tell us about your business and where your day breaks. Questions about your trade, a demo, or pricing for your setup: we reply within one business day.
          </p>
          <div className="mt-2 flex flex-col gap-3">
            {[["Email", "hello@creaivelabs.com", "mailto:hello@creaivelabs.com"], ["Book a free 30-minute call", "cal.com/creaivelabs", "https://cal.com/creaivelabs"],
              ["Already a customer?", "Sign in at app.creaivelabs.com", "https://app.creaivelabs.com/login"]].map(([k, v, href]) => (
              <a key={k} href={href} className="rounded-2xl border p-[clamp(16px,1.4vw,26px)] transition-colors hover:border-[#bec4cc]" style={{ background: T.surface, borderColor: T.subtle }}>
                <span className="block text-[clamp(13px,0.98vw,17.5px)]" style={{ color: T.muted }}>{k}</span>
                <span className="block text-[clamp(16px,1.25vw,22.4px)] font-bold" style={{ color: T.text }}>{v}</span>
              </a>))}
          </div>
        </div>

        <div className="rounded-2xl border p-[clamp(20px,2vw,40px)]" style={{ background: T.surface, borderColor: T.subtle }}>
          {submitted ? (
            <div role="status" className="py-10 text-center">
              <h2 className="mb-2 text-[clamp(22px,2vw,36px)] font-black" style={{ color: T.text }}>Message received.</h2>
              <p className="text-[clamp(16px,1.25vw,22.4px)]" style={{ color: T.muted }}>We will get back to you within one business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))" }}>
                <div><label htmlFor="c-name" className={label} style={{ color: T.dim }}>Name</label>
                  <input id="c-name" name="name" required className={input} style={{ borderColor: T.subtle, color: T.text }} /></div>
                <div><label htmlFor="c-email" className={label} style={{ color: T.dim }}>Email</label>
                  <input id="c-email" name="email" type="email" required className={input} style={{ borderColor: T.subtle, color: T.text }} /></div>
              </div>
              <div><label htmlFor="c-company" className={label} style={{ color: T.dim }}>Business name and trade</label>
                <input id="c-company" name="company" placeholder="Blue Pools, pool service" className={input} style={{ borderColor: T.subtle, color: T.text }} /></div>
              <div><label htmlFor="c-service" className={label} style={{ color: T.dim }}>What are you most interested in?</label>
                <select id="c-service" name="service" defaultValue="The whole operating system" className={input} style={{ borderColor: T.subtle, color: T.text, background: T.surface }}>
                  <option>The whole operating system</option>
                  {servicesData.map((s) => <option key={s.slug}>{s.title}</option>)}
                  <option>Something else</option>
                </select></div>
              <div><label htmlFor="c-message" className={label} style={{ color: T.dim }}>Where does your day break?</label>
                <textarea id="c-message" name="message" rows={5} required placeholder="Missed calls at peak, quotes that need a site visit, reports at night..." className={input} style={{ borderColor: T.subtle, color: T.text }} /></div>
              {error && <p role="alert" className="text-[clamp(14px,1.05vw,18.9px)]" style={{ color: T.red }}>{error}</p>}
              <button type="submit" disabled={sending} className="rounded-xl px-6 py-3.5 text-[clamp(15px,1.17vw,21px)] font-bold text-white disabled:opacity-60"
                style={{ backgroundImage: "linear-gradient(100deg,#800000 0%,#cc2020 24%,#ff4444 50%,#cc2020 76%,#800000 100%)" }}>{sending ? "Sending..." : "Send message"}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
