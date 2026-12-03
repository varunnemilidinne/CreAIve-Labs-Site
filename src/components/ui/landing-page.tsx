"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown, Menu, X } from "lucide-react"

/* ─────────────────────────────────────────────────────────────────
   CreAIve Labs — light-theme redesign (approved artifact bed04a75)
   Front-end only. CTAs link out to the live app at app.creaivelabs.com.
   ───────────────────────────────────────────────────────────────── */

const SIGNIN_URL = "https://app.creaivelabs.com/login"
export const SIGNUP_URL = "https://app.creaivelabs.com/signup"

export const C = {
  bg: "#f0f2f5",
  surface: "#ffffff",
  raised: "#e8eaed",
  subtle: "#d8dce2",
  border: "#bec4cc",
  text: "#0d1117",
  dim: "#2d333b",
  faint: "#444c56",
  red: "#cc2020",
  redBright: "#ff4444",
  maroon: "#800000",
  green: "#1f8f6a",
  blue: "#2d6f9e",
  purple: "#7a4fc0",
}

/* ─── shared bits ─────────────────────────────────────────────── */

function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <img
      src="/redesign/logo-arc.svg"
      width={size}
      height={size}
      alt="CreAIve Labs"
      className="flex-none"
      style={{ borderRadius: size * 0.27 }}
    />
  )
}

function Wordmark() {
  return (
    <span className="text-[clamp(15px,1.17vw,21px)] font-extrabold tracking-[-0.2px]" style={{ color: C.text }}>
      Cre<span style={{ color: C.red }}>AI</span>ve Labs
    </span>
  )
}

