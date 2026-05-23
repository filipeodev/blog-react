'use client';

import { useTransition } from "react";
import LinkAside from "../ui/LinkAside/LinkAside";
import styles from './layouts.module.css';
import { logout } from "@/actions/auth/logout";
import ButtonPrimary from "../ui/Button/ButtonPrimary";


export default function Aside() {
    const [isPending, startTransition] = useTransition();

    const handleLogout = () => {
        startTransition(async () => {
            await logout();
        })
    }
    return (
        <aside className={styles.aside}>
            <div className={styles.logo}>
                <h2>Meu blog</h2>
            </div>

            <nav className={styles.nav}>
                <LinkAside href="/">Feed</LinkAside>
                <LinkAside href="/post">Posts</LinkAside>
                <ButtonPrimary type="button" onClick={handleLogout}  classType="success" disabled={isPending}>
                    {isPending ? "Saindo ..." : "Logout"}
                </ButtonPrimary>
            </nav>
        </aside>
    )
}