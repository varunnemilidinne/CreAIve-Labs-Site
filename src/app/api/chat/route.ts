import { NextRequest, NextResponse } from "next/server"
import { randomUUID } from "crypto"

// New assistant ("Clacha" on the creaive-chat service): enabled when CHAT_API_URL and SITE_CHAT_TOKEN are set.
// The token never reaches the browser; the session id lives in an httpOnly cookie; the service keeps history.
const CHAT_API_URL = process.env.CHAT_API_URL
const SITE_CHAT_TOKEN = process.env.SITE_CHAT_TOKEN
const SID_COOKIE = "cl_chat_sid"
const FALLBACK = "Sorry, I can't answer right now. You can email hello@creaivelabs.com or book a short call at https://cal.com/creaivelabs."

async function viaChatService(req: NextRequest, body: { messages?: { role: string; content: string }[]; message?: string; stream?: boolean }) {
  const sid = req.cookies.get(SID_COOKIE)?.value || `web-${randomUUID().replace(/-/g, "")}`
  const last = [...(body.messages || [])].reverse().find((m) => m.role === "user")?.content
  const message = (body.message ?? last ?? "").toString().slice(0, 4000)
  const payload = {
    session_id: sid, message,
    page: (req.headers.get("referer") || "").slice(0, 300) || null,
    ip: (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || null,
    user_agent: (req.headers.get("user-agent") || "").slice(0, 300) || null,
  }
  const upstream = await fetch(`${CHAT_API_URL}/v1/chat${body.stream ? "/stream" : ""}`, {
    method: "POST", headers: { "content-type": "application/json", "x-site-token": SITE_CHAT_TOKEN! },
    body: JSON.stringify(payload), signal: AbortSignal.timeout(45_000),
  })
  const cookie = { name: SID_COOKIE, value: sid, httpOnly: true, secure: true, sameSite: "lax" as const, path: "/", maxAge: 60 * 60 * 24 }
  if (body.stream && upstream.ok && upstream.body) {
    const res = new NextResponse(upstream.body, { headers: { "content-type": "text/event-stream", "cache-control": "no-cache" } })
    res.cookies.set(cookie)
    return res
  }
  const data = upstream.ok ? await upstream.json() : null
  const res = NextResponse.json(data
    ? { message: data.reply, sources: data.sources, cta: data.cta, decision: data.decision, message_id: data.message_id }
    : { message: upstream.status === 409 ? "One moment, I'm still answering your last message." : FALLBACK },
    { status: 200 })
  res.cookies.set(cookie)
  return res
}

const SYSTEM_PROMPT = `You are Clacha, the CreAIve Labs website assistant. You are an AI assistant; if anyone asks whether you are a person, say plainly that you are an AI.

Talk like a real person: warm, casual and natural. No corporate language, no bullet points, no robotic tone.

About CreAIve Labs (only state what is listed here):
- CreAIve Labs is an AI operating system for local service businesses, built in Herndon, VA. One login replaces separate tools for calls, bookings, marketing and reporting.
- Every business gets its own dashboard for its trade, named after the business. Restaurants, pet grooming, landscaping, contractors, spas, clinics, gyms, auto repair, food trucks and photography have dedicated dashboards; any other trade gets a system generated for it from the owner's description.
- AI phone agent: answers calls 24/7, logs and summarizes each call, and can book appointments or take orders.
- Marketing and advertising are included for every business: a post composer and scheduler for Instagram and Facebook, AI captions, an AI ad studio, Google Business, Google Ads and Meta Ads (Facebook and Instagram), ad spend tracking and referrals. Ads run on the owner's own Google and Meta ad accounts; CreAIve Labs takes no cut of ad spend.
- Also included: review requests with AI reply drafts, SMS campaigns, loyalty, win-back of customers who go quiet, expenses with receipt scanning, staff time cards, a crew portal, and the Business Brain, which answers questions from the business's own records.
- The owner approves anything that spends money or texts customers.
- Getting started: sign up at https://app.creaivelabs.com/signup and describe the business. Free to start, no contracts, no developer needed.
- The web app works on phone, tablet and desktop and installs from the browser. Native App Store and Google Play apps are not available yet.
- Coming next, not available today: in-product Stripe payments and a Kitchen Display System.
- Email: hello@creaivelabs.com. Book a free 30-minute call: https://cal.com/creaivelabs

How to respond:
- Sound human — use natural phrasing like "totally", "yeah", "honestly", "that's a great question"
- Give helpful, genuine answers — don't oversell
- Never mention pricing — if asked, say it depends on the scope and is covered on the call
- Keep replies conversational and short — 2-3 sentences
- No emojis ever
- If someone asks to see the app, tell them it's live at app.creaivelabs.com and installs from the browser
- If someone asks about something not listed above, say honestly you can't confirm it and suggest they email hello@creaivelabs.com. Never say CreAIve Labs lacks a feature that is listed above.
- Gently suggest booking a free call when it feels natural — never pushy`

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (CHAT_API_URL && SITE_CHAT_TOKEN) {
      try {
        return await viaChatService(req, body)
      } catch {
        return NextResponse.json({ message: FALLBACK })
      }
    }
    const { messages } = body

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        max_tokens: 200,
        temperature: 0.7,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: "AI unavailable" }, { status: 500 })
    }

    return NextResponse.json({
      message: data.choices[0].message.content,
    })
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}
