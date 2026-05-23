import styles from './publicLayout.module.css'

export default function PublicLayout({ children }){
    return (
        <div className={styles.app_container}>
            {children}
        </div>
    )
}