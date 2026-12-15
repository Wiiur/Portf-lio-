import styles from './Modules/SectionHeading.module.css';

function SectionHeading({ title, lead }) {
  return (
    <div className={styles.wrap} data-reveal>
      <h2 className={styles.title}>{title}</h2>
      <span className={styles.rule} data-rule aria-hidden="true" />
      {lead && <p className={styles.lead}>{lead}</p>}
    </div>
  );
}

export default SectionHeading;
