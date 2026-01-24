import clsx from 'clsx';
import styles from '../Modules/CardProjects.module.css';

function Column({ className }) {
  return (
    <section className={clsx(styles.projectCard, className)}>
      <div className={styles.projectContent}>
        <a 
          href=" https://wiiur.github.io/Challenges01/" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.projectLink} 
        >
          <img 
            src="https://github.com/Wiiur/Challenges01/raw/main/design/desktop-preview.jpg"
            alt="" 
            className={styles.projectImage} 
          />
          <h2>3-column layout</h2>
          <p>
            Este projeto apresenta um layout de três colunas desenvolvido utilizando HTML e CSS. 
            O design é responsivo, garantindo que o conteúdo seja exibido de forma adequada em diferentes dispositivos e tamanhos de tela.
          </p>
        </a>
      </div>
    </section>
  );
}

export default Column;