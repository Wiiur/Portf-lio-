import styles from './Modules/Hero.module.css';
import { profile, facts, tickerSkills } from '../data/portfolio';
import portrait from '../assets/portrait';

function Hero() {
  return (
    <section className={styles.hero} id="inicio" aria-label="Apresentação">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.kicker} data-hero-fade>
            <span className={styles.dot} aria-hidden="true" />
            {profile.role} · {profile.location}
          </p>
          <h1 className={styles.title}>
            <span className={styles.lineMask}><span data-hero-line>Willian</span></span>
            <span className={styles.lineMask}><span data-hero-line>Rafael</span></span>
          </h1>
          <p className={styles.pitch} data-hero-fade>{profile.pitch}</p>
          <div className={styles.ctas} data-hero-fade>
            <a href="#projetos" className={styles.primary} data-magnetic>Ver projetos</a>
            <a href="#contato" className={styles.secondary} data-magnetic>Falar comigo</a>
          </div>

          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.label} className={styles.fact} data-hero-fade>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className={styles.photoWrap} data-hero-photo>
          <img
            src={portrait}
            alt="Foto de Willian Rafael"
            width="720"
            height="960"
            fetchpriority="high"
          />
          <svg className={styles.signal} viewBox="0 0 320 420" fill="none" aria-hidden="true" preserveAspectRatio="none">
            <path
              data-signal-path
              d="M-10 405 C 80 380, 55 315, 120 285 S 205 238, 330 218"
              stroke="#7a1e2e" strokeWidth="3" strokeLinecap="round"
            />
            <circle data-signal-node cx="60" cy="350" r="7" fill="#f7f1ec" stroke="#7a1e2e" strokeWidth="3" />
            <circle data-signal-node cx="152" cy="270" r="7" fill="#f7f1ec" stroke="#7a1e2e" strokeWidth="3" />
            <circle data-signal-node cx="256" cy="230" r="7" fill="#8c4a08" stroke="#f7f1ec" strokeWidth="3" />
          </svg>
          <figcaption className={styles.chip}>Da rede de fibra para a interface</figcaption>
        </figure>
      </div>

      <div className={styles.ticker} aria-label={`Principais tecnologias: ${tickerSkills.join(', ')}`}>
        <div className={styles.track} data-marquee aria-hidden="true">
          {[0, 1].map((copy) => (
            <span key={copy} className={styles.tickerGroup}>
              {tickerSkills.map((skill) => (
                <span key={skill} className={styles.tickerItem}>{skill}<i /></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
