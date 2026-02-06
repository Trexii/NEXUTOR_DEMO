import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // This is a simple client-side check
  // For production, verify Firebase token server-side
  
  const { pathname } = request.nextUrl
  
  // Protected routes
  if (pathname.startsWith('/dashboard')) {
    // Check if user is authenticated (this will be handled client-side by useAuth)
    // Server-side auth check would require Firebase Admin SDK
    return NextResponse.next()
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
