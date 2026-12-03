import { NextRequest, NextResponse } from "next/server"

// Helpful / not helpful on one assistant reply, forwarded to the chat service (token stays server-side).
export async function POST(req: NextRequest) {
  const url = process.env.CHAT_API_URL, token = process.env.SITE_CHAT_TOKEN
  const sid = req.cookies.get("cl_chat_sid")?.value
  if (!url || !token || !sid) return NextResponse.json({ ok: false }, { status: 400 })
  const { message_id, value } = await req.json().catch(() => ({}))
  if (typeof message_id !== "string" || ![1, -1].includes(value)) return NextResponse.json({ ok: false }, { status: 422 })
  const r = await fetch(`${url}/v1/chat/feedback`, { method: "POST", headers: { "content-type": "application/json", "x-site-token": token },
    body: JSON.stringify({ session_id: sid, message_id, value }), signal: AbortSignal.timeout(10_000) }).catch(() => null)
  return NextResponse.json({ ok: !!r?.ok })
}
