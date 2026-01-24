import styles from './Modules/Home.module.css';
import bgImage from '../assets/Backgroud_home.png'; // Importe sua imagem aqui

function Home() {
  return (
    <section 
      className={styles.section} 
      id="home"
      style={{ backgroundImage: `url(${bgImage})` }} // Aplica o background via estilo inline
    >
        {/* Overlay escuro para garantir leitura do texto */}
        <div className={styles.overlay}></div>

        <div className={styles.container}>
            {/* Introdução pequena */}
            <span className={styles.introText}>Seja, Bem-Vindo!</span>
            
            {/* Nome e Cargo com destaque semântico */}
            <h1>
                Willian Rafael
                <span className={styles.highlight}>Front-End Developer</span>
            </h1>

            {/* Pitch curto (Elevator Pitch) */}
            <p className={styles.description}>
                Transformando problemas complexos em interfaces modernas e intuitivas. 
                Estudante de Ciência da Computação focado em criar experiências web de alto impacto.
            </p>

            {/* Botões de Ação (Call to Action) */}
            <div className={styles.ctaGroup}>
                <a href="#projects" className={styles.btnPrimary}>
                    Ver Projetos
                </a>
                <a href="#contact" className={styles.btnSecondary}>
                    Entrar em Contato
                </a>
            </div>
        </div>
    </section>
  );
}

export default Home;