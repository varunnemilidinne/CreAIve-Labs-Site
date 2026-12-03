import { NextResponse, type NextRequest } from "next/server"
import { rateLimit } from "@/lib/rate-limit"

// The website chatbot calls a paid AI model; limit repeated calls per address.
export function proxy(req: NextRequest) {
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim()
  const res = rateLimit(`chat:${ip}`, 20, 60_000)
  if (res.ok) return NextResponse.next()
  return NextResponse.json(
    { error: "Too many messages. Please wait a moment and try again." },
    { status: 429, headers: { "Retry-After": String(res.retryAfter) } },
  )
}

export const config = {
  matcher: ["/api/chat"],
}
