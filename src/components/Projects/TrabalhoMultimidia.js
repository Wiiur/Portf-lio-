import clsx from 'clsx';
import styles from '../Modules/CardProjects.module.css';

function TrabalhoMultimidia({ className }) {
  return (
    <section className={clsx(styles.projectCard, className)}>
      <div className={styles.projectContent}>
        <a 
          href=" https://wiiur.github.io/Trabalho-Multimidia/" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.projectLink} 
        >
          <img 
            src="https://hofcapital.com/static/e3945c6045ac66088c51459ca62549ad/67d4a/neuralink-white-font-logo-transparent-background-.png" 
            alt="Trabalho Multimidia Project Screenshot" 
            className={styles.projectImage} 
          />
          <h2>Trabalho Multimidia</h2>
          <p>
            Este projeto foi desenvolvido como parte de um trabalho acadêmico para a disciplina de Multimídia. 
            O objetivo principal foi criar um site sobre uma tecnologia inovadora, utilizando HTML e CSS para estruturar e estilizar o conteúdo.
          </p>
        </a>
      </div>
    </section>
  );
}

export default TrabalhoMultimidia;