import clsx from 'clsx';
import styles from '../Modules/CardProjects.module.css';

function ProductPreviewCard({ className }) {
  return (
    <section className={clsx(styles.projectCard, className)}>
      <div className={styles.projectContent}>
        <a 
          href="https://wiiur.github.io/Solution-01/" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.projectLink} 
        >
          <img 
            src="https://github.com/Wiiur/Solution-01/raw/main/design/desktop-preview.jpg"
            alt="Product Preview Card" 
            className={styles.projectImage} 
          />
          <h2>Product Preview Card</h2>
          <p>
            Este projeto consiste em um cartão de pré-visualização de produto desenvolvido utilizando HTML e CSS. 
            O design é responsivo e adaptável a diferentes tamanhos de tela, proporcionando uma experiência de usuário agradável em dispositivos móveis e desktops.
          </p>
        </a>
      </div>
    </section>
  );
}

export default ProductPreviewCard;