'use client';

import { login } from "@/actions/auth/login";
import ButtonPrimary from "@/components/ui/Button/ButtonPrimary";
import InputLabel from "@/components/ui/Input/InputLabel";
import Link from "next/link";
import { useActionState } from "react";

export default function LoginForm() {
    const [state, formAction, isPending] = useActionState(login, null);

    return (
        <form action={formAction}>
            
            {state?.success === false && (
                <p style={{ color: '#ef4444' }}>{state.message}</p>
            )}

            <InputLabel label="Email" type="email" name="email" id="email" />
            <InputLabel label="Senha" type="password" name="senha" id="senha" />
            <ButtonPrimary type="submit" disabled={isPending}>
                {isPending ? "Entrando ..." : "Entrar"}
            </ButtonPrimary>
            <Link href="/register">Cadastrar-se</Link>
        </form>
    )
}