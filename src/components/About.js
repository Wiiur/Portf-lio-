import styles from './Modules/About.module.css';
import SectionHeading from './SectionHeading';
import { aboutParagraphs, timeline } from '../data/portfolio';

function About() {
  return (
    <section className={styles.section} id="sobre" aria-label="Sobre mim">
      <div className={styles.inner}>
        <SectionHeading title="Sobre mim" />
        <div className={styles.grid}>
          <div className={styles.text} data-reveal-group>
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <ol className={styles.timeline} data-reveal-group aria-label="Trajetória">
            {timeline.map((item) => (
              <li key={item.title} className={styles.item}>
                <span className={styles.period}>{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default About;
