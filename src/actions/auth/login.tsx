"use server"

import { SignJWT } from 'jose';
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import db from 'prisma/db';
import bcrypt from 'bcryptjs';

export async function login(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const senha = formData.get('senha') as string;

    if (email == '' || senha == '') {
        return {
            success: false,
            message: "Por favor, preencha todos os campos"
        }
    }
    
    const user = await db.user.findUnique({
        where: {
            email: email,
        }
    });

    const userValid = await bcrypt.compare(senha, user.password);

    if (userValid) {
        const cookieStore = await cookies();
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);

        const token = await new SignJWT({ userId: user.id, email: user.email })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("24h")
            .sign(secret);

        cookieStore.set({
            name: "token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24, // 1 dia
        });

        await db.session.create({
            data: {
                token: token,
                expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
                userId: user.id
            }
        });

        redirect("/");
    } else {
        return {
            success: false,
            message: "E-mail ou senha incorretos."
        }
    }
}