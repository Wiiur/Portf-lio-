import styles from './Modules/Footer.module.css';

function Footer() {
  // Pega o ano atual automaticamente (ex: 2026)
  const currentYear = new Date().getFullYear();

  // Função para rolar suavemente até o topo
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copy}>
          &copy; {currentYear} Willian Rafael. Built with React.
        </p>
        
        {/* Botão opcional de voltar ao topo */}
        <button onClick={scrollToTop} className={styles.scrollTopBtn} aria-label="Voltar ao topo">
          Voltar ao topo ↑
        </button>
      </div>
    </footer>
  );
}

export default Footer;