export function Btn({
  href,
  variant,
  size = "sm",
  children,
}: {
  href: string
  variant: "red" | "dark"
  size?: "sm" | "lg"
  children: React.ReactNode
}) {
  const bg =
    variant === "red"
      ? "linear-gradient(100deg,#800000 0%,#cc2020 24%,#ff4444 50%,#cc2020 76%,#800000 100%)"
      : "linear-gradient(100deg,#0d1117 0%,#2d333b 30%,#444c56 50%,#2d333b 70%,#0d1117 100%)"
  const pad = size === "sm" ? "px-5 py-3 text-[clamp(14px,1.09vw,19.6px)] rounded-xl" : "px-9 py-[17px] text-[clamp(16px,1.25vw,22.4px)] rounded-2xl"
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center font-bold text-white transition-[filter] hover:brightness-110 active:scale-[.97] ${pad}`}
      style={{
        backgroundImage: bg,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.30), inset 0 -1px 0 rgba(0,0,0,.24), 0 1px 3px rgba(13,17,23,.20)",
      }}
    >
      {children}
    </a>
  )
}

export function Eyebrow({ children, color, wash = C.bg }: { children: React.ReactNode; color: string; border?: string; wash?: string }) {
  return (
    <span
      className="mb-[18px] inline-block rounded-[20px] border px-3.5 py-[5px] text-[clamp(12px,0.86vw,15.4px)] font-bold tracking-[1px]"
      style={{ color, borderColor: color + "33", background: wash }}
    >
      {children}
    </span>
  )
}

export function SecTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-[18px] text-[clamp(32px,4.2vw,75.6px)] font-black leading-[1.06] tracking-[-1.6px]" style={{ color: C.text }}>
      {children}
    </h2>
  )
}

function Shot({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />
}

function TabRow({ tabs, active, onSelect }: { tabs: string[]; active: number; onSelect: (i: number) => void }) {
  return (
    <div className="mb-[26px] flex flex-wrap gap-2.5">
      {tabs.map((t, i) => (
        <button
          key={t}
          onClick={() => onSelect(i)}
          className="whitespace-nowrap rounded-full border px-[18px] py-2.5 text-[clamp(14px,1.09vw,19.6px)] font-bold transition-colors"
          style={
            i === active
              ? { background: C.text, borderColor: C.text, color: "#fff" }
              : { background: C.surface, borderColor: C.subtle, color: C.faint }
          }
        >
          {t}
        </button>
      ))}
    </div>
  )
}

/* ─── nav data ────────────────────────────────────────────────── */

const BIZ_LINKS: [string, string][] = [
  ["Restaurants", "#e05555"], ["Cafés & bakeries", "#e07030"], ["Bars & breweries", "#f97316"], ["Food trucks", "#fb923c"],
  ["Landscaping", "#50c8a0"], ["Lawn & irrigation", "#10b981"], ["Tree service", "#22c55e"], ["Pool service", "#06b6d4"],
  ["Auto repair", "#4a9edd"], ["Detailing & tint", "#3b82f6"], ["Towing", "#0ea5e9"], ["Tires & wheels", "#0089b4"],
  ["Salons & barbers", "#9b6edc"], ["Spas & med spas", "#8060e0"], ["Nail studios", "#8b5cf6"], ["Gyms & studios", "#a78bfa"],
  ["Pet grooming", "#f59e0b"], ["Veterinary", "#d97706"], ["Dental & clinics", "#ef4444"], ["Chiropractic", "#f43f5e"],
  ["Contractors", "#c47a2b"], ["HVAC & plumbing", "#64748b"], ["Cleaning services", "#ec4899"], ["Moving & storage", "#6366f1"],
]

const ADS_FEATURES = [
  ["Meta Ads", "Facebook and Instagram campaigns from the dashboard. Set a budget and a radius; AI writes and rotates the creative."],
  ["Google Business", "Your listing, hours, photos and menu stay current so local searches land on the right information."],
  ["SMS campaigns", "Offers and re-engagement to the list you already own, timed against your slow hours."],
  ["Spend guardrails", "Every budget change and price commitment waits for your approval. Nothing spends silently."],
]

const POST_FEATURES = [
  ["Content calendar", "A week of posts planned ahead, per channel, with gaps flagged before your feed goes quiet."],
  ["AI captions & hashtags", "Written in your brand tone from the photo and the occasion. Ready in seconds."],
  ["Best-time posting", "Published when your own audience is actually active, not on a generic schedule."],
  ["One push, three channels", "Instagram, Facebook and Google Business at once, with performance measured after."],
]

const BRAIN_DROPDOWN_FEATURES = [
  ["Sees what's coming", "Weather changes. Graduation weekends. Holidays. Local events. Seasonal demand. The Brain watches the signals that could affect your business before they become obvious."],
  ["Understands what it means for you", "The same event affects every business differently. The Brain connects each signal with your industry, location, customers and history to understand what actually matters."],
  ["Turns prediction into action", "More demand tomorrow? It can prepare posts, customer outreach, schedules, appointments, offers, staffing tasks, inventory reminders or phone-agent workflows before the rush arrives."],
  ["Asks before important decisions", "Budgets, pricing, major changes and customer promises wait for your approval. The Brain can prepare the decision. You keep the final word."],
]

function DropCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: [0.3, 0.7, 0.2, 1] }}
      style={{ transformOrigin: "50% 0" }}
      className="absolute inset-x-0 top-full hidden px-6 pt-2 lg:block"
    >
      <div
        className="mx-auto max-w-[var(--page-max)] overflow-hidden rounded-2xl border shadow-[0_24px_60px_rgba(13,17,23,.12)]"
        style={{ borderColor: C.subtle, background: C.surface }}
      >
        {children}
      </div>
    </motion.div>
  )
}

const MOBILE_SECTIONS: { name: string; href: string; items: string[] }[] = [
  { name: "Business", href: "#industries", items: BIZ_LINKS.map(([l]) => l) },
  { name: "Advertising", href: "#platform", items: ADS_FEATURES.map(([l]) => l) },
  { name: "Post Scheduling", href: "#platform", items: POST_FEATURES.map(([l]) => l) },
  { name: "Business Brain", href: "#brain", items: BRAIN_DROPDOWN_FEATURES.map(([l]) => l) },
]

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="max-h-[calc(100vh-64px)] overflow-y-auto border-t px-4 pb-6 pt-2 lg:hidden" style={{ borderColor: C.subtle }}>
      {MOBILE_SECTIONS.map((s) => (
        <div key={s.name} className="border-b" style={{ borderColor: C.subtle }}>
          <button
            type="button"
            aria-expanded={open === s.name}
            onClick={() => setOpen((cur) => (cur === s.name ? null : s.name))}
            className="flex w-full items-center justify-between py-3.5 text-[clamp(16px,1.25vw,22.4px)] font-bold"
            style={{ color: open === s.name ? C.red : C.text }}
          >
            {s.name}
            <ChevronDown className={`h-4 w-4 transition-transform ${open === s.name ? "rotate-180" : ""}`} />
          </button>
          {open === s.name && (
            <div className={`grid gap-x-3 pb-4 ${s.name === "Business" ? "grid-cols-2" : "grid-cols-1"}`}>
              {s.items.map((label) => {
                const dot = BIZ_LINKS.find(([l]) => l === label)?.[1]
                return (
                  <a key={label} href={s.href} onClick={onClose} className="flex items-center gap-2.5 rounded-lg px-1 py-2 text-[clamp(14px,1.09vw,19.6px)] font-semibold" style={{ color: C.text }}>
                    {dot && <span className="h-[7px] w-[7px] flex-none rounded-full" style={{ background: dot }} />}
                    {label}
                  </a>
                )
              })}
            </div>
          )}
        </div>
      ))}
      <a href="/#proof" onClick={onClose} className="block border-b py-3.5 text-[clamp(16px,1.25vw,22.4px)] font-bold" style={{ borderColor: C.subtle, color: C.text }}>Pricing</a>
      <div className="mt-5 grid gap-3">
        <Btn href={SIGNIN_URL} variant="dark">Sign In</Btn>
        <Btn href={SIGNUP_URL} variant="red">Explore CreAIve</Btn>
      </div>
    </div>
  )
}

/* ─── nav ─────────────────────────────────────────────────────── */

export function TopNav() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [scrollPct, setScrollPct] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [describe, setDescribe] = useState("")
  const describeText = describe.trim().slice(0, 1000)
  const describeHref = describeText ? `${SIGNUP_URL}?describe=${encodeURIComponent(describeText)}` : SIGNUP_URL

  useEffect(() => {
    function onScroll() {
      const el = document.scrollingElement || document.documentElement
      const max = el.scrollHeight - el.clientHeight
      setScrollPct(max > 0 ? (el.scrollTop / max) * 100 : 0)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function toggle(name: string) {
    setOpenMenu((cur) => (cur === name ? null : name))
  }

  const navBtn = (name: string, label: string) => (
    <button
      type="button"
      aria-expanded={openMenu === name}
      onMouseEnter={() => setOpenMenu(name)}
      onClick={() => toggle(name)}
      className="relative inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[clamp(15px,1.17vw,21px)] font-bold transition-colors"
      style={{ color: C.text }}
    >
      {openMenu === name && (
        <motion.span
          layoutId="nav-pill"
          className="absolute inset-0 -z-10 rounded-full"
          style={{ background: "rgba(13,17,23,0.065)" }}
          transition={{ duration: 0.34, ease: [0.3, 0.7, 0.2, 1] }}
        />
      )}
      {label} <span className="text-[clamp(10px,0.78vw,14px)]" style={{ color: C.dim }}>&#9662;</span>
    </button>
  )

  return (
    <nav
      className="sticky top-0 z-[100] border-b"
      style={{ background: C.surface, borderColor: C.subtle }}
      onMouseLeave={() => setOpenMenu(null)}
      onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
    >
      <div className="absolute inset-x-0 -bottom-px h-0.5">
        <div className="h-full transition-[width] duration-75" style={{ width: `${scrollPct}%`, background: C.red }} />
      </div>
      <div className="mx-auto flex max-w-[var(--page-max)] items-center justify-between gap-x-6 px-[var(--gutter)] py-3.5">
        <div className="flex items-center gap-x-3">
          <a href="/" className="mr-3 flex flex-none items-center gap-2.5" onMouseEnter={() => setOpenMenu(null)}>
            <LogoMark />
            <Wordmark />
          </a>
          <div className="isolate hidden items-center gap-x-0.5 lg:flex">
            {navBtn("business", "Business")}
            {navBtn("ads", "Advertising")}
            {navBtn("posts", "Post Scheduling")}
            {navBtn("brain", "Business Brain")}
          </div>
        </div>
        <div className="hidden items-center gap-x-[18px] lg:flex" onMouseEnter={() => setOpenMenu(null)}>
          <a href="/#proof" className="text-[clamp(15px,1.17vw,21px)] font-semibold" style={{ color: C.dim }}>Pricing</a>
          <Btn href={SIGNIN_URL} variant="dark">Sign In</Btn>
          <Btn href={SIGNUP_URL} variant="red">Explore CreAIve</Btn>
        </div>
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-lg border lg:hidden"
          style={{ borderColor: C.subtle, color: C.text }}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}

      {openMenu === "business" && (
        <DropCard>
          <div className="mx-auto flex max-w-[var(--page-max)] flex-wrap gap-8 px-[var(--gutter)] pb-8 pt-7">
            <div className="max-w-[clamp(320px,25vw,448px)] flex-[1_1_min(100%,280px)]">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: C.red }} />
                <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.red }}>Every state, every city</span>
              </div>
              <div className="mb-2.5 text-[clamp(22px,1.72vw,30.8px)] font-black leading-[1.15] tracking-[-0.7px]" style={{ color: C.text }}>
                Name your business. We build the platform for it.
              </div>
              <p className="mb-4 text-[clamp(14px,1.09vw,19.6px)] leading-[1.7]" style={{ color: C.faint }}>
                Available across the entire United States. If your trade is not on this list, describe it in two sentences. The platform researches it and builds the workflows anyway.
              </p>
              <input
                type="text"
                placeholder="Search your trade, e.g. mobile dog wash, Tulsa OK"
                aria-label="Search your trade"
                value={describe}
                onChange={(e) => setDescribe(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") window.location.href = describeHref
                }}
                className="mb-3 box-border w-full rounded-[10px] border border-[#d8dce2] px-3.5 py-2.5 text-[clamp(14px,1.09vw,19.6px)] outline-none transition-colors duration-200 placeholder:text-[#8b949e] focus:border-[#800000]"
                style={{ background: C.bg, color: C.text }}
              />
              <a href={describeHref} className="text-[clamp(14px,1.09vw,19.6px)] font-bold" style={{ color: C.red }}>Describe your business &rarr;</a>
            </div>
            <div className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-x-3 gap-y-0.5 content-start">
              {BIZ_LINKS.map(([label, dot]) => (
                <a key={label} href="/#industries" className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[clamp(14px,1.09vw,19.6px)] font-semibold transition-colors hover:bg-[#f0f2f5]" style={{ color: C.text }}>
                  <span className="h-[7px] w-[7px] flex-none rounded-full" style={{ background: dot }} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </DropCard>
      )}

      {openMenu === "ads" && (
        <DropCard>
          <div className="mx-auto flex max-w-[var(--page-max)] flex-wrap gap-8 px-[var(--gutter)] pb-8 pt-7">
            <div className="flex-[1_1_min(100%,380px)]">
              <div className="mb-2.5 text-[clamp(22px,1.72vw,30.8px)] font-black leading-[1.15] tracking-[-0.7px]" style={{ color: C.text }}>Advertising, run for you</div>
              <p className="mb-4 max-w-[clamp(520px,40.62vw,728px)] text-[clamp(14px,1.09vw,19.6px)] leading-[1.7]" style={{ color: C.faint }}>
                Budget, audience, creative, and copy are all handled for you. Your spend goes straight to the platform; CreAIve takes no cut.
              </p>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-7 gap-y-4.5">
                {ADS_FEATURES.map(([ft, p]) => (
                  <div key={ft} className="border-t pt-3.5" style={{ borderColor: C.subtle }}>
                    <div className="mb-1.5 text-[clamp(15px,1.17vw,21px)] font-extrabold" style={{ color: C.text }}>{ft}</div>
                    <p className="text-[clamp(13px,1.02vw,18.2px)] leading-[1.65]" style={{ color: C.faint }}>{p}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3.5 border-t pt-5" style={{ borderColor: C.subtle }}>
                <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.3px]" style={{ color: C.dim }}>Runs on</span>
                {["Meta", "Facebook", "Instagram", "Google"].map((l) => (
                  <span key={l} className="flex h-10 w-28 items-center justify-center rounded-lg border text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ borderColor: C.subtle, background: C.bg, color: C.dim }}>{l}</span>
                ))}
              </div>
            </div>
            <div className="max-w-[clamp(360px,28.12vw,504px)] flex-[1_1_min(100%,260px)]">
              <div className="flex h-[200px] items-center justify-center overflow-hidden rounded-xl border text-center text-[clamp(12px,0.94vw,16.8px)] font-semibold" style={{ borderColor: C.subtle, background: C.bg, color: C.dim }}>
                <img src="/redesign/ph/menu-advertising.png" alt="Ads manager" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </DropCard>
      )}

      {openMenu === "posts" && (
        <DropCard>
          <div className="mx-auto flex max-w-[var(--page-max)] flex-wrap gap-8 px-[var(--gutter)] pb-8 pt-7">
            <div className="flex-[1_1_min(100%,380px)]">
              <div className="mb-2.5 text-[clamp(22px,1.72vw,30.8px)] font-black leading-[1.15] tracking-[-0.7px]" style={{ color: C.text }}>Post scheduling on autopilot</div>
              <p className="mb-4 max-w-[clamp(520px,40.62vw,728px)] text-[clamp(14px,1.09vw,19.6px)] leading-[1.7]" style={{ color: C.faint }}>
                A crew photo or a special becomes a finished, scheduled post. Your feed stays active on the days you are slammed.
              </p>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-7 gap-y-4.5">
                {POST_FEATURES.map(([ft, p]) => (
                  <div key={ft} className="border-t pt-3.5" style={{ borderColor: C.subtle }}>
                    <div className="mb-1.5 text-[clamp(15px,1.17vw,21px)] font-extrabold" style={{ color: C.text }}>{ft}</div>
                    <p className="text-[clamp(13px,1.02vw,18.2px)] leading-[1.65]" style={{ color: C.faint }}>{p}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3.5 border-t pt-5" style={{ borderColor: C.subtle }}>
                <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.3px]" style={{ color: C.dim }}>Runs on</span>
                {["Instagram", "Facebook", "Google Business"].map((l) => (
                  <span key={l} className="flex h-10 w-28 items-center justify-center rounded-lg border text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ borderColor: C.subtle, background: C.bg, color: C.dim }}>{l}</span>
                ))}
              </div>
            </div>
            <div className="max-w-[clamp(360px,28.12vw,504px)] flex-[1_1_min(100%,260px)]">
              <div className="flex h-[200px] items-center justify-center overflow-hidden rounded-xl border text-center text-[clamp(12px,0.94vw,16.8px)] font-semibold" style={{ borderColor: C.subtle, background: C.bg, color: C.dim }}>
                <img src="/redesign/ph/menu-scheduling.png" alt="Content calendar" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </DropCard>
      )}

      {openMenu === "brain" && (
        <DropCard>
          <div className="mx-auto flex flex-wrap gap-8 px-[var(--gutter)] pb-6.5 pt-7" style={{ maxWidth: "var(--page-max)" }}>
            <div className="max-w-[clamp(360px,28.12vw,504px)] flex-[1_1_min(100%,300px)]">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: C.purple }} />
                <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.purple }}>Business Brain</span>
              </div>
              <div className="mb-2.5 text-balance text-[clamp(22px,1.72vw,30.8px)] font-black leading-[1.15] tracking-[-0.7px]" style={{ color: C.text }}>
                It understands your business. Sees what&rsquo;s coming. Acts before you have to.
              </div>
              <p className="mb-4 text-[clamp(14px,1.09vw,19.6px)] leading-[1.7]" style={{ color: C.faint }}>
                The Brain learns your business, customers, location, history and daily patterns. Then it combines them with weather, seasons, holidays, local events and changing demand to anticipate what may happen next, and prepares your business for it.
              </p>
              <a href="/#brain" className="text-[clamp(13px,1.02vw,18.2px)] font-extrabold" style={{ color: C.purple }}>See how the Brain thinks &rarr;</a>
            </div>
            <div className="grid flex-[1_1_min(100%,420px)] grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] content-start gap-x-7 gap-y-4.5">
              {BRAIN_DROPDOWN_FEATURES.map(([ft, p]) => (
                <div key={ft} className="border-t pt-3.5" style={{ borderColor: C.subtle }}>
                  <div className="mb-1.5 text-[clamp(15px,1.17vw,21px)] font-extrabold" style={{ color: C.text }}>{ft}</div>
                  <p className="text-[clamp(13px,1.02vw,18.2px)] leading-[1.65]" style={{ color: C.faint }}>{p}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t" style={{ borderColor: C.subtle }}>
            <div className="mx-auto flex flex-wrap items-center gap-x-3 gap-y-2 px-[var(--gutter)] py-3.5" style={{ maxWidth: "var(--page-max)" }}>
              {["SIGNAL", "UNDERSTAND", "PREDICT", "PLAN", "ACT"].map((s) => (
                <span key={s} className="contents">
                  <span className="text-[clamp(12px,0.86vw,15.4px)] font-black tracking-[1.6px]" style={{ color: C.text }}>{s}</span>
                  <span className="text-[clamp(12px,0.94vw,16.8px)] font-extrabold" style={{ color: C.faint }}>&rarr;</span>
                </span>
              ))}
              <span className="text-[clamp(12px,0.86vw,15.4px)] font-black tracking-[1.6px]" style={{ color: C.purple }}>LEARN</span>
            </div>
          </div>
        </DropCard>
      )}
    </nav>
  )
}

/* ─── hero ────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="border-b px-[var(--gutter)] py-[clamp(64px,7vw,145.6px)] pb-[clamp(56px,6vw,123.2px)] text-center" style={{ background: C.bg, borderColor: C.subtle }}>
      <div className="mx-auto max-w-[var(--page-max)]">
        <div className="mb-6 inline-flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: C.red }} />
          <span className="text-[clamp(12px,0.94vw,16.8px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.faint }}>
            CreAIve Labs &middot; The AI operating system for local business
          </span>
        </div>
        <h1 className="mx-auto mb-6 text-balance text-[clamp(38px,7.4vw,145.6px)] font-black uppercase leading-[.96] tracking-[-2.8px]" style={{ color: C.text }}>
          Your business runs itself. <span style={{ color: C.red }}>You run the business.</span>
        </h1>
        <p className="mx-auto mb-4.5 max-w-[clamp(760px,59.38vw,1064px)] text-[clamp(17px,2vw,29.4px)] font-semibold leading-[1.55]" style={{ color: C.dim }}>
          CreAIve Labs is one AI operating system built around your trade. It answers your phone, books your customers, runs your ads, posts to your socials, tracks every dollar, and tells you what your business needs next.
        </p>
        <p className="mx-auto mb-8.5 max-w-[clamp(700px,54.69vw,980px)] text-[clamp(16px,1.25vw,22.4px)] leading-[1.7]" style={{ color: C.faint }}>
          You get your own dashboard, built for your trade and carrying your business name. It runs on its own, it keeps you in the loop, and it hands you a clean report at the end of every day and every month. One login, one product, no third-party software and no agency.
        </p>
        <p className="mx-auto mb-8.5 max-w-[clamp(620px,48.44vw,868px)] text-[clamp(15px,1.17vw,21px)] font-semibold leading-[1.6]" style={{ color: C.dim }}>
          No spreadsheets. No data entry. No math. Your numbers are calculated for you, and your whole business lives in one app on your phone.
        </p>
        <div className="mb-3.5 flex flex-wrap justify-center gap-3.5">
          <Btn href={SIGNUP_URL} variant="red" size="lg">Explore CreAIve &rarr;</Btn>
          <Btn href={SIGNIN_URL} variant="dark" size="lg">Talk to Us &rarr;</Btn>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-[clamp(13px,1.02vw,18.2px)] font-semibold" style={{ color: C.dim }}>
          <span>Free to start</span><span style={{ color: C.border }}>&middot;</span>
          <span>No developer</span><span style={{ color: C.border }}>&middot;</span>
          <span>No contracts</span>
        </div>

        <div className="mt-[clamp(40px,5vw,89.6px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-7 gap-y-6 text-left">
          {[
            ["AI Phone Agent", "It answers every call, day and night. It books the job, takes the order, and writes down who called."],
            ["Operations", "Reservations, jobs, orders, staff shifts, and your crew in the field. All of it in one place."],
            ["Advertising", "Your Facebook and Instagram ads are written, launched, and adjusted for you. Your budget goes straight to the ad platform."],
            ["Post Scheduling", "A photo or a special becomes a finished post with a caption, scheduled for when your customers are online."],
            ["Business Brain", "It learns your business, finds what you are missing, fixes the small things itself, and asks you before it spends money."],
          ].map(([ft, p]) => (
            <div key={ft} className="border-t-2 pt-3.5" style={{ borderColor: C.text }}>
              <div className="mb-1.5 text-[clamp(14px,1.09vw,19.6px)] font-extrabold" style={{ color: C.text }}>{ft}</div>
              <p className="text-[clamp(13px,1.02vw,18.2px)] leading-[1.65]" style={{ color: C.faint }}>{p}</p>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(38px,5vw,84px)] overflow-hidden rounded-2xl border text-left" style={{ borderColor: C.subtle, background: C.surface }}>
          <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: C.raised }}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: C.subtle }} />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: C.subtle }} />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: C.subtle }} />
            <span className="ml-2 text-[clamp(12px,0.86vw,15.4px)]" style={{ color: C.dim }}>app.creaivelabs.com/dashboard/your-business</span>
          </div>
          <img src="/redesign/shots/fieldos-scan.png" alt="creAIve FieldOS AI Property Scan" className="block h-auto w-full" />
        </div>
        <p className="mt-3.5 text-left text-[clamp(14px,1.09vw,19.6px)] font-semibold" style={{ color: C.dim }}>
          Every business gets its own dashboard, generated for its trade and named after it. Automated end to end, around the clock.
        </p>
        <div className="mt-5.5 flex flex-wrap items-center justify-center gap-x-5.5 gap-y-2.5">
          {["2,280 sq ft measured from the air", "Debris and edges flagged", "$68 estimate ready to send", "Nobody drove out"].map((f, i) => (
            <span key={f} className="contents">
              {i > 0 && <span className="h-1 w-1 rounded-full" style={{ background: C.subtle }} />}
              <span className="text-[clamp(12.5px,0.98vw,17.5px)]" style={{ color: i === 0 ? C.text : C.faint, fontWeight: i === 0 ? 700 : 400 }}>{f}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── ticker ──────────────────────────────────────────────────── */

function Ticker() {
  const words = ["Restaurants", "Landscaping", "Auto repair", "Salons & gyms"]
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), 3500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="border-b" style={{ borderColor: C.subtle, background: C.surface }}>
      <div className="mx-auto flex max-w-[var(--page-max)] flex-wrap items-center justify-between gap-x-7 gap-y-4 px-[var(--gutter)] py-5.5">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="text-[clamp(12px,0.94vw,16.8px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.dim }}>Built for</span>
          <span className="min-w-[190px] text-[clamp(14px,1.09vw,19.6px)] font-extrabold uppercase tracking-[1.2px]" style={{ color: C.text }}>{words[idx]}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5.5 gap-y-3 text-[clamp(14px,1.09vw,19.6px)] font-semibold" style={{ color: C.faint }}>
          <span>AI Phone</span><span style={{ color: C.border }}>&middot;</span>
          <span>Operations</span><span style={{ color: C.border }}>&middot;</span>
          <span>Growth</span><span style={{ color: C.border }}>&middot;</span>
          <span>Business Intelligence</span>
        </div>
      </div>
    </div>
  )
}

/* ─── orbit / business types ─────────────────────────────────── */

const ORBIT_TYPES: [string, string, string][] = [
  ["Café", "#e07030", "/redesign/ph/biz-caf.png"],
  ["Restaurant", "#e05555", "/redesign/ph/biz-restaurant.png"],
  ["Landscaping", "#50c8a0", "/redesign/ph/biz-landscaping.png"],
  ["Auto Repair", "#4a9edd", "/redesign/ph/biz-auto-repair.png"],
  ["Salon", "#9b6edc", "/redesign/ph/biz-salon.png"],
  ["Gym & Studio", "#22c55e", "/redesign/ph/biz-gym-studio.png"],
  ["Pet Grooming", "#f59e0b", "/redesign/ph/biz-pet-grooming.png"],
  ["Clinic", "#0ea5e9", "/redesign/ph/biz-clinic.png"],
  ["Contractor", "#c47a2b", "/redesign/ph/biz-contractor.png"],
  ["Food Truck", "#fb923c", "/redesign/ph/biz-food-truck.png"],
  ["Spa & Wellness", "#8060e0", "/redesign/ph/biz-spa-wellness.png"],
  ["Cleaning Co.", "#ec4899", "/redesign/ph/biz-cleaning-co.png"],
]

const TILE_W = "clamp(150px,15vw,291.2px)"

function OrbitSection() {
  const stageRef = useRef<HTMLDivElement>(null)

  // Ported from the design: tiles drift around an ellipse; scrolling adds
  // energy that decays back to a steady drift. Layout is measured only on
  // resize so the frame loop never forces a synchronous reflow.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const tiles = Array.from(stage.querySelectorAll<HTMLElement>("[data-orbit-tile]"))
    if (!tiles.length) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const n = tiles.length
    const TAU = Math.PI * 2
    const BASE = 0.15
    let angle = 0
    let vel = BASE
    let boost = 0
    let rx = 0
    let ry = 0
    let lastTop: number | null = null
    let lastT = performance.now()
    let raf = 0
    const zCache = new Array(n).fill(-1)

    const measure = () => {
      rx = Math.min(stage.clientWidth * 0.4, 400)
      ry = Math.min(stage.clientHeight * 0.34, 190)
    }
    const place = () => {
      for (let i = 0; i < n; i++) {
        const a = angle + (i / n) * TAU
        const sin = Math.sin(a)
        const d = (sin + 1) / 2
        const sc = 0.66 + d * 0.34
        const el = tiles[i]
        el.style.transform = `translate3d(${(Math.cos(a) * rx).toFixed(2)}px,${(sin * ry).toFixed(2)}px,0) scale(${sc.toFixed(4)})`
        el.style.opacity = (0.38 + d * 0.62).toFixed(3)
        const z = 10 + Math.round(d * 9)
        if (z !== zCache[i]) {
          el.style.zIndex = String(z)
          zCache[i] = z
        }
      }
    }
    const onResize = () => {
      measure()
      place()
    }
    measure()
    place()
    window.addEventListener("resize", onResize)
    if (reduced) return () => window.removeEventListener("resize", onResize)

    const onScroll = () => {
      const top = window.scrollY
      if (lastTop !== null) boost += (top - lastTop) * 0.01
      lastTop = top
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    const tick = (now: number) => {
      const dt = Math.min(50, now - lastT) / 1000
      lastT = now
      const r = stage.getBoundingClientRect()
      if (r.bottom > -80 && r.top < window.innerHeight + 80) {
        boost *= Math.pow(0.004, dt)
        const target = BASE + Math.max(-2, Math.min(2, boost))
        vel += (target - vel) * (1 - Math.pow(0.0015, dt))
        angle = (angle + vel * dt) % TAU
        place()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <section id="orbit" className="overflow-hidden border-b px-[var(--gutter)] py-[clamp(72px,8vw,162.4px)]" style={{ background: C.bg, borderColor: C.subtle }}>
      <div className="mx-auto max-w-[var(--page-max)]">
        <div className="mx-auto mb-[clamp(28px,4vw,61.6px)] max-w-[clamp(720px,56.25vw,1008px)] text-center">
          <Eyebrow color={C.red} wash={C.surface}>One core, every trade</Eyebrow>
          <h2 className="mb-[18px] text-[clamp(30px,4vw,72.8px)] font-black leading-[1.06] tracking-[-1.6px]" style={{ color: C.text }}>
            Your own custom system. Not a shared one.
          </h2>
          <p className="text-[clamp(17px,1.33vw,23.8px)] leading-[1.7]" style={{ color: C.faint }}>
            Every business that signs up gets its own dashboard, generated for its trade and named after it. Your operations, your notes, your customers, your reports. Nothing shared, nothing third-party.
          </p>
        </div>

        <div ref={stageRef} className="relative mx-auto h-[clamp(420px,54vw,868px)] max-w-[clamp(980px,76.56vw,1372px)]">
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 w-[min(60%,340px)] -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="inline-flex flex-col items-center gap-3 rounded-[18px] border px-[30px] py-[26px] shadow-[0_14px_44px_rgba(13,17,23,0.12)]" style={{ background: C.surface, borderColor: C.border }}>
              <span className="text-[clamp(10px,0.78vw,14px)] font-extrabold uppercase tracking-[1.8px]" style={{ color: C.dim }}>Built by</span>
              <span className="text-[clamp(22px,2.6vw,44.8px)] font-black leading-none tracking-[-1px]" style={{ color: C.text }}>
                Cre<span style={{ color: C.red }}>AI</span>ve Labs
              </span>
              <span className="text-[clamp(12px,0.94vw,16.8px)] font-bold leading-[1.5] tracking-[0.3px]" style={{ color: C.faint }}>
                One platform.<br />A different OS for each business.
              </span>
            </div>
          </div>
          {ORBIT_TYPES.map(([name, dot, img], i) => (
            <div
              key={name}
              data-orbit-tile={i}
              className="absolute left-1/2 top-1/2 overflow-hidden rounded-xl border shadow-[0_6px_20px_rgba(13,17,23,0.08)]"
              style={{
                width: TILE_W,
                margin: `calc(${TILE_W} * -0.357) 0 0 calc(${TILE_W} * -0.5)`,
                borderColor: C.subtle,
                background: C.surface,
                willChange: "transform, opacity",
              }}
            >
              <div className="relative aspect-[420/300]"><Shot src={img} alt={name} /></div>
              <div className="flex items-center gap-2 border-t px-[11px] py-[9px]" style={{ borderColor: C.subtle }}>
                <span className="h-[7px] w-[7px] flex-none rounded-full" style={{ background: dot }} />
                <span className="text-[clamp(12px,0.94vw,16.8px)] font-extrabold tracking-[.2px]" style={{ color: C.text }}>{name}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(26px,4vw,58.8px)] text-center">
          <p className="mb-2.5 text-[clamp(17px,2vw,29.4px)] font-extrabold tracking-[-.4px]" style={{ color: C.text }}>
            An operating system for the business it was built for.
          </p>
          <p className="mx-auto max-w-[clamp(620px,48.44vw,868px)] text-[clamp(15px,1.17vw,21px)] leading-[1.7]" style={{ color: C.faint }}>
            You never touch a spreadsheet and you never do the math. It runs your day, keeps you in the loop, and hands you a clean report at the close of each day, each week, and each month.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─── daily check-in + cost toggle ───────────────────────────── */

const INFO_CARDS: [string, string, string, string, string][] = [
  ["/redesign/ph/photo-ai-agent.png", "AI agent confirming a payment, updating inventory, emailing the receipt and recording the workflow", "You do not need to be technical", "Every dashboard comes with its own AI agent. It watches the whole workflow, front to back, and runs it. You do not configure it, connect it, or learn it. There is nothing technical to understand and no settings to get wrong.", "#brain"],
  ["/redesign/ph/photo-reports-upload.png", "Photo: an owner reviewing numbers on a laptop", "Run your business", "Sales, jobs, crew hours, and campaign results are tracked as they happen. At the end of the day, week, and month you get one clean report in plain language.", "#platform"],
  ["/redesign/ph/photo-loyalty-upload.png", "Photo: a customer being greeted at the front desk", "Keep customers coming back", "Reminders, offers, and review requests go out on their own. Customers who go quiet are flagged before you lose them.", "#platform"],
]

const COST_ROWS: [string, string, string, "in" | "int" | "soon"][] = [
  ["Social media management", "$299–5,200/mo", "AI schedules and posts daily", "in"],
  ["Review management", "$200–500/mo", "AI monitors and replies", "in"],
  ["Booking & scheduling", "$79–300/mo", "Reservations, jobs, staff shifts", "in"],
  ["Phone answering service", "$500–3,000/mo", "AI phone agent, 24/7", "in"],
  ["Marketing agency / freelancer", "$1,500–5,000/mo", "AI writes, runs and measures campaigns", "in"],
  ["Analytics & BI", "$99–500/mo", "Business Brain and dashboards", "in"],
  ["Ads manager", "Agency fee + spend", "Meta campaigns from the dashboard", "int"],
  ["Payments & kitchen display", "$75–150/mo + fees", "Stripe and KDS", "soon"],
]

const TAG_STYLE: Record<string, { label: string; color: string }> = {
  in: { label: "Built in", color: C.green },
  int: { label: "Integration", color: C.blue },
  soon: { label: "Coming soon", color: "#9a6a00" },
}

function DailyCheckin() {
  const [costOpen, setCostOpen] = useState(false)
  return (
    <section className="px-[var(--gutter)] py-[clamp(64px,7vw,145.6px)]">
      <div className="mx-auto" style={{ maxWidth: "var(--page-max)" }}>
        <div className="mb-[clamp(38px,5vw,78.4px)] max-w-[clamp(720px,56.25vw,1008px)]">
          <Eyebrow color={C.red} border="#f3d0d0">Your daily check-in</Eyebrow>
          <SecTitle>Open it once a day and see exactly what is happening.</SecTitle>
          <p className="text-[clamp(18px,1.41vw,25.2px)] leading-[1.7]" style={{ color: C.faint }}>
            You do not have to chase anything. Every call, job, order, post, review, and dollar lands in one dashboard, and the platform tells you what changed while you were working.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
          {INFO_CARDS.map(([img, alt, title, body, href]) => (
            <div key={title} className="flex flex-col border" style={{ borderColor: C.subtle, background: C.surface }}>
              <div className="h-[230px]"><Shot src={img} alt={alt} /></div>
              <div className="flex flex-1 flex-col gap-3 px-6 pb-6 pt-6.5">
                <h3 className="text-[clamp(22px,1.72vw,30.8px)] font-extrabold tracking-[-.5px]" style={{ color: C.text }}>{title}</h3>
                <p className="flex-1 text-[clamp(15px,1.17vw,21px)] leading-[1.65]" style={{ color: C.faint }}>{body}</p>
                <a href={href} className="text-[clamp(15px,1.17vw,21px)] font-bold" style={{ color: C.red }}>{title === "You do not need to be technical" ? "Your AI agent" : title === "Run your business" ? "Tracking and reporting" : "Customer loyalty"}</a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(46px,6vw,100.8px)]">
          <h3 className="mb-6.5 text-[clamp(22px,2.6vw,42px)] font-black tracking-[-.9px]" style={{ color: C.text }}>
            The three questions owners ask first
          </h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-x-8 gap-y-6">
            {[
              ["Do I need to understand the technical side?", "No. There is no code, no setup, no math, and no accounting to learn. You describe your business in plain words and the platform builds and runs itself around it."],
              ["What do I actually get at the end of the day?", "One clean report. What came in, what went out, what your crew did, how your posts performed, and what needs your attention tomorrow."],
              ["Is it really built for my trade?", "Yes. Your dashboard is generated for your business and carries your name. A landscaper and a restaurant get different workflows, not the same template in a different color."],
            ].map(([q, a]) => (
              <div key={q} className="border-t-2 pt-3.5" style={{ borderColor: C.text }}>
                <div className="mb-2 text-[clamp(15px,1.17vw,21px)] font-extrabold" style={{ color: C.text }}>{q}</div>
                <p className="text-[clamp(14px,1.09vw,19.6px)] leading-[1.7]" style={{ color: C.faint }}>{a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,84px)] flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="max-w-[clamp(560px,43.75vw,784px)] text-[clamp(16px,1.25vw,22.4px)] leading-[1.7]" style={{ color: C.faint }}>
            Right now that work is split across eight logins and eight separate bills. Here is what those subscriptions cost.
          </p>
          <button
            onClick={() => setCostOpen((o) => !o)}
            className="inline-flex items-center gap-2.5 rounded-xl border px-5 py-3.5 text-[clamp(14px,1.09vw,19.6px)] font-bold"
            style={{ borderColor: C.border, color: C.text, boxShadow: "inset 0 1px 0 rgba(255,255,255,.9), 0 1px 3px rgba(13,17,23,.10)" }}
          >
            {costOpen ? "Hide the subscription math" : "See the subscription math"}
            <span className="text-[clamp(17px,1.33vw,23.8px)] transition-transform" style={{ color: C.red, transform: costOpen ? "rotate(45deg)" : "none" }}>+</span>
          </button>
        </div>
      </div>

      {costOpen && (
        <div className="mx-auto mt-11 overflow-hidden rounded-2xl border" style={{ maxWidth: "clamp(1020px,79.69vw,1428px)", borderColor: C.subtle, background: C.surface }}>
          <div className="flex items-center justify-between gap-4 border-b px-5.5 py-4" style={{ borderColor: C.raised, background: C.bg }}>
            <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.faint }}>What those subscriptions cost</span>
            <span className="text-[clamp(12px,0.86vw,15.4px)]" style={{ color: C.dim }}>Published vendor list pricing &middot; ranges by plan</span>
          </div>
          {COST_ROWS.map(([name, price, note, tag]) => (
            <div key={name} className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] items-center gap-x-4.5 gap-y-1.5 border-b px-5.5 py-3.5" style={{ borderColor: C.raised }}>
              <span className="text-[clamp(14px,1.09vw,19.6px)] font-bold" style={{ color: C.text }}>{name}</span>
              <span className="text-[clamp(13px,1.02vw,18.2px)] font-extrabold" style={{ color: C.red }}>{price}</span>
              <span className="text-[clamp(13px,1.02vw,18.2px)]" style={{ color: C.faint }}>{note} <span className="font-bold" style={{ color: TAG_STYLE[tag].color }}>{TAG_STYLE[tag].label}</span></span>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5.5 py-5" style={{ background: "#fdf3f3", borderTop: `1px solid #f3d9d9` }}>
            <div>
              <div className="mb-1 text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.2px]" style={{ color: C.dim }}>Typical stack today</div>
              <div className="text-[clamp(26px,2.03vw,36.4px)] font-black" style={{ color: C.red }}>$2,800&ndash;9,650<span className="text-[clamp(14px,1.09vw,19.6px)] font-bold" style={{ color: C.dim }}>/mo</span></div>
            </div>
            <div>
              <div className="mb-1 text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.2px]" style={{ color: C.dim }}>With CreAIve</div>
              <div className="text-[clamp(26px,2.03vw,36.4px)] font-black" style={{ color: C.green }}>Usage only<span className="text-[clamp(14px,1.09vw,19.6px)] font-bold" style={{ color: C.dim }}> &middot; call minutes, SMS, your ad spend</span></div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

/* ─── platform (Operate / Grow / Understand) ─────────────────── */

const LAYERS = [
  {
    name: "Operate", color: C.green, desc: "The day-to-day. Calls answered, work scheduled, crew accounted for.",
    items: [
      ["AI Phone Agent", "Answers every call 24/7, books, and takes orders. Your front desk never sleeps."],
      ["Orders & jobs", "QR table ordering, delivery, pickup, or field jobs. One queue, one context."],
      ["Reservations", "Every booking in one calendar, filled by the phone agent around the clock."],
      ["Crew Portal", "Clock in and out, submit job photos, and log expenses from a phone in the field."],
      ["Staff scheduling", "Build shifts, set availability, notify the crew. Everyone sees it before you ask."],
      ["Customer Memory", "Profiles build themselves from calls and visits. Nothing gets re-asked."],
    ], runsOn: null as string[] | null,
  },
  {
    name: "Grow", color: C.red, desc: "Your marketing agency, replaced. Content, ads, reviews, and the listing.",
    items: [
      ["AI Content Creator", "Describe the special. AI writes the caption, picks hashtags, schedules the post."],
      ["Meta Ads · Integration", "Set a budget and a radius. Your spend goes straight to Meta. We take no cut."],
      ["Review automation", "Every review gets a professional reply the moment it lands."],
      ["Content Calendar", "A week of posts planned ahead. Your feed never goes quiet."],
      ["SMS campaigns", "Reminders, offers, and re-engagement to the list you already own."],
      ["Google Business · Integration", "Hours, photos, and menu synced so customers find the right information."],
    ], runsOn: ["Meta", "Facebook", "Instagram", "Google"],
  },
  {
    name: "Understand", color: C.purple, desc: "The intelligence layer that turns your own data into the next decision.",
    items: [
      ["Business Brain", "Ask anything about your business. It knows your menu, crew, and history."],
      ["Forecasting", "Demand, workload, and staffing predicted from weather, events, and history."],
      ["Analytics", "Revenue, jobs, crew activity, and campaign performance in one view."],
      ["Recommendations", "Owner-ready actions with the reason and the confidence attached."],
      ["Retention Engine", "Flags customers going quiet and drafts the outreach before they are gone."],
      ["Cost & usage", "Call minutes, messages, and ad spend, itemized. No surprise invoice."],
    ], runsOn: null as string[] | null,
  },
]

function PlatformSection() {
  const [active, setActive] = useState(0)
  const layer = LAYERS[active]
  return (
    <section id="platform" className="border-t px-[var(--gutter)] py-[clamp(80px,8vw,168px)]" style={{ borderColor: C.subtle, background: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: "var(--page-max)" }}>
        <div className="mb-11 max-w-[clamp(620px,48.44vw,868px)]">
          <Eyebrow color={C.red} border="#f3d0d0">The platform</Eyebrow>
          <SecTitle>Three jobs. One system.</SecTitle>
          <p className="text-[clamp(18px,1.41vw,25.2px)] leading-[1.7]" style={{ color: C.faint }}>
            Every capability belongs to one of three jobs. Operate the business, grow the business, understand the business. Nothing floats on its own.
          </p>
        </div>
        <TabRow tabs={LAYERS.map((l) => l.name)} active={active} onSelect={setActive} />
        <div className="rounded-2xl border p-[clamp(22px,3vw,47.6px)]" style={{ borderColor: C.subtle, background: C.surface }}>
          <div className="mb-6.5 flex flex-wrap items-baseline gap-3.5">
            <span className="text-[clamp(22px,1.72vw,30.8px)] font-black tracking-[-.5px]" style={{ color: layer.color }}>{layer.name}</span>
            <span className="text-[clamp(15px,1.17vw,21px)]" style={{ color: C.faint }}>{layer.desc}</span>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-x-8 gap-y-5">
            {layer.items.map(([ft, p]) => {
              const [title, tag] = ft.split(" · ")
              return (
                <div key={ft} className="border-t pt-3.5" style={{ borderColor: C.subtle }}>
                  <div className="mb-1.5 text-[clamp(15px,1.17vw,21px)] font-extrabold" style={{ color: C.text }}>
                    {title}{tag && <span className="ml-2 text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ color: C.blue }}>{tag}</span>}
                  </div>
                  <p className="text-[clamp(14px,1.09vw,19.6px)] leading-[1.65]" style={{ color: C.faint }}>{p}</p>
                </div>
              )
            })}
          </div>
          {layer.runsOn && (
            <div className="mt-6.5 flex flex-wrap items-center gap-x-6 gap-y-3.5 border-t pt-5" style={{ borderColor: C.subtle }}>
              <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.3px]" style={{ color: C.dim }}>Runs on</span>
              {layer.runsOn.map((l) => (
                <span key={l} className="flex h-10 w-28 items-center justify-center rounded-lg border text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ borderColor: C.subtle, background: C.bg, color: C.dim }}>{l}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─── industries ──────────────────────────────────────────────── */

type SideItem = { label: string; state: "active" | "emph" | "faint" }

type Industry = {
  tab: string
  app: string
  color: string
  pages: string
  chips: string[]
  bullets: string[]
  devicePath: string
  deviceImg: string
  sideItems: SideItem[]
}

const INDUSTRIES: Industry[] = [
  {
    tab: "Restaurant", app: "RestoAI", color: "#e05555", pages: "23 pages, generated for this trade",
    chips: ["Floor View", "Orders", "Reservations", "Menu", "Prep Sheet", "Waste Log"],
    bullets: [
      "Tonight is planned from weather, local events, bookings, and your own sales history.",
      "Orders from the phone, the table QR, and delivery land in one queue.",
      "The prep sheet and the staffing call update themselves when the forecast moves.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/restaurant", deviceImg: "/redesign/ph/proof-resto.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Setup Guide", state: "faint" }, { label: "Live Sales", state: "faint" },
      { label: "Orders", state: "emph" }, { label: "Floor View", state: "emph" }, { label: "Reservations", state: "emph" },
      { label: "Menu", state: "emph" }, { label: "Inventory", state: "faint" }, { label: "Prep Sheet", state: "emph" },
      { label: "Analytics", state: "faint" }, { label: "Expenses", state: "faint" }, { label: "Loyalty", state: "faint" },
      { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" }, { label: "Inquiries", state: "faint" },
      { label: "Waste Log", state: "emph" }, { label: "Call Logs", state: "faint" }, { label: "Marketing", state: "faint" },
      { label: "SMS Campaigns", state: "faint" }, { label: "Reviews", state: "faint" }, { label: "Business Brain", state: "faint" },
      { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Pet Grooming", app: "GroomAI", color: "#f59e0b", pages: "20 pages, generated for this trade",
    chips: ["Services & Pricing", "Schedule", "Predict & Prevent", "Loyalty"],
    bullets: [
      "Every appointment, groomer, and station is on one schedule.",
      "Predict and Prevent flags the clients who are about to lapse, and drafts the outreach.",
      "Repeat visits and packages are tracked without a punch card.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/pet-grooming", deviceImg: "/redesign/ph/biz-pet-grooming.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Services & Pricing", state: "emph" },
      { label: "Inventory", state: "faint" }, { label: "Schedule", state: "emph" }, { label: "Prep Sheet", state: "faint" },
      { label: "Expenses", state: "faint" }, { label: "Waste Log", state: "faint" }, { label: "Customers", state: "faint" },
      { label: "Retention", state: "faint" }, { label: "Predict & Prevent", state: "emph" }, { label: "Call Logs", state: "faint" },
      { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "emph" }, { label: "Marketing", state: "faint" },
      { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" }, { label: "Business Brain", state: "faint" },
      { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Landscaping", app: "LawnAI", color: "#50c8a0", pages: "20 pages, generated for this trade",
    chips: ["Properties", "Quotes", "Crew & GPS", "Proof Photos"],
    bullets: [
      "An address becomes a satellite inspection and a measured quote, with no site visit.",
      "The crew is routed and tracked from the same screen that priced the job.",
      "Before and after photos come back from the field and become the review request.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/landscaping", deviceImg: "/redesign/ph/proof-lawn.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Properties", state: "emph" },
      { label: "Quotes", state: "emph" }, { label: "Schedule", state: "faint" }, { label: "Crew & GPS", state: "emph" },
      { label: "Proof Photos", state: "emph" }, { label: "Inventory", state: "faint" }, { label: "Expenses", state: "faint" },
      { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" }, { label: "Call Logs", state: "faint" },
      { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" }, { label: "Marketing", state: "faint" },
      { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" }, { label: "Business Brain", state: "faint" },
      { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Auto Repair", app: "AutoAI", color: "#4a9edd", pages: "21 pages, generated for this trade",
    chips: ["Vehicles", "Estimates", "Bays", "Parts", "Service Reminders"],
    bullets: [
      "Vehicle history and parts availability set the estimate before you quote it.",
      "Bays are scheduled against the work that is actually confirmed.",
      "Service reminders go out on mileage and time, on their own.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/auto-repair", deviceImg: "/redesign/ph/proof-auto.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Vehicles", state: "emph" },
      { label: "Estimates", state: "emph" }, { label: "Service Orders", state: "faint" }, { label: "Bays", state: "emph" },
      { label: "Parts", state: "emph" }, { label: "Service Reminders", state: "emph" }, { label: "Inventory", state: "faint" },
      { label: "Expenses", state: "faint" }, { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" },
      { label: "Call Logs", state: "faint" }, { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" },
      { label: "Marketing", state: "faint" }, { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" },
      { label: "Business Brain", state: "faint" }, { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Clinic", app: "ClinicAI", color: "#0ea5e9", pages: "21 pages, generated for this trade",
    chips: ["Appointments", "Providers", "Rooms", "Intake Forms", "Recalls"],
    bullets: [
      "Appointments, providers, and rooms are booked against real availability.",
      "Intake is collected before the visit, so the front desk is not retyping it.",
      "Recalls and follow-ups go out on schedule without anyone tracking a list.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/clinic", deviceImg: "/redesign/ph/dash-clinic.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Appointments", state: "emph" },
      { label: "Providers", state: "emph" }, { label: "Rooms", state: "emph" }, { label: "Intake Forms", state: "emph" },
      { label: "Recalls", state: "emph" }, { label: "Follow-Ups", state: "faint" }, { label: "Inventory", state: "faint" },
      { label: "Expenses", state: "faint" }, { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" },
      { label: "Call Logs", state: "faint" }, { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" },
      { label: "Marketing", state: "faint" }, { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" },
      { label: "Business Brain", state: "faint" }, { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Salon & Spa", app: "SalonAI", color: "#9b6edc", pages: "21 pages, generated for this trade",
    chips: ["Bookings", "Services & Pricing", "Stylists", "Packages", "Memberships"],
    bullets: [
      "Chairs, rooms, and stylists sit on one calendar you can read at a glance.",
      "Packages and memberships are tracked and renewed automatically.",
      "A soft afternoon triggers the right offer to the right regulars.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/salon-spa", deviceImg: "/redesign/ph/dash-salon.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Bookings", state: "emph" },
      { label: "Services & Pricing", state: "emph" }, { label: "Stylists", state: "emph" }, { label: "Rooms", state: "faint" },
      { label: "Packages", state: "emph" }, { label: "Memberships", state: "emph" }, { label: "Inventory", state: "faint" },
      { label: "Expenses", state: "faint" }, { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" },
      { label: "Call Logs", state: "faint" }, { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" },
      { label: "Marketing", state: "faint" }, { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" },
      { label: "Business Brain", state: "faint" }, { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Gym & Studio", app: "FitAI", color: "#22c55e", pages: "20 pages, generated for this trade",
    chips: ["Members", "Classes", "Trainers", "Check-Ins", "Memberships"],
    bullets: [
      "Class capacity, waitlists, and trainer shifts are managed in one place.",
      "Members who stop checking in are flagged before the renewal lapses.",
      "Win-back offers are drafted and sent without a campaign build.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/gym-studio", deviceImg: "/redesign/ph/dash-gym.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Members", state: "emph" },
      { label: "Classes", state: "emph" }, { label: "Trainers", state: "emph" }, { label: "Check-Ins", state: "emph" },
      { label: "Memberships", state: "emph" }, { label: "Inventory", state: "faint" }, { label: "Expenses", state: "faint" },
      { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" }, { label: "Call Logs", state: "faint" },
      { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" }, { label: "Marketing", state: "faint" },
      { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" }, { label: "Business Brain", state: "faint" },
      { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Contractor", app: "BuildAI", color: "#c47a2b", pages: "21 pages, generated for this trade",
    chips: ["Jobs", "Estimates", "Change Orders", "Materials", "Progress Photos"],
    bullets: [
      "Estimates, change orders, and job costs stay attached to the job itself.",
      "Materials and crew are scheduled against the work that is actually approved.",
      "Progress photos come off the site and into the customer update.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/contractor", deviceImg: "/redesign/ph/dash-contractor.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Jobs", state: "emph" },
      { label: "Estimates", state: "emph" }, { label: "Change Orders", state: "emph" }, { label: "Materials", state: "emph" },
      { label: "Crew & GPS", state: "faint" }, { label: "Progress Photos", state: "emph" }, { label: "Inventory", state: "faint" },
      { label: "Expenses", state: "faint" }, { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" },
      { label: "Call Logs", state: "faint" }, { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" },
      { label: "Marketing", state: "faint" }, { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" },
      { label: "Business Brain", state: "faint" }, { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Cleaning", app: "CleanAI", color: "#ec4899", pages: "20 pages, generated for this trade",
    chips: ["Routes", "Recurring Jobs", "Crew & GPS", "Checklists", "Supplies"],
    bullets: [
      "Recurring jobs and routes are built and optimized every morning.",
      "Arrival texts go out to every stop without anyone sending them.",
      "Checklists come back signed, so nothing is disputed later.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/cleaning", deviceImg: "/redesign/ph/dash-cleaning.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Revenue", state: "faint" }, { label: "Routes", state: "emph" },
      { label: "Recurring Jobs", state: "emph" }, { label: "Crew & GPS", state: "emph" }, { label: "Checklists", state: "emph" },
      { label: "Supplies", state: "emph" }, { label: "Inventory", state: "faint" }, { label: "Expenses", state: "faint" },
      { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" }, { label: "Call Logs", state: "faint" },
      { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" }, { label: "Marketing", state: "faint" },
      { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" }, { label: "Business Brain", state: "faint" },
      { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
  {
    tab: "Food Truck", app: "TruckAI", color: "#fb923c", pages: "20 pages, generated for this trade",
    chips: ["Locations", "Menu", "Preorders", "Prep Sheet", "Waste Log"],
    bullets: [
      "Tomorrow's location is chosen from weather, events, and what actually sold.",
      "Preorders open on their own and appear in the same queue as the window.",
      "Prep and restock quantities follow the forecast, not a guess.",
    ],
    devicePath: "app.creaivelabs.com/dashboard/food-truck", deviceImg: "/redesign/ph/dash-foodtruck.png",
    sideItems: [
      { label: "Overview", state: "active" }, { label: "Live Sales", state: "faint" }, { label: "Locations", state: "emph" },
      { label: "Menu", state: "emph" }, { label: "Preorders", state: "emph" }, { label: "Prep Sheet", state: "emph" },
      { label: "Waste Log", state: "emph" }, { label: "Inventory", state: "faint" }, { label: "Expenses", state: "faint" },
      { label: "Customers", state: "faint" }, { label: "Retention", state: "faint" }, { label: "Call Logs", state: "faint" },
      { label: "Analytics", state: "faint" }, { label: "Loyalty", state: "faint" }, { label: "Marketing", state: "faint" },
      { label: "Reviews", state: "faint" }, { label: "SMS Campaigns", state: "faint" }, { label: "Business Brain", state: "faint" },
      { label: "Time Cards", state: "faint" }, { label: "Staff", state: "faint" },
    ],
  },
]

function IndustriesSection() {
  const [active, setActive] = useState(0)
  const ind = INDUSTRIES[active]
  return (
    <section id="industries" className="border-t px-[var(--gutter)] py-[clamp(80px,8vw,168px)]" style={{ borderColor: C.subtle }}>
      <div className="mx-auto" style={{ maxWidth: "var(--page-max)" }}>
        <div className="mb-10 max-w-[clamp(680px,53.12vw,952px)]">
          <Eyebrow color={C.red} border="#f3d0d0">Your dashboard, page by page</Eyebrow>
          <SecTitle>A restaurant does not need a groomer&apos;s screens.</SecTitle>
          <p className="text-[clamp(18px,1.41vw,25.2px)] leading-[1.7]" style={{ color: C.faint }}>
            So it does not get them. Each business is built its own set of pages, named for the work it actually does. Here are the real rails.
          </p>
        </div>
        <TabRow tabs={INDUSTRIES.map((i) => i.tab)} active={active} onSelect={setActive} />
        <p className="mb-6.5 max-w-[clamp(760px,59.38vw,1064px)] text-[clamp(14px,1.09vw,19.6px)] leading-[1.7]" style={{ color: C.dim }}>
          These are ten of them. Clinics, spas, tree services, towing, movers, dentists, photographers, tutors, and any trade that is not on this list get the same treatment: their own pages, named for their own work.
        </p>

        <div className="flex flex-wrap items-start gap-[clamp(24px,3vw,56px)] rounded-2xl border p-[clamp(20px,2.6vw,39.2px)]" style={{ borderColor: C.subtle, background: C.surface }}>
          <div className="w-full flex-none rounded-xl border p-3.5" style={{ maxWidth: 236, borderColor: C.subtle, background: C.bg }}>
            <div className="flex items-center gap-2.5 px-2 pb-3">
              <span className="h-[22px] w-[22px] flex-none rounded-md" style={{ background: ind.color }} />
              <span className="text-[clamp(13px,1.02vw,18.2px)] font-extrabold tracking-[-.2px]" style={{ color: C.text }}>{ind.app}</span>
            </div>
            <div className="flex max-h-[392px] flex-col gap-px overflow-hidden">
              {ind.sideItems.map((item) => {
                const isActive = item.state === "active"
                const isEmph = item.state === "emph"
                return (
                  <div key={item.label} className="flex items-center gap-2.5 rounded-lg px-3 py-1.5" style={isActive ? { background: `${ind.color}18` } : undefined}>
                    <span className="h-[5px] w-[5px] flex-none rounded-full" style={{ background: isActive ? ind.color : isEmph ? `${ind.color}99` : C.border }} />
                    <span className="whitespace-nowrap text-[clamp(12.5px,0.98vw,17.5px)]" style={{ color: isActive ? ind.color : isEmph ? C.text : C.faint, fontWeight: isActive ? 700 : isEmph ? 600 : 500 }}>{item.label}</span>
                  </div>
                )
              })}
            </div>
            <div className="px-3 pt-3 text-[clamp(12px,0.86vw,15.4px)] font-bold tracking-[.3px]" style={{ color: C.dim }}>{ind.pages}</div>
          </div>
          <div className="flex min-w-[min(100%,320px)] flex-1 flex-col gap-4.5">
            <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
              <span className="text-[clamp(12px,0.86vw,15.4px)] font-extrabold uppercase tracking-[1.2px]" style={{ color: ind.color }}>Trade pages</span>
              <div className="flex flex-wrap gap-1.5">
                {ind.chips.map((c) => (
                  <span key={c} className="rounded-lg border px-2.5 py-1.5 text-[clamp(12px,0.94vw,16.8px)] font-bold" style={{ background: `${ind.color}18`, borderColor: `${ind.color}55`, color: C.text }}>{c}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              {ind.bullets.map((b) => (
                <div key={b} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full" style={{ background: ind.color }} />
                  <p className="text-[clamp(14.5px,1.13vw,20.3px)] leading-[1.6]" style={{ color: C.faint }}>{b}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-end gap-3.5">
              <div className="flex-[1_1_min(100%,300px)] overflow-hidden rounded-xl border" style={{ borderColor: C.subtle, background: C.bg }}>
                <div className="flex items-center gap-2 border-b px-3.5 py-2.5" style={{ borderColor: C.subtle, background: C.surface }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: C.subtle }} />
                  <span className="h-2 w-2 rounded-full" style={{ background: C.subtle }} />
                  <span className="h-2 w-2 rounded-full" style={{ background: C.subtle }} />
                  <span className="ml-1.5 text-[clamp(12px,0.86vw,15.4px)]" style={{ color: C.dim }}>{ind.devicePath}</span>
                </div>
                <div className="h-[clamp(190px,22vw,350px)]"><Shot src={ind.deviceImg} alt={`${ind.app} dashboard`} /></div>
              </div>
              <div className="h-[150px] w-[132px] flex-none overflow-hidden rounded-[18px] border-[6px]" style={{ borderColor: C.text, background: C.bg }}>
                <Shot src={ind.deviceImg} alt="Tablet view" />
              </div>
              <div className="h-[112px] w-[78px] flex-none overflow-hidden rounded-2xl border-[5px]" style={{ borderColor: C.text, background: C.bg }}>
                <Shot src={ind.deviceImg} alt="Phone view" />
              </div>
            </div>
            <p className="text-[clamp(12.5px,0.98vw,17.5px)] font-semibold" style={{ color: C.dim }}>
              The same dashboard on desktop, tablet, and phone. Installs on any device, no app store.
            </p>
          </div>
        </div>

        <ReceiptsBlock />
      </div>
    </section>
  )
}

const RECEIPT_STEPS: [string, string][] = [
  ["Scan it.", "Any receipt or supplier invoice, from a phone, in the aisle or at the back door."],
  ["It reads it.", "Store, date, every line item, and every amount are pulled off the image."],
  ["It files it.", "Sorted by store, by item, and by week. Each bill stays its own record, never merged with the next one."],
  ["You read the month.", "Where every dollar went, by store and by item, without opening a spreadsheet."],
]

const RECEIPT_BILLS: [string, string, string][] = [
  ["Restaurant Depot", "Mon · 14 items · produce, dairy", "$412.80"],
  ["Sysco", "Tue · 9 items · protein", "$1,268.40"],
  ["Local Farm Co.", "Thu · 6 items · produce", "$186.25"],
  ["Hardware & Supply", "Fri · 3 items · smallwares", "$74.10"],
]

function ReceiptsBlock() {
  return (
    <div
      className="mt-[clamp(44px,5vw,95.2px)] flex flex-wrap items-center gap-[clamp(28px,4vw,67.2px)] border-t pt-[clamp(38px,4vw,75.6px)]"
      style={{ borderColor: C.subtle }}
    >
      <div className="flex-[1_1_min(100%,400px)]">
        <Eyebrow color={C.red}>Expenses &amp; Waste Log</Eyebrow>
        <h3 className="mb-4 text-[clamp(26px,3.2vw,56px)] font-black leading-[1.08] tracking-[-1.2px]" style={{ color: C.text }}>
          Photograph the bill. The logbook writes itself.
        </h3>
        <p className="mb-[22px] text-[clamp(17px,1.33vw,23.8px)] leading-[1.7]" style={{ color: C.faint }}>
          No paper ledger, no notebook, no typing receipts in at the end of the week. Your manager takes one picture and the platform does the rest.
        </p>
        <div className="flex flex-col gap-3">
          {RECEIPT_STEPS.map(([lead, rest], i) => (
            <div key={lead} className="flex items-start gap-[13px]">
              <span className="w-[22px] flex-none pt-[3px] text-[clamp(12px,0.86vw,15.4px)] font-black" style={{ color: C.red }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[clamp(14.5px,1.13vw,20.3px)] leading-[1.6]" style={{ color: C.faint }}>
                <span className="font-bold" style={{ color: C.text }}>{lead}</span> {rest}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-[1_1_min(100%,300px)] rounded-[14px] border p-5" style={{ borderColor: C.subtle, background: C.bg }}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.3px]" style={{ color: C.dim }}>This week, by store</span>
          <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ color: C.green }}>4 bills scanned</span>
        </div>
        <div className="flex flex-col gap-[9px]">
          {RECEIPT_BILLS.map(([store, meta, amt]) => (
            <div key={store} className="flex items-center justify-between gap-3 rounded-[10px] border px-3.5 py-3" style={{ borderColor: C.subtle, background: C.surface }}>
              <div>
                <div className="text-[clamp(13.5px,1.05vw,18.9px)] font-bold" style={{ color: C.text }}>{store}</div>
                <div className="mt-0.5 text-[clamp(12px,0.9vw,16.1px)]" style={{ color: C.dim }}>{meta}</div>
              </div>
              <span className="text-[clamp(15px,1.17vw,21px)] font-black" style={{ color: C.text }}>{amt}</span>
            </div>
          ))}
        </div>
        <div className="mt-3.5 flex items-center justify-between gap-3 border-t pt-3.5" style={{ borderColor: C.subtle }}>
          <span className="text-[clamp(12px,0.94vw,16.8px)] font-bold" style={{ color: C.dim }}>Week total, filed automatically</span>
          <span className="text-[clamp(18px,1.41vw,25.2px)] font-black" style={{ color: C.red }}>$1,941.55</span>
        </div>
      </div>
    </div>
  )
}

/* ─── automation ──────────────────────────────────────────────── */

const STORIES = [
  {
    tab: "Restaurant night", gradient: "linear-gradient(90deg,#cc2020,#e05555)", wash: "#fdf3f3", washBorder: "#eec9c9", numColor: C.red,
    steps: [
      ["01", "Local event detected", "Riverfront Amphitheater · Sat May 24, 8:00 PM", "4,200 seats · 0.3 mi from your door"],
      ["02", "Weather, bookings, history analyzed", "Clear, 78°F · 41 covers already booked", "Walk-ins trending +18% over four weeks"],
      ["03", "Demand forecast changes", "Covers 76 → 90 · peak holds 6–9 PM · 98% confidence", ""],
      ["04", "Prep recommendation updates", "Tandoori chicken 18 portions, marinate 24 hrs", "Samosa 30 · biryani 32 · lassi base 14"],
      ["05", "Staffing action suggested", "BOH 5 · FOH 5 held 5:00–10:00 PM", "Covered by the existing roster, no overtime"],
      ["06", "Promotion drafted and scheduled", "Post-show late menu, 10 PM–1 AM", "SMS to 240 regulars · sends 4:30 PM"],
    ],
    outcome: "Signal → decision → outcome: a concert two blocks away becomes tonight's prep sheet, one more line cook, and a table promotion.",
  },
  {
    tab: "Landscaping job", gradient: "linear-gradient(90deg,#1f8f6a,#50c8a0)", wash: "#f1faf6", washBorder: "#c6e5d8", numColor: C.green,
    steps: [
      ["01", "Address taken on the phone", "Taken by the phone agent, 9:12 AM · no form, no callback", ""],
      ["02", "Satellite inspection runs itself", "Aerial pulled · lawn, beds, trees, and edges separated · 98% confidence", ""],
      ["03", "Every surface measured and priced", "Front 1,080 · side 740 · back 460 = 2,280 sq ft", "2 trees · 2 mulch beds · debris detected · edges need attention"],
      ["04", "Estimate sent in two minutes", "$68 · texted 9:14 AM · approved 9:31 AM", ""],
      ["05", "Crew dispatched with GPS", "Crew 2 · Tue 7:40 AM · stop 3 of 9", "Arrival window texted to the customer"],
      ["06", "Before / after proof, review requested", "4 photos filed to the job · review link sent 8:25 AM", ""],
    ],
    outcome: "Signal → decision → outcome: one address becomes a priced quote, a routed crew, and a review request, with no site visit to measure.",
  },
  {
    tab: "Content from the field", gradient: "linear-gradient(90deg,#2d6f9e,#4a9edd)", wash: "#f2f8fd", washBorder: "#cadff0", numColor: C.blue,
    steps: [
      ["01", "Crew submits a photo", "Crew Portal · Tue 8:25 AM · tagged to 1428 Oakmont Dr", ""],
      ["02", "Quality check and enhancement", "Straightened, brightened, plate and faces blurred", ""],
      ["03", "Caption and hashtags written", "“Before and after in Maple Grove” · 6 local tags", ""],
      ["04", "Scheduled for the best hour", "Thu 6:20 PM · your strongest window for 8 weeks running", ""],
      ["05", "Posted to Instagram, Facebook, Google", "Three accounts, one upload · profile photos refreshed", ""],
      ["06", "Performance measured", "1,840 reached · 22 saves · 3 quote requests", ""],
    ],
    outcome: "Signal → decision → outcome: a phone snapshot from a job site becomes a published post with measured reach. Nothing gets lost.",
  },
]

function AutomationSection() {
  const [active, setActive] = useState(0)
  const story = STORIES[active]
  return (
    <section id="automation" className="border-t px-[var(--gutter)] py-[clamp(80px,8vw,168px)]" style={{ borderColor: C.subtle, background: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: "var(--page-max)" }}>
        <div className="mb-10 max-w-[clamp(620px,48.44vw,868px)]">
          <Eyebrow color={C.red} border="#f3d0d0">Automation</Eyebrow>
          <SecTitle>One signal. Six steps. Nobody touching it.</SecTitle>
          <p className="text-[clamp(18px,1.41vw,25.2px)] leading-[1.7]" style={{ color: C.faint }}>
            One real signal, traced end to end. The line under each step is the data the platform acted on. Only step 01 comes from the outside world — every step after it runs on its own.
          </p>
        </div>
        <TabRow tabs={STORIES.map((s) => s.tab)} active={active} onSelect={setActive} />
        <div className="rounded-2xl border p-[clamp(24px,3vw,50.4px)]" style={{ borderColor: C.subtle, background: C.surface }}>
          <div className="relative mb-6.5 h-[3px] rounded-full" style={{ background: C.subtle }}>
            <div className="h-full w-full origin-left rounded-full" style={{ background: story.gradient }} />
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-3">
            {story.steps.map(([num, title, meta1, meta2]) => (
              <div key={num} className="relative overflow-hidden rounded-xl border p-4" style={{ borderColor: story.washBorder, background: story.wash }}>
                <div className="mb-2 text-[clamp(10px,0.78vw,14px)] font-black tracking-[1.6px]" style={{ color: story.numColor }}>{num}</div>
                <div className="text-[clamp(14px,1.09vw,19.6px)] font-bold leading-[1.45]">{title}</div>
                {(meta1 || meta2) && (
                  <div className="mt-1.5 font-mono text-[clamp(10.5px,0.82vw,14.7px)] leading-[1.55]" style={{ color: C.faint }}>
                    {meta1}{meta1 && meta2 && <br />}{meta2}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-5.5 border-t pt-4.5 text-[clamp(14px,1.09vw,19.6px)]" style={{ borderColor: C.subtle, color: C.faint }}>{story.outcome}</div>
        </div>
      </div>
    </section>
  )
}

/* ─── business brain ──────────────────────────────────────────── */

const SULE = [
  ["01", "Signal", "Weather, holidays, events, bookings"],
  ["02", "Understand", "Why it matters for this business"],
  ["03", "Predict", "What is likely to happen next"],
  ["04", "Plan", "What should be prepared"],
  ["05", "Act", "Done for you, or sent for approval"],
  ["06 · LOOPS BACK", "Learn", "Compare predictions with actual outcomes"],
]

const BRAIN_TABS = [
  ["Restaurant", "Restaurant · Graduation Season", "Local graduation events + weekend + past dinner demand", "Higher evening traffic expected.", "Reservations, staffing and customer outreach."],
  ["Roofing", "Roofing · Winter Storm", "Snow forecast + service area + historical repair demand", "Increased inspection requests likely.", "Scheduling capacity, customer communication and phone handling."],
  ["Lawn Care", "Lawn Care · First Warm Week", "Weather warming + spring season + prior customer history", "Seasonal service demand likely to increase.", "Reconnect with customers and prepare crew availability."],
  ["Salon", "Salon · Holiday Weekend", "Upcoming holiday + booking patterns + last year's calendar", "High-demand appointment windows likely to fill early.", "Open extra slots, remind regulars and staff the busiest hours."],
  ["Retail", "Retail · Local Event", "Nearby event + seasonal buying behavior + past sales", "Demand for relevant products likely to rise.", "Inventory reminders, a timely promotion and social posts."],
  ["Professional Services", "Professional Services · Quarter End", "Recurring client behavior + calendar patterns + last contact", "Clients likely to need follow-up soon.", "Follow-up messages, open consult times and reminders."],
]

function BrainSection() {
  const [brainIdx, setBrainIdx] = useState(0)
  const b = BRAIN_TABS[brainIdx]
  return (
    <section id="brain" className="border-t px-[var(--gutter)] py-[clamp(80px,8vw,168px)]" style={{ borderColor: C.subtle, background: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: "var(--page-max)" }}>
        <div className="mb-[clamp(40px,5vw,78.4px)] max-w-[clamp(760px,59.38vw,1064px)]">
          <Eyebrow color={C.purple} wash={C.surface}>Business Brain</Eyebrow>
          <h2 className="mb-[18px] text-balance text-[clamp(32px,4.2vw,75.6px)] font-black leading-[1.06] tracking-[-1.6px]" style={{ color: C.text }}>
            It understands your business. Sees what&rsquo;s coming. <span style={{ color: C.purple }}>Acts before you have to.</span>
          </h2>
          <p className="mb-3.5 text-[clamp(16px,1.25vw,22.4px)] leading-[1.7]" style={{ color: C.faint }}>
            Your Business Brain learns how your business works: your customers, location, seasonality, history, services, staff, demand patterns and goals.
          </p>
          <p className="mb-3.5 text-[clamp(16px,1.25vw,22.4px)] leading-[1.7]" style={{ color: C.faint }}>
            Then it connects that knowledge with what is happening around you, like weather, holidays, local events, calendar patterns, customer behavior and changing demand, to anticipate what your business may need next.
          </p>
          <p className="text-[clamp(16px,1.25vw,22.4px)] font-bold leading-[1.7]" style={{ color: C.text }}>
            It doesn&rsquo;t just show you data. It finds the opportunity, explains why it matters, creates a plan, and helps carry it out.
          </p>
        </div>

        <div className="mb-10 rounded-2xl border p-[clamp(18px,2.4vw,36.4px)]" style={{ borderColor: "#e0d5f2", background: "#f7f4fd" }}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-2.5">
            {SULE.map(([num, name, desc]) => (
              <div key={name} className="rounded-xl border p-3.5 pb-4" style={{ borderColor: "#e0d5f2", background: C.surface }}>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-[7px] w-[7px] rounded-full" style={{ background: C.purple }} />
                  <span className="text-[clamp(10px,0.78vw,14px)] font-black tracking-[1.6px]" style={{ color: C.purple }}>{num}</span>
                </div>
                <div className="mb-1 text-[clamp(16px,1.25vw,22.4px)] font-black tracking-[-.3px]" style={{ color: C.text }}>{name}</div>
                <div className="text-[clamp(12.5px,0.98vw,17.5px)] leading-[1.55]" style={{ color: C.faint }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-[clamp(64px,7vw,134.4px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
          {[
            {
              title: "Sees what's coming",
              body: "Tomorrow isn't completely random. The Brain looks at your history together with weather, seasons, holidays, local activity and customer patterns to anticipate when demand could rise, fall or change.",
              extra: (
                <div className="mt-auto flex flex-col gap-2">
                  {[["Restaurant", "Graduation weekend is approaching. Dinner traffic is likely to run heavier."], ["Lawn care", "The first warm, dry week of spring is coming. Expect more service requests."], ["Roofing", "A major storm is forecast. Inspection and repair inquiries are likely to rise."], ["Retail", "A holiday or local event is approaching. Demand for relevant products may increase."]].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[92px_minmax(0,1fr)] gap-2.5 border-t pt-2 text-[clamp(13px,1.02vw,18.2px)] leading-[1.55]" style={{ borderColor: C.subtle }}>
                      <span className="font-extrabold" style={{ color: C.purple }}>{k}</span><span style={{ color: C.faint }}>{v}</span>
                    </div>
                  ))}
                </div>
              ),
            },
            {
              title: "Understands what it means for your business",
              body: "A snowstorm does not mean the same thing to a restaurant, a roofing company and a delivery business. The Brain combines outside conditions with your business model, customers, location and history before deciding what matters.",
              extra: (
                <div className="mt-auto flex flex-col gap-2">
                  <div className="rounded-[10px] border p-3.5" style={{ borderColor: C.subtle, background: C.bg }}>
                    <div className="mb-1.5 text-[clamp(10px,0.78vw,14px)] font-black tracking-[1.6px]" style={{ color: C.faint }}>IT DOESN&rsquo;T JUST SAY</div>
                    <div className="text-[clamp(14px,1.09vw,19.6px)] font-bold" style={{ color: C.text }}>&ldquo;A storm is coming.&rdquo;</div>
                  </div>
                  <div className="rounded-[10px] border p-3.5" style={{ borderColor: "#e0d5f2", background: "#f7f4fd" }}>
                    <div className="mb-1.5 text-[clamp(10px,0.78vw,14px)] font-black tracking-[1.6px]" style={{ color: C.purple }}>IT UNDERSTANDS</div>
                    <div className="text-[clamp(14px,1.09vw,19.6px)] font-bold leading-[1.6]" style={{ color: C.text }}>&ldquo;A storm is coming, your area is affected, this type of event has historically increased demand for this service, and here is what your business should prepare for.&rdquo;</div>
                  </div>
                </div>
              ),
            },
            {
              title: "Turns predictions into a plan",
              body: "Knowing what may happen isn't enough. The Brain turns that prediction into an operational plan for your business.",
              tags: ["Staffing", "Schedules", "Appointments", "Promotions", "Customer follow-ups", "Inventory reminders", "Reservations", "Crew availability", "Advertising", "Phone-agent readiness"],
            },
            {
              title: "Does the routine work",
              body: "When the action is safe and reversible, the Brain handles it automatically. Instead of giving you another dashboard to manage, it helps manage the business.",
              tags: ["Write the post", "Prepare the campaign", "Follow up with customers", "Open schedule slots", "Send reminders", "Update the AI phone agent", "Prepare tomorrow's tasks"],
            },
            {
              title: "Asks before important decisions",
              body: "The Brain can think independently without taking control away from you. Anything involving money, pricing changes, major commitments or customer promises waits for your approval.",
              extra: (
                <div className="mt-auto flex items-center gap-2.5 border-t pt-3.5" style={{ borderColor: C.subtle }}>
                  <span className="h-2 w-2 flex-none rounded-full" style={{ background: C.red }} />
                  <span className="text-[clamp(14px,1.09vw,19.6px)] font-extrabold" style={{ color: C.text }}>You always keep the final word.</span>
                </div>
              ),
            },
            {
              title: "Learns what actually happened",
              body: "After the day is over, the Brain compares its expectation with reality. That feedback becomes part of how it understands your business the next time.",
              tags: ["What did it predict?", "What actually happened?", "What worked?", "What didn't work?", "What should change next time?"],
            },
          ].map((card, i) => (
            <div key={card.title} className="flex flex-col gap-3 rounded-2xl border p-6.5" style={{ borderColor: C.subtle, background: C.surface }}>
              <div className="flex items-center gap-2.5">
                <span className="text-[clamp(10px,0.78vw,14px)] font-black tracking-[2px]" style={{ color: C.purple }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px flex-1" style={{ background: C.subtle }} />
              </div>
              <div className="text-[clamp(19px,1.48vw,26.6px)] font-black leading-[1.2] tracking-[-.5px]" style={{ color: C.text }}>{card.title}</div>
              <p className="text-[clamp(14px,1.09vw,19.6px)] leading-[1.7]" style={{ color: C.faint }}>{card.body}</p>
              {card.extra}
              {card.tags && (
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {card.tags.map((t) => (
                    <span key={t} className="rounded-full border px-2.5 py-1.5 text-[clamp(12px,0.94vw,16.8px)] font-bold" style={{ borderColor: C.subtle, background: C.bg, color: C.text }}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mb-6 max-w-[clamp(720px,56.25vw,1008px)]">
          <h3 className="mb-3 text-balance text-[clamp(26px,3.4vw,56px)] font-black leading-[1.1] tracking-[-1.1px]" style={{ color: C.text }}>What does the Brain see?</h3>
          <p className="text-[clamp(16px,1.25vw,22.4px)] leading-[1.7]" style={{ color: C.faint }}>One Business Brain. Different thinking for every business. Pick one.</p>
        </div>
        <TabRow tabs={BRAIN_TABS.map((t) => t[0])} active={brainIdx} onSelect={setBrainIdx} />
        <div className="mb-10 overflow-hidden rounded-2xl border" style={{ borderColor: "#e0d5f2", background: C.surface }}>
          <div className="flex items-center gap-2.5 px-[clamp(20px,2.6vw,39.2px)] py-3.5" style={{ background: "#f7f4fd", borderBottom: "1px solid #e0d5f2" }}>
            <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: C.purple }} />
            <span className="text-[clamp(12px,0.94vw,16.8px)] font-black uppercase tracking-[1.4px]" style={{ color: C.purple }}>{b[1]}</span>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
            <div className="border-r p-[clamp(20px,2.6vw,39.2px)]" style={{ borderColor: C.subtle }}>
              <div className="mb-2.5 text-[clamp(10px,0.78vw,14px)] font-black tracking-[1.6px]" style={{ color: C.faint }}>SIGNALS</div>
              <div className="text-[clamp(16px,1.25vw,22.4px)] font-bold leading-[1.55]" style={{ color: C.text }}>{b[2]}</div>
            </div>
            <div className="border-r p-[clamp(20px,2.6vw,39.2px)]" style={{ borderColor: C.subtle }}>
              <div className="mb-2.5 text-[clamp(10px,0.78vw,14px)] font-black tracking-[1.6px]" style={{ color: C.faint }}>&rarr; PREDICTION</div>
              <div className="text-[clamp(16px,1.25vw,22.4px)] font-bold leading-[1.55]" style={{ color: C.text }}>{b[3]}</div>
            </div>
            <div className="p-[clamp(20px,2.6vw,39.2px)]">
              <div className="mb-2.5 text-[clamp(10px,0.78vw,14px)] font-black tracking-[1.6px]" style={{ color: C.purple }}>&rarr; WHAT IT PREPARES</div>
              <div className="text-[clamp(16px,1.25vw,22.4px)] font-bold leading-[1.55]" style={{ color: C.text }}>{b[4]}</div>
            </div>
          </div>
        </div>

        <div className="mb-[clamp(64px,7vw,134.4px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5">
          <div className="rounded-2xl border p-6" style={{ borderColor: C.subtle, background: C.surface }}>
            <div className="mb-3 text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.faint }}>Normal AI</div>
            <div className="text-[clamp(20px,2.2vw,33.6px)] font-black leading-[1.3] tracking-[-.5px]" style={{ color: C.faint }}>&ldquo;Here is what happened.&rdquo;</div>
          </div>
          <div className="rounded-2xl p-6" style={{ border: "1px solid #e0d5f2", background: "#f7f4fd" }}>
            <div className="mb-3 text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.purple }}>CreAIve Business Brain</div>
            <div className="text-[clamp(20px,2.2vw,33.6px)] font-black leading-[1.3] tracking-[-.5px]" style={{ color: C.text }}>&ldquo;Here is what is happening, why it matters to your business, what may happen next, and what we should do about it.&rdquo;</div>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-[clamp(28px,4vw,78.4px)] border-t pt-[clamp(40px,5vw,78.4px)]" style={{ borderColor: C.subtle }}>
          <div>
            <p className="mb-2.5 text-balance text-[clamp(24px,3vw,47.6px)] font-black leading-[1.15] tracking-[-.9px]" style={{ color: C.text }}>The point isn&rsquo;t that CreAIve knows one industry.</p>
            <p className="text-[clamp(24px,3vw,47.6px)] font-black leading-[1.15] tracking-[-.9px]" style={{ color: C.purple }}>It learns how your business thinks.</p>
          </div>
          <div>
            <div className="mb-3.5 text-[clamp(12px,0.86vw,15.4px)] font-bold uppercase tracking-[1.4px]" style={{ color: C.faint }}>And then it keeps asking</div>
            {[["01", "What is happening?", false], ["02", "What does it mean for this business?", false], ["03", "What is likely to happen next?", false], ["04", "What should we do about it?", false], ["05", "Can I handle it, or should I ask the owner?", true]].map(([n, t, purple]) => (
              <div key={n as string} className="grid grid-cols-[32px_minmax(0,1fr)] gap-2 border-t py-3" style={{ borderColor: C.subtle }}>
                <span className="text-[clamp(12px,0.86vw,15.4px)] font-black leading-[1.6] tracking-[1px]" style={{ color: C.purple }}>{n}</span>
                <span className="text-[clamp(16px,1.25vw,22.4px)] font-bold" style={{ color: purple ? C.purple : C.text, fontWeight: purple ? 900 : 700 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── proof ───────────────────────────────────────────────────── */

function ProofSection() {
  return (
    <section id="proof" className="border-t px-[var(--gutter)] py-[clamp(80px,8vw,168px)]" style={{ borderColor: C.subtle, background: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: "var(--page-max)" }}>
        <div className="mb-10 max-w-[clamp(620px,48.44vw,868px)]">
          <Eyebrow color={C.red} border="#f3d0d0">Real businesses</Eyebrow>
          <SecTitle>Proof, not promises.</SecTitle>
          <p className="text-[clamp(16px,1.25vw,22.4px)] leading-[1.7]" style={{ color: C.faint }}>Real work, from real accounts, with what the platform has already done underneath it.</p>
        </div>
        <div className="mb-[clamp(20px,2.4vw,42px)] overflow-hidden rounded-2xl border" style={{ borderColor: C.subtle, background: C.surface }}>
          <img src="/redesign/shots/restaurantos-prep.png" alt="creAIve RestaurantOS prep dashboard" className="block h-auto w-full" />
          <div className="flex flex-wrap items-baseline gap-x-4.5 gap-y-1.5 border-t px-5 py-4" style={{ borderColor: C.subtle }}>
            <span className="h-[7px] w-[7px] self-center rounded-full" style={{ background: "#e05555" }} />
            <p className="text-[clamp(15px,1.17vw,21px)] font-bold leading-[1.5]" style={{ color: C.text }}>Tonight&rsquo;s prep list wrote itself before the kitchen opened.</p>
            <p className="text-[clamp(13px,1.02vw,18.2px)] leading-[1.5]" style={{ color: C.faint }}>90 covers forecast &middot; 6&ndash;9 PM peak &middot; roster and inventory already checked</p>
          </div>
        </div>
        <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-px overflow-hidden rounded-2xl border" style={{ borderColor: C.subtle, background: C.subtle }}>
          {[["Free", "Platform, usage only"], ["24/7", "Calls answered"], ["0", "Developers needed"], ["1 place", "Instead of eight logins"]].map(([v, l]) => (
            <div key={l} className="px-5.5 py-6.5" style={{ background: C.surface }}>
              <div className="text-[clamp(28px,2.19vw,39.2px)] font-black tracking-[-.8px]" style={{ color: C.red }}>{v}</div>
              <div className="mt-1.5 text-[clamp(12px,0.86vw,15.4px)] font-semibold uppercase tracking-[.5px]" style={{ color: C.dim }}>{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-6.5 flex flex-wrap items-center gap-x-7 gap-y-3.5 text-[clamp(13px,1.02vw,18.2px)]" style={{ color: C.faint }}>
          <span className="font-bold" style={{ color: C.text }}>Installs on any device</span>
          <span>iPhone and iPad: Share, then Add to Home Screen</span><span style={{ color: C.border }}>&middot;</span>
          <span>Android: Menu, then Add to Home Screen</span><span style={{ color: C.border }}>&middot;</span>
          <span>Desktop: the install icon in the address bar</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="text-[clamp(13px,1.02vw,18.2px)] font-bold" style={{ color: C.text }}>Coming next</span>
          {["Stripe payments", "Kitchen Display System"].map((c) => (
            <span key={c} className="rounded-lg border px-2.5 py-1.5 text-[clamp(12px,0.94vw,16.8px)] font-bold" style={{ background: "#f2f8fd", borderColor: "#cadff0", color: C.blue }}>{c}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── faq ─────────────────────────────────────────────────────── */

const FAQ = [
  ["Is this free to use?", "The platform is free. You pay only for usage: AI phone minutes, SMS messages, and your own ad spend. No subscription, no setup fee, no contract."],
  ["Do I need a developer or technical staff?", "No. You describe your business at signup and the platform builds itself around how you work. No developer, no designer, no IT person."],
  ["Does this replace my marketing agency?", "Yes. AI writes your posts, runs your ads, replies to reviews, plans the calendar, and sends SMS campaigns, without the monthly agency bill."],
  ["What is built in, and what is an integration?", "Phone, ordering, scheduling, crew, content, reviews, and analytics are built in. Meta Ads and Google Business connect through your own accounts. Stripe payments and the Kitchen Display System are in active development."],
  ["What business types does this support?", "Any local business: restaurants, landscaping, auto repair, salons, gyms, clinics, contractors, cleaning, and more. The workflows change with the trade."],
  ["What about my ad spend?", "Your budget goes directly to Meta. CreAIve Labs does not take a cut. We handle the strategy, the copy, the creative, and the optimization."],
]

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="border-t px-[var(--gutter)] py-[clamp(64px,7vw,145.6px)]" style={{ borderColor: C.subtle }}>
      <div className="mx-auto" style={{ maxWidth: "clamp(700px,54.69vw,980px)" }}>
        <h2 className="mb-8 text-[clamp(26px,3.4vw,53.2px)] font-black tracking-[-1.1px]" style={{ color: C.text }}>Common questions</h2>
        <div className="flex flex-col gap-2">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className="overflow-hidden rounded-xl border" style={{ borderColor: C.subtle, background: C.surface }}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-3.5 px-5 py-4.5 text-left text-[clamp(15.5px,1.21vw,21.7px)] font-bold"
                  style={{ color: C.text }}
                >
                  {q}
                  <span className="flex-none text-[clamp(18px,1.41vw,25.2px)] transition-transform" style={{ color: C.red, transform: isOpen ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4.5 text-[clamp(14.5px,1.13vw,20.3px)] leading-[1.7]" style={{ color: C.faint }}>{a}</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─── final CTA ───────────────────────────────────────────────── */

function CTASection() {
  return (
    <section className="relative overflow-hidden border-t px-[var(--gutter)] py-[clamp(80px,8vw,168px)]" style={{ borderColor: C.subtle, background: C.bg }}>
      <div className="pointer-events-none absolute -right-40 -top-44 h-[760px] w-[760px] rounded-full" style={{ background: "radial-gradient(circle, #cc202014 0%, transparent 70%)" }} />
      <div className="relative mx-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-center gap-[clamp(40px,5vw,100.8px)]" style={{ maxWidth: "var(--page-max)" }}>
        <div>
          <h2 className="mb-5.5 text-balance text-[clamp(32px,4.6vw,89.6px)] font-black uppercase leading-[.98] tracking-[-2.2px]" style={{ color: C.text }}>
            Your own operating system, built only for your business
          </h2>
          <p className="mb-9 max-w-[clamp(520px,40.62vw,728px)] text-[clamp(18px,1.41vw,25.2px)] leading-[1.7]" style={{ color: C.faint }}>
            Describe your business and CreAIve Labs builds your system around it. Your operations, your notes, your reports, running on their own. Free to start, no developer, no contracts.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Btn href={SIGNUP_URL} variant="red" size="lg">Explore CreAIve &rarr;</Btn>
            <Btn href={SIGNIN_URL} variant="dark" size="lg">Sign In &rarr;</Btn>
          </div>
          <p className="mt-6.5 text-[clamp(12px,0.94vw,16.8px)] font-bold uppercase tracking-[1px]" style={{ color: C.dim }}>It runs in your pocket &middot; No app store needed</p>
        </div>
        <div className="flex justify-center py-[clamp(14px,2vw,36.4px)]" style={{ perspective: 1500 }}>
          <div className="relative">
            <div
              className="w-[clamp(258px,25vw,428.4px)] rounded-[42px] border p-2.5"
              style={{ background: "#0a0a0a", borderColor: "#1f1f1f", boxShadow: "0 0 60px #cc202018, 0 34px 70px rgba(13,17,23,.22)", transform: "rotateY(-12deg) rotateX(5deg)" }}
            >
              <div className="flex aspect-[295/600] flex-col overflow-hidden rounded-[34px]" style={{ background: C.bg }}>
                <div className="flex items-center justify-between px-5 pb-1.5 pt-3.5 text-[clamp(12px,0.86vw,15.4px)] font-extrabold" style={{ color: C.text }}>
                  <span>9:41</span>
                  <span className="h-2 w-[15px] rounded-sm border" style={{ borderColor: C.faint }} />
                </div>
                <div className="flex items-center gap-2 px-4.5 pb-3 pt-2">
                  <span className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-[7px]" style={{ background: "#e0555518" }}>📞</span>
                  <span className="text-[clamp(13px,1.02vw,18.2px)] font-black tracking-[-.3px]" style={{ color: C.text }}>RestaurantOS</span>
                  <span className="ml-auto h-[7px] w-[7px] rounded-full" style={{ background: "#3fb950" }} />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 px-3.5 pb-3.5">
                  <div className="rounded-[13px] border p-3.5" style={{ borderColor: C.subtle, background: C.surface }}>
                    <div className="text-[clamp(9px,0.7vw,12.6px)] font-bold uppercase tracking-[1.1px]" style={{ color: C.dim }}>Tonight</div>
                    <div className="mt-1.5 flex items-end gap-1.5">
                      <span className="text-[clamp(30px,2.34vw,42px)] font-black leading-none tracking-[-1.4px]" style={{ color: "#e05555" }}>90</span>
                      <span className="text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ color: C.faint }}>covers forecast</span>
                    </div>
                    <div className="mt-2.5 h-1 overflow-hidden rounded-full" style={{ background: C.bg }}>
                      <div className="h-full" style={{ width: "72%", background: "#e05555" }} />
                    </div>
                    <div className="mt-1.5 text-[clamp(9.5px,0.74vw,13.3px)] font-semibold" style={{ color: C.dim }}>Peak 6&ndash;9 PM &middot; prep sheet ready</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-[11px] border p-2.5" style={{ borderColor: C.subtle, background: C.surface }}>
                      <div className="text-[clamp(18px,1.41vw,25.2px)] font-black tracking-[-.6px]" style={{ color: C.blue }}>14</div>
                      <div className="mt-0.5 text-[clamp(8.5px,0.66vw,11.9px)] font-bold uppercase tracking-[.6px]" style={{ color: C.dim }}>Calls handled</div>
                    </div>
                    <div className="rounded-[11px] border p-2.5" style={{ borderColor: C.subtle, background: C.surface }}>
                      <div className="text-[clamp(18px,1.41vw,25.2px)] font-black tracking-[-.6px]" style={{ color: C.green }}>$1,240</div>
                      <div className="mt-0.5 text-[clamp(8.5px,0.66vw,11.9px)] font-bold uppercase tracking-[.6px]" style={{ color: C.dim }}>Forecast sales</div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2.5 rounded-[13px] border p-3.5" style={{ borderColor: C.subtle, background: C.surface }}>
                    <div className="text-[clamp(9px,0.7vw,12.6px)] font-bold uppercase tracking-[1.1px]" style={{ color: C.dim }}>Waiting on you</div>
                    <div className="flex items-center gap-2">
                      <span className="flex-1 text-[clamp(10.5px,0.82vw,14.7px)] font-bold" style={{ color: C.text }}>Late menu, 10 PM&ndash;1 AM</span>
                      <span className="rounded-md px-2 py-1 text-[clamp(9px,0.7vw,12.6px)] font-extrabold text-white" style={{ background: C.maroon }}>Approve</span>
                    </div>
                    <div className="flex items-center gap-2 border-t pt-2.5" style={{ borderColor: C.subtle }}>
                      <span className="flex-1 text-[clamp(10.5px,0.82vw,14.7px)] font-bold" style={{ color: C.text }}>SMS to 240 regulars</span>
                      <span className="rounded-md px-2 py-1 text-[clamp(9px,0.7vw,12.6px)] font-extrabold text-white" style={{ background: C.maroon }}>Approve</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-around border-t px-3.5 pb-3.5 pt-2.5" style={{ borderColor: C.subtle, background: C.surface }}>
                  <span style={{ color: C.red }}>&#9635;</span><span style={{ color: "#8b949e" }}>&#9776;</span><span style={{ color: "#8b949e" }}>&#9742;</span><span style={{ color: "#8b949e" }}>&#9881;</span>
                </div>
              </div>
            </div>
            <div className="absolute -left-[8%] top-[10%] rounded-[13px] border p-3.5" style={{ borderColor: C.subtle, background: C.surface, boxShadow: "0 22px 44px rgba(13,17,23,.16)" }}>
              <div className="mb-1.5 flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md" style={{ background: "#2d6f9e18" }}>📞</span>
                <span className="text-[clamp(9px,0.7vw,12.6px)] font-extrabold uppercase tracking-[.9px]" style={{ color: C.dim }}>AI Phone Agent</span>
              </div>
              <div className="text-[clamp(12px,0.9vw,16.1px)] font-extrabold" style={{ color: C.text }}>Table for 4, 7:30 PM</div>
              <div className="mt-1 text-[clamp(10px,0.78vw,14px)] font-semibold" style={{ color: C.faint }}>Booked while you were on the line</div>
            </div>
            <div className="absolute -right-[10%] bottom-[12%] flex items-center gap-1.5 rounded-full border py-2 pl-2.5 pr-3.5" style={{ borderColor: C.subtle, background: C.surface, boxShadow: "0 22px 44px rgba(13,17,23,.16)" }}>
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full" style={{ background: "#2f8f5b18" }}>&#10003;</span>
              <span className="whitespace-nowrap text-[clamp(10.5px,0.82vw,14.7px)] font-extrabold" style={{ color: C.text }}>Prep sheet sent to the kitchen</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── footer ──────────────────────────────────────────────────── */

const SOCIAL_SVG = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true }

const SOCIALS: [string, string, React.ReactNode][] = [
  ["LinkedIn", "https://www.linkedin.com/company/creaivelabs", (
    <svg key="li" {...SOCIAL_SVG}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
  )],
  ["Instagram", "https://www.instagram.com/creaivelabs", (
    <svg key="ig" {...SOCIAL_SVG}><rect x="2" y="2" width="20" height="20" rx="5.4" /><circle cx="12" cy="12" r="4" /><line x1="17.6" y1="6.4" x2="17.61" y2="6.4" /></svg>
  )],
  ["X", "https://x.com/creaivelabs", (
    <svg key="x" {...SOCIAL_SVG}><path d="M18.9 2.6h3.2l-7 8 8.2 10.8h-6.4l-5-6.6-5.8 6.6H2.9l7.3-8.3L2.2 2.6h6.6l4.7 6.2 5.4-6.2z" fill="currentColor" stroke="none" /></svg>
  )],
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t px-[var(--gutter)] py-[clamp(62px,7.5vw,145.6px)] pb-[clamp(20px,2.4vw,42px)]" style={{ borderColor: C.subtle, background: C.surface }}>
      <div className="relative z-[2] mx-auto mb-[clamp(44px,5vw,100.8px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-x-[clamp(24px,3vw,72.8px)] gap-y-[clamp(34px,4vw,78.4px)]" style={{ maxWidth: "var(--page-max)" }}>
        <div className="max-w-[clamp(320px,25vw,448px)]">
          <div className="mb-4 flex items-center gap-2.5">
            <LogoMark size={34} />
            <Wordmark />
          </div>
          <p className="mb-5.5 text-[clamp(13.5px,1.05vw,18.9px)] leading-[1.8]" style={{ color: "#57606a" }}>
            One platform for every local business. You describe the work you do, and CreAIve Labs builds the system that runs it.
          </p>
          <div className="flex gap-2.5">
            {SOCIALS.map(([label, href, icon]) => (
              <a
                key={label}
                href={href}
                aria-label={`CreAIve Labs on ${label}`}
                className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#d8dce2] bg-white text-[#57606a] transition-colors hover:border-[#bec4cc] hover:bg-[#f0f2f5] hover:text-[#cc2020] active:scale-[.97]"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-5 text-[clamp(12px,0.86vw,15.4px)] font-extrabold uppercase tracking-[1.3px]" style={{ color: C.text }}>Platform</div>
          <div className="flex flex-col items-start gap-3">
            {([["AI Phone Agent", "ai-front-desk"], ["Operations", "ai-operations"], ["Advertising", "ai-advertising"], ["Post Scheduling", "social-scheduling"], ["Customers and Follow-Up", "ai-follow-up"], ["Business Brain", "business-brain"]] as const).map(([l, slug]) => (
              <a key={l} href={`/services/${slug}`} className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">{l}</a>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-5 text-[clamp(12px,0.86vw,15.4px)] font-extrabold uppercase tracking-[1.3px]" style={{ color: C.text }}>Industries</div>
          <div className="flex flex-col items-start gap-3">
            {["Restaurants & Cafes", "Grooming & Pet Care", "Landscaping & Contractors", "Medical & Med Spas", "Home Services", "Every other trade"].map((l) => (
              <a key={l} href="/#industries" className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">{l}</a>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-5 text-[clamp(12px,0.86vw,15.4px)] font-extrabold uppercase tracking-[1.3px]" style={{ color: C.text }}>Company</div>
          <div className="flex flex-col items-start gap-3">
            <a href="/about" className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">About Us</a>
            <a href="/services" className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">Services</a>
            <a href="/case-studies" className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">Case Studies</a>
            <a href="/#proof" className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">Pricing</a>
            <a href="/contact" className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">Contact</a>
            <a href="https://cal.com/creaivelabs" className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">Book a Call</a>
            <a href={SIGNIN_URL} className="text-[clamp(13.5px,1.05vw,18.9px)] font-medium leading-[1.15] tracking-[-0.1px] text-[#57606a] transition-colors hover:text-[#cc2020]">Sign In</a>
          </div>
        </div>
      </div>
      <div className="relative z-[2] mx-auto border-t" style={{ maxWidth: "var(--page-max)", borderColor: C.subtle }} />
      <div className="relative mt-[clamp(30px,3.4vw,67.2px)] flex min-h-[clamp(112px,15vw,274.4px)] items-end justify-center">
        <span
          className="absolute bottom-[-4%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(82px,18.5vw,364px)] font-black leading-[.78] tracking-[-.062em]"
          style={{ backgroundImage: "linear-gradient(180deg,#d8dde5 0%,#eef0f4 72%,#f8f9fb 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
        >
          CreAIve Labs
        </span>
        <span className="relative z-[2] inline-flex items-center justify-center rounded-[clamp(24px,2.6vw,42px)] p-[9px]" style={{ background: C.surface, boxShadow: "0 20px 48px rgba(13,17,23,.15), 0 3px 10px rgba(13,17,23,.06)" }}>
          <LogoMark size={76} />
        </span>
      </div>
      <div className="relative z-[2] mx-auto mt-[clamp(20px,2.2vw,42px)] flex flex-wrap items-baseline justify-between gap-x-7 gap-y-2" style={{ maxWidth: "var(--page-max)" }}>
        <span className="text-[clamp(12.5px,0.98vw,17.5px)] font-bold" style={{ color: C.faint }}>&copy; 2026 Cre<span style={{ color: C.red }}>AI</span>ve Labs. All rights reserved.</span>
        <div className="flex flex-wrap items-baseline gap-x-5.5 gap-y-2">
          <a href="/privacy" className="text-[clamp(12.5px,0.98vw,17.5px)] font-bold" style={{ color: C.dim }}>Privacy Policy</a>
          <a href="/privacy" className="text-[clamp(12.5px,0.98vw,17.5px)] font-bold" style={{ color: C.dim }}>Terms of Service</a>
          <a href="/security" className="text-[clamp(12.5px,0.98vw,17.5px)] font-bold" style={{ color: C.dim }}>Security</a>
          <a href="#" className="text-[clamp(12.5px,0.98vw,17.5px)] font-bold" style={{ color: C.dim }}>Status</a>
          <span className="text-[clamp(12.5px,0.98vw,17.5px)] font-bold" style={{ color: C.dim }}>Built in Herndon, VA</span>
        </div>
      </div>
    </footer>
  )
}

/* ─── page ────────────────────────────────────────────────────── */

export function CreAIveConditioner() {
  return (
    <div style={{ background: C.surface, color: C.text }}>
      <TopNav />
      <Hero />
      <Ticker />
      <OrbitSection />
      <DailyCheckin />
      <PlatformSection />
      <IndustriesSection />
      <AutomationSection />
      <BrainSection />
      <ProofSection />
      <FAQSection />
      <CTASection />
      <SiteFooter />
    </div>
  )
}
