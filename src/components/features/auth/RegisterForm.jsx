'use client';

import InputLabel from '@/components/ui/Input/InputLabel';
import styles from './auth.module.css';
import ButtonPrimary from '@/components/ui/Button/ButtonPrimary';
import { register } from '@/actions/auth/register';
import { useActionState } from 'react';
import Link from 'next/link';


export default function RegisterForm() {
    const [state, formAction] = useActionState(register, null);

    return (
        <form action={formAction}>
            {state?.success === false && (
                <p style={{ color: '#ef4444' }}>{state.message}</p>
            )}

            <InputLabel label="Nome" type="text" name="name" id="name"/>
            <InputLabel label="Email" type="email" name="email" id="email"/>
            <InputLabel label="Senha" type="password" name="senha" id="senha"/>
            <ButtonPrimary type="submit">Cadastrar</ButtonPrimary>
            <Link href="/sign-in">Entrar</Link>
        </form>
    )

}