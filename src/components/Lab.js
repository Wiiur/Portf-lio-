import { useState } from 'react';
import styles from './Modules/Lab.module.css';
import SectionHeading from './SectionHeading';
import MemoryGame from './Projects/Games/MemoryGame';
import DinoGame from './Projects/Games/DinoGame';

const GAMES = [
  {
    id: 'memory',
    name: 'Memory Tech',
    text: 'Jogo da memória com tecnologias do meu dia a dia. Estado, efeitos e lógica de pares em React puro.',
  },
  {
    id: 'dino',
    name: 'Nana Run',
    text: 'Runner de pular obstáculos com colisão calculada em tempo real. Espaço ou clique para pular.',
  },
];

function Lab() {
  const [activeGame, setActiveGame] = useState(null);

  return (
    <section className={styles.section} id="laboratorio" aria-label="Laboratório">
      <div className={styles.inner}>
        <SectionHeading
          title="Laboratório"
          lead="Dois joguinhos em React que mantenho como prova de lógica e estado — e porque portfólio também pode ser divertido."
        />
        {!activeGame && (
          <div className={styles.grid} data-reveal-group>
            {GAMES.map((game) => (
              <button
                key={game.id}
                type="button"
                className={styles.card}
                onClick={() => setActiveGame(game.id)}
              >
                <span className={styles.cardName}>{game.name}</span>
                <span className={styles.cardText}>{game.text}</span>
                <span className={styles.play}>Jogar</span>
              </button>
            ))}
          </div>
        )}
        {activeGame === 'memory' && <MemoryGame onExit={() => setActiveGame(null)} />}
        {activeGame === 'dino' && <DinoGame onExit={() => setActiveGame(null)} />}
      </div>
    </section>
  );
}

export default Lab;
