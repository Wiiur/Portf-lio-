import styles from './Modules/Contact.module.css';
import { profile } from '../data/portfolio';

function Contact() {
  return (
    <section className={styles.section} id="contato" aria-label="Contato">
      <div className={styles.inner} data-reveal>
        <h2 className={styles.title}>Vamos conversar?</h2>
        <p className={styles.lead}>
          Estou aberto a oportunidades de desenvolvimento front-end — remoto ou
          híbrido na região de Campinas. O canal mais rápido para me encontrar é
          o LinkedIn; meu código está no GitHub.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-magnetic>
            LinkedIn
          </a>
          <a className={styles.secondary} href={profile.github} target="_blank" rel="noopener noreferrer" data-magnetic>
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
