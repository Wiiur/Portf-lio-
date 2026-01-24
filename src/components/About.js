import styles from './Modules/About.module.css';
import imgHero from '../assets/img_About2.png';

function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.container}>
        <h2>About Me</h2>
        
        <div className={styles.contentWrapper}>
          <div className={styles.content}>
            <p>
              Sou Willian Rafael, estudante de Ciência da Computação com foco em Desenvolvimento Front-end. 
              Minha trajetória une tecnologia, lógica e experiência prática, tanto no ambiente corporativo 
              quanto na construção de interfaces web modernas e funcionais.
            </p>

            <p>
              Atualmente, atuo no Centro de Operações (COP) de uma provedora de internet, onde trabalho com 
              diagnóstico avançado, troubleshooting de redes e monitoramento de sistemas críticos. Essa vivência 
              fortaleceu minha capacidade analítica, tomada de decisão rápida e resolução de problemas — habilidades 
              que levo diretamente para o desenvolvimento de software.
            </p>

            <p>
              No front-end, estou em constante evolução, com uma base sólida em HTML5 semântico, CSS3 (Flexbox e Grid) 
              e JavaScript, além de experiência inicial com React.js. Tenho grande interesse em criar interfaces 
              responsivas, organizadas e intuitivas, sempre pensando na experiência do usuário e na qualidade do código.
            </p>

            <p>
              Sou movido por curiosidade, aprendizado contínuo e desafios reais. Gosto de entender como as coisas 
              funcionam por trás da tela, desde a lógica do código até os processos técnicos que sustentam sistemas 
              e aplicações. Busco uma oportunidade como desenvolvedor júnior, onde eu possa aplicar meus conhecimentos, 
              aprender com profissionais experientes e evoluir constantemente como desenvolvedor.
            </p>
          </div>

          <img 
            src={imgHero} 
            alt="Foto de Willian Rafael" 
            className={styles.image} 
          />
        </div>
      </div>
    </section>
  );
}

export default About;