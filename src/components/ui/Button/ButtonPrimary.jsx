import styles from './buttonPrimary.module.css'

export default function ButtonPrimary({ children, type = 'submit', classType, ...props }) {
    return (
        <button type={type} {...props} className={`${styles[classType]} ${styles.btn}`}>{children}</button>
    )
}