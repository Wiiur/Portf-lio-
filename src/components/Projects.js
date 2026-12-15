import styles from './Modules/Projects.module.css';
import SectionHeading from './SectionHeading';
import { featuredProject, projects, archiveProjects } from '../data/portfolio';

const WAVE_HEIGHTS = [38, 62, 48, 80, 56, 92, 66, 44, 74, 52, 86, 60, 40, 70, 50, 64];

function FeaturedMock() {
  return (
    <div className={styles.mock} data-featured-mock aria-hidden="true">
      <div className={styles.mockBar}>
        <span /><span /><span />
        <em>voxintelligence</em>
      </div>
      <div className={styles.mockBody}>
        <div className={styles.mockSide}>
          <strong>Paciente</strong>
          <span className={styles.mockActive}>Relatório</span>
          <span>Sessões</span>
          <span>Voice Lab</span>
        </div>
        <div className={styles.mockMain}>
          <div className={styles.mockTitle} />
          <div className={styles.mockLine} />
          <div className={styles.mockLine} style={{ width: '82%' }} />
          <div className={styles.mockLine} style={{ width: '64%' }} />
          <div className={styles.wave}>
            {WAVE_HEIGHTS.map((height, i) => (
              <span key={i} data-wave-bar style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className={styles.mockLine} style={{ width: '72%' }} />
          <div className={styles.mockLine} style={{ width: '54%' }} />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const isConcept = project.status.toLowerCase().includes('conceito');
  return (
    <article className={styles.card}>
      <p className={`${styles.status} ${isConcept ? styles.statusConcept : styles.statusLive}`}>
        {project.status}
      </p>
      <h3>{project.name}</h3>
      <p className={styles.cardText}>{project.description}</p>
      <ul className={styles.stack} aria-label="Tecnologias">
        {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
      </ul>
      <a
        className={styles.cardLink}
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ${project.name} em nova aba`}
      >
        Abrir projeto
      </a>
    </article>
  );
}

function Projects() {
  const featured = featuredProject;
  return (
    <section className={styles.section} id="projetos" aria-label="Projetos">
      <div className={styles.inner}>
        <SectionHeading
          title="Projetos"
          lead="Produto real primeiro: um SaaS em beta, um cliente no ar e conceitos demonstrativos identificados como tal."
        />

        <article className={styles.featured} data-featured data-reveal>
          <div className={styles.featuredCopy}>
            <p className={styles.featuredStatus}>{featured.status}</p>
            <h3>{featured.name}</h3>
            <p className={styles.featuredText}>{featured.description}</p>
            <ul className={styles.highlights}>
              {featured.highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <ul className={styles.stackDark} aria-label="Tecnologias">
              {featured.stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
            <div className={styles.featuredActions}>
              <a
                className={styles.featuredCta}
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
              >
                {featured.cta}
              </a>
              <span>{featured.note}</span>
            </div>
          </div>
          <FeaturedMock />
        </article>

        <div className={styles.grid} data-reveal-group>
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <div className={styles.archive} data-reveal>
          <h3>Estudos anteriores</h3>
          <ul>
            {archiveProjects.map((project) => (
              <li key={project.name}>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  <span>{project.name}</span>
                  <small>{project.detail}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Projects;
