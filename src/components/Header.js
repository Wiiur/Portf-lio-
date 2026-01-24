import { useState } from 'react';
import styles from './Modules/Header.module.css';

function Header() {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  const closeMenu = () => {
    setIsActive(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        
        {/* LOGO */}
        <a href="#home" className={styles.logoLink} onClick={closeMenu}>
          <h1 className={styles.logo}>PORTFOLIO</h1>
        </a>

        {/* BOTÃO HAMBÚRGUER (Só aparece no Mobile) */}
        {/* Note: Adicionei position relative inline para garantir o clique em alguns navegadores */}
        <button 
          className={`${styles.hamburger} ${isActive ? styles.hamburgerOpen : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
          style={{ position: 'relative', zIndex: 2000 }} 
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>

        {/* MENU DE NAVEGAÇÃO */}
        <nav className={`${styles.navMenu} ${isActive ? styles.navOpen : ''}`}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <a href="#home" className={styles.navLink} onClick={closeMenu}>Home</a>
            </li>
            <li className={styles.navItem}>
              <a href="#about" className={styles.navLink} onClick={closeMenu}>About</a>
            </li>
            <li className={styles.navItem}>
              <a href="#projects" className={styles.navLink} onClick={closeMenu}>Projects</a>
            </li>
            <li className={`${styles.navItem} ${styles.desktopOnly}`}> 
              <a href="#games" className={styles.navLink} onClick={closeMenu}>Games</a>
            </li>
            <li className={styles.navItem}>
              <a href="#contact" className={styles.navLink} onClick={closeMenu}>Contact</a>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;