// import LoginForm from '../../../components/features/auth/LoginForm'
import LoginForm from '@/components/features/auth/LoginForm'
import styles from '../publicLayout.module.css'

export default function SignIn(){
    return (
        <div className={styles.main}>
            <h1>Entrar</h1>
            <LoginForm />
        </div>
    )
}