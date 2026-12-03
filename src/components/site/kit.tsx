// Building blocks for the inner pages (About, Services, Case studies, Contact, Privacy), in the homepage's light style.
// Server-safe: no client state. The menu bar and footer come from the homepage (components/ui/landing-page).
import Link from "next/link"
import type { ReactNode } from "react"

export const T = { bg: "#f0f2f5", surface: "#ffffff", subtle: "#d8dce2", text: "#0d1117", dim: "#2d333b", muted: "#57606a", red: "#cc2020" }
export const SIGNUP = "https://app.creaivelabs.com/signup"
export const CALL = "https://cal.com/creaivelabs"

const RED = "linear-gradient(100deg,#800000 0%,#cc2020 24%,#ff4444 50%,#cc2020 76%,#800000 100%)"
const DARK = "linear-gradient(100deg,#0d1117 0%,#2d333b 30%,#444c56 50%,#2d333b 70%,#0d1117 100%)"

export function Button({ href, dark, children }: { href: string; dark?: boolean; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-[clamp(15px,1.17vw,21px)] font-bold text-white transition-[filter] hover:brightness-110 active:scale-[.97]"
      style={{ backgroundImage: dark ? DARK : RED, boxShadow: "inset 0 1px 0 rgba(255,255,255,.30), inset 0 -1px 0 rgba(0,0,0,.24), 0 1px 3px rgba(13,17,23,.20)" }}>
      {children}
    </a>
  )
}

export function Actions() {
  return <div className="flex flex-wrap gap-3"><Button href={SIGNUP}>Explore CreAIve &rarr;</Button><Button href={CALL} dark>Book a free 30-minute call</Button></div>
}

export function Section({ children, white }: { children: ReactNode; white?: boolean }) {
  return (
    <section className="border-b px-[var(--gutter)] py-[clamp(48px,6vw,112px)]" style={{ background: white ? T.surface : T.bg, borderColor: T.subtle }}>
      <div className="mx-auto flex max-w-[var(--page-max)] flex-col gap-[clamp(24px,3vw,48px)]">{children}</div>
    </section>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="inline-block w-fit rounded-[20px] border px-3.5 py-[5px] text-[clamp(12px,0.86vw,15.4px)] font-bold tracking-[1px]"
    style={{ color: T.red, borderColor: T.red + "33", background: T.bg }}>{children}</span>
}

export function Hero({ eyebrow, title, lead, back }: { eyebrow: string; title: ReactNode; lead: ReactNode; back?: { href: string; label: string } }) {
  return (
    <div className="flex flex-col gap-4">
      {back && <Link href={back.href} className="w-fit text-[clamp(14px,1.05vw,18.9px)] font-semibold" style={{ color: T.muted }}>&larr; {back.label}</Link>}
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="max-w-[20ch] text-balance text-[clamp(36px,5.2vw,96px)] font-black leading-[1.03] tracking-[-0.03em]" style={{ color: T.text }}>{title}</h1>
      <p className="max-w-[clamp(620px,48.4vw,868px)] text-[clamp(17px,1.4vw,25px)] leading-[1.6]" style={{ color: T.dim }}>{lead}</p>
    </div>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-[clamp(26px,2.8vw,50px)] font-black leading-[1.08] tracking-[-0.02em]" style={{ color: T.text }}>{children}</h2>
}

export function Card({ title, children, href, cta, tag }: { title: ReactNode; children?: ReactNode; href?: string; cta?: string; tag?: string }) {
  const body = (
    <div className="flex h-full flex-col gap-2.5 rounded-2xl border p-[clamp(18px,1.6vw,30px)] transition-colors" style={{ background: T.surface, borderColor: T.subtle }}>
      {tag && <span className="w-fit rounded-full px-2.5 py-0.5 text-[clamp(12px,0.86vw,15.4px)] font-bold" style={{ background: "#fbeaea", color: T.red }}>{tag}</span>}
      <h3 className="text-[clamp(18px,1.4vw,25px)] font-extrabold tracking-[-0.01em]" style={{ color: T.text }}>{title}</h3>
      {children && <div className="text-[clamp(15px,1.17vw,21px)] leading-[1.6]" style={{ color: T.muted }}>{children}</div>}
      {href && <span className="mt-auto pt-1 text-[clamp(14px,1.09vw,19.6px)] font-bold" style={{ color: T.red }}>{cta ?? "Read more"} &rarr;</span>}
    </div>
  )
  return href ? <Link href={href} className="block h-full hover:[&>div]:border-[#bec4cc]">{body}</Link> : body
}

export function Grid({ children, min = 280 }: { children: ReactNode; min?: number }) {
  return <div className="grid gap-[clamp(12px,1.2vw,22px)]" style={{ gridTemplateColumns: `repeat(auto-fit,minmax(min(100%,${min}px),1fr))` }}>{children}</div>
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {items.map((t) => <li key={t} className="border-l-2 pl-3.5 text-[clamp(15px,1.17vw,21px)] leading-[1.55]" style={{ borderColor: "#efc2c2", color: T.dim }}>{t}</li>)}
    </ul>
  )
}
