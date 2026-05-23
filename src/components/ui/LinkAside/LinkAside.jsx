import Link from "next/link";
import styles from './linkAside.module.css';

export default function LinkAside({ href, style = true, children = '/' }) {
    return (
        <Link href={href} className={style ? styles.linkAside : ''}>{children}</Link>
    )
}