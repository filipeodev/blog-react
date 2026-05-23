import styles from './inputLabel.module.css'

export default function InputLabel({ label, type, name, id }) {
    return (
        <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor={id}>{label}</label>
            <input className={styles.input} type={type} name={name} id={id} />
        </div>
    )
}