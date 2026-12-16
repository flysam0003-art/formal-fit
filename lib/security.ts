import type { NextRequest } from "next/server"

export function hasSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin")
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim()
  const host = forwardedHost || request.headers.get("host")
  const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim()
  const protocol = forwardedProtocol || request.nextUrl.protocol.slice(0, -1)

  if (!origin || !host || !protocol) return false

  try {
    const receivedOrigin = new URL(origin).origin
    const expectedOrigin = new URL(`${protocol}://${host}`).origin
    return receivedOrigin === expectedOrigin
  } catch {
    return false
  }
}
