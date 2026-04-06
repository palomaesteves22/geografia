import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

const NotFound = () => {
  return (
    <div className={styles.page}>
      <h1>🌍 Página não encontrada</h1>
      <Link to="/">Voltar para Home</Link>
    </div>
  )
}

export default NotFound