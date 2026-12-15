import { useEffect, useState } from 'react';
import styles from './Modules/Header.module.css';
import { navLinks, profile } from '../data/portfolio';

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open ]);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.progress} data-progress aria-hidden="true" />
      <div className={styles.inner}>
        <a href="#inicio" className={styles.brand} onClick={close} aria-label="Willian Rafael — voltar ao início">
          <span className={styles.mark} aria-hidden="true">WR</span>
          <span className={styles.brandText}>
            Willian Rafael
            <small>Front-End</small>
          </span>
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? styles.barOpen1 : ''} />
          <span className={open ? styles.barOpen2 : ''} />
        </button>

        <nav id="menu-principal" className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label="Navegação principal">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>{link.label}</a>
              </li>
            ))}
            <li>
              <a className={styles.github} href={profile.github} target="_blank" rel="noopener noreferrer" onClick={close}>
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
