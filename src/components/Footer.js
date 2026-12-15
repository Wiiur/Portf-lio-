import styles from './Modules/Footer.module.css';
import { profile } from '../data/portfolio';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {year} {profile.name} · {profile.location}</p>
        <p className={styles.built}>Feito com React e GSAP. Código no GitHub.</p>
        <a href="#inicio" className={styles.top}>Voltar ao topo</a>
      </div>
    </footer>
  );
}

export default Footer;
