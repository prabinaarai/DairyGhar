import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { cookies } from "next/headers";

export async function POST(req) {
    try {
        const { email, password } = await req.json();

        await connectDB();
        const user = await User.findOne({ email });

        if (!user) {
            return Response.json({ message: "Invalid credentials" }, { status: 401 });
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return Response.json({ message: "Invalid credentials" }, { status: 401 });
        }

        if (user.role !== "admin") {
            return Response.json({ message: "Unauthorized" }, { status: 403 });
        }

        // Create JWT
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default-secret-key-change-this");
        const token = await new SignJWT({ userId: user._id, role: user.role })
            .setProtectedHeader({ alg: "HS256" })
            .setExpirationTime("24h")
            .sign(secret);

        // Set Cookie
        (await cookies()).set("admin_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
        });

        return Response.json({ message: "Logged in successfully" });
    } catch (error) {
        console.error("Login error:", error);
        return Response.json({ message: "Internal server error" }, { status: 500 });
    }
}
