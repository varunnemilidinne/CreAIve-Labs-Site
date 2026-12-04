# creAIve Labs — Company Website

> **What:** the CreAIve Labs company website, with scroll-linked motion built from scratch.
> **Why:** to explain an AI platform to non-technical business owners in one scroll.
> **Live:** [creaivelabs.com](https://creaivelabs.com) · **Design:** [platform system design](https://github.com/varunnemilidinne/varunnemilidinne/blob/main/docs/creaivelabs.md)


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
