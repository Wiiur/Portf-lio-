import styles from './Modules/Skills.module.css';
import SectionHeading from './SectionHeading';
import { skillGroups } from '../data/portfolio';

function Skills() {
  return (
    <section className={styles.section} id="habilidades" aria-label="Habilidades">
      <div className={styles.inner}>
        <SectionHeading
          title="Habilidades"
          lead="Front-end é o meu centro; o restante é o que me permite entregar o produto inteiro quando o projeto pede."
        />
        <div className={styles.grid} data-reveal-group>
          {skillGroups.map((group) => (
            <div key={group.title} className={styles.group}>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.languages} data-reveal>
          <strong>Idiomas:</strong> inglês iniciante, avançando para o intermediário
          (leio documentação e estou em estudo contínuo) · espanhol intermediário.
        </p>
      </div>
    </section>
  );
}

export default Skills;
