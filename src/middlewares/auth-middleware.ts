
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/db/auth";

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 1. Route Protection: Checkout requires authentication
    if (pathname.startsWith("/checkout") || pathname.startsWith("/admin")) {
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session) {
            const signInUrl = new URL("/sign-in", request.url);
            signInUrl.searchParams.set("callbackUrl", pathname);
            return NextResponse.redirect(signInUrl);
        }

        // 2. Admin Route Protection
        if (pathname.startsWith("/admin")) {
            if ((session.user as any).role !== 'admin') {
                return NextResponse.redirect(new URL("/", request.url));
            }
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/checkout/:path*",
        "/admin/:path*",
    ],
};
