import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req) {
    const { pathname } = req.nextUrl;

    // Protect /admin routes
    if (pathname.startsWith("/admin")) {
        // Allow access to login page
        if (pathname === "/admin/login") {
            return NextResponse.next();
        }

        const token = req.cookies.get("admin_token")?.value;

        if (!token) {
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }

        try {
            const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default-secret-key-change-this");
            await jwtVerify(token, secret);
            return NextResponse.next();
        } catch (error) {
            // Invalid token
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};
