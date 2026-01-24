import styles from './Modules/Contact.module.css';

function Contact() {
    return (
        <section id="contact" className={styles.section}>
            <div className={styles.container}>
                <h2>Contact Me</h2>
                <p className={styles.description}>
                    Se você gostou do meu trabalho ou quer bater um papo sobre tecnologia, 
                    sinta-se à vontade para me mandar uma mensagem!
                </p>

                <div className={styles.linksWrapper}>
                    {/* Card de Email (Principal) */}
                    <a href="mailto:Will.rafael6262@gmail.com" className={styles.emailCard}>
                        <span className={styles.cardLabel}>Entre em contato via Email</span>
                        <span className={styles.cardValue}>will.rafael6262@gmail.com</span>
                    </a>

                    {/* Links Sociais (Lado a Lado) */}
                    <div className={styles.socialGrid}>
                        <a 
                            href="https://www.linkedin.com/in/willian-rafael-0a6526263/" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className={styles.socialBtn}
                        >
                            LinkedIn
                        </a>
                        
                        <a 
                            href="https://github.com/Wiiur" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className={styles.socialBtn}
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;