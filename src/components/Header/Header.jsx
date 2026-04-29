import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoAccent}>DMC</span>
          <span className={styles.logoSub}>Catalog</span>
        </Link>
        <p className={styles.tagline}>Dynamic Multi-Category Catalog</p>
      </div>
    </header>
  );
}
