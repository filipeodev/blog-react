import RegisterForm from '@/components/features/auth/RegisterForm'
import styles from '../publicLayout.module.css'

export default function Register() {
    return (
        <div className={styles.main}>
            <h1>Cadastrar</h1>
            <RegisterForm />
        </div>
    )
}