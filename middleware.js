import { NextResponse } from "next/server"

export function middleware(request) {
    // Get the pathname of the request
    const { pathname } = request.nextUrl

    // Define public routes that don't require authentication
    const publicRoutes = ["/login", "/signup", "/otp", "/terms-conditions", "/privacy-policy", "/refund-policy"]

    // Check if the current path is a public route
    const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route))

    // Get the token from cookies or check if we need to redirect to login
    const token = request.cookies.get("authToken")?.value

    // If it's a public route, allow access
    if (isPublicRoute) {
        // If user is already authenticated and trying to access auth pages, redirect to home
        if (token && (pathname.startsWith("/login") || pathname.startsWith("/signup") || pathname.startsWith("/otp"))) {
            return NextResponse.redirect(new URL("/", request.url))
        }
        return NextResponse.next()
    }

    // For protected routes, check if user is authenticated
    if (!token) {
        // Redirect to login if not authenticated
        return NextResponse.redirect(new URL("/login", request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder
         */
        "/((?!api|_next/static|_next/image|favicon.ico|public|images).*)",
    ],
}
