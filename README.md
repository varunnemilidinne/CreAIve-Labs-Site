# creAIve Labs — Company Website

> **What:** the CreAIve Labs company website, with scroll-linked motion built from scratch.
> **Why:** to explain an AI platform to non-technical business owners in one scroll.
> **Live:** [creaivelabs.com](https://creaivelabs.com) · **Design:** [platform system design](https://github.com/varunnemilidinne/varunnemilidinne/blob/main/docs/creaivelabs.md)

## Timeline

Built from **Apr 2026 to Nov 2026** in a private development repository: **30 commits**. This public repository is a cleaned copy of that code, with keys and personal data removed, so its own history starts in December 2026.

| Month | Commits | What shipped |
|---|---|---|
| Apr 2026 | `█████████ ` 10 | First site, AI chatbot, contact form wired to the dashboard |
| May 2026 | `███       ` 3 | Performance pass and full content overhaul |
| Jun 2026 | `██        ` 2 | Chatbot updated with live product info |
| Sep 2026 | `██████████` 11 | Homepage redesign, SEO entity data, chat proxied to the Kubernetes assistant |
| Oct 2026 | `██        ` 2 | Security page, web analytics |
| Nov 2026 | `██        ` 2 | Assistant renamed to Clacha |



**Live:** [creaivelabs.com](https://creaivelabs.com)

Company marketing site for creAIve Labs, built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4. Deployed on Vercel.

---

## Technical Details

**Animations**
All motion built from scratch with Framer Motion — scroll-linked parallax via `useScroll` + `useTransform`, staggered section reveals, modal transitions with `AnimatePresence`. No animation library presets.

**OG Image Generation**
Programmatic 1200×630 branded Open Graph images generated at the edge using `next/og` on the Vercel Edge Runtime. Zero stored image files — every share renders fresh.

**AI Chat Widget**
Floating chat widget powered by OpenAI GPT-4o mini with a custom persona (`Reddy`), multi-turn conversation memory, and an animated typing indicator. Streams responses in real time.

**SEO Layer**
Metadata API, JSON-LD Organization schema, Open Graph + Twitter cards, canonical URLs, variable fonts via `next/font`, static pre-rendering of dynamic pages via `generateStaticParams`.

**Performance**
Static generation for all pages where possible. No client-side data fetching on initial load. Edge runtime for OG generation keeps image requests fast globally.

---

## Stack

- **Framework:** Next.js 16 App Router
- **UI:** React 19, TypeScript, Tailwind CSS 4
- **Animation:** Framer Motion
- **AI Widget:** OpenAI GPT-4o mini
- **Deployment:** Vercel
- **OG Images:** Vercel Edge Runtime (`next/og`)
