import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Security headers
  response.headers.set("X-Frame-Options", "DENY")
  response.headers.set("X-Content-Type-Options", "nosniff")
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin")
  response.headers.set("X-XSS-Protection", "1; mode=block")

  // Content Security Policy
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'none';",
  )

  // Hide server information
  response.headers.set("Server", "Private")

  // Prevent indexing by search engines for sensitive pages
  const sensitiveRoutes = ["/admin", "/order", "/api"]
  const pathname = request.nextUrl.pathname

  if (sensitiveRoutes.some((route) => pathname.startsWith(route))) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet")
  }

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
