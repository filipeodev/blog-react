// src/lib/auth.ts
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function getSessionUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload } = await jwtVerify(token, secret);
        
        return {
            userId: payload.userId as string,
            email: payload.email as string
        };
    } catch (error) {
        return null;
    }
}
