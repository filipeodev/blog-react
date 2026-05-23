'use server'

import { cookies } from "next/headers"
import { redirect } from "next/navigation";
import db from "prisma/db";

export async function logout() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (token) {
        await db.session.update({
            where: {
                token: token
            },
            data: {
                isValid: false
            }
        })
    }

    cookieStore.delete("token");

    redirect("/sign-in");
}