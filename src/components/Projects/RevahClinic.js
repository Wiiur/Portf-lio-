import clsx from 'clsx';
import styles from '../Modules/CardProjects.module.css';

function RevahClinic({ className }) {
  return (
    <section className={clsx(styles.projectCard, className)}>
      <div className={styles.projectContent}>
        <a 
          href="https://site-revah-clinic.netlify.app" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.projectLink} 
        >
          <img 
            src="https://site-revah-clinic.netlify.app/img/logo/Logo%20Vertical%202%20-%20Versa%CC%83o%201.png" 
            alt="Revah Clinic Project Screenshot" 
            className={styles.projectImage} 
          />
          <h2>Revah Clinic</h2>
          <p>
            Desenvolvimento completo de identidade visual estratégica para clínica especializada em estética facial. 
            O projeto buscou traduzir conceitos de autoestima, renovação e sofisticação através de um design minimalista e atemporal.
          </p>
        </a>
      </div>
    </section>
  );
}

export default RevahClinic;