import { useState } from 'react';
import styles from './Modules/Games.module.css';
import MemoryGame from './Projects/Games/MemoryGame';
import DinoGame from './Projects/Games/DinoGame'; // <--- IMPORTE O NOVO JOGO

function Games() {
  const [activeGame, setActiveGame] = useState(null);

  const closeGame = () => {
    setActiveGame(null);
  };

  return (
    <section id="games" className={styles.section}>
      <div className={styles.container}>
        
        {/* LISTA DE JOGOS */}
        {!activeGame && (
            <>
                <h2>Game Zone</h2>
                <p className={styles.subtitle}>Relaxe um pouco e teste suas habilidades.</p>
                
                <div className={styles.gamesList}>
                    {/* Jogo 1: Memória */}
                    <div className={styles.gameCard} onClick={() => setActiveGame('memory')}>
                        <div className={styles.gameIcon}>🧠</div>
                        <h3>Memory Tech</h3>
                        <p>Encontre os pares das tecnologias.</p>
                        <span className={styles.playBtn}>Jogar Agora</span>
                    </div>

                    {/* Jogo 2: Nana Run (NOVO) */}
                    <div className={styles.gameCard} onClick={() => setActiveGame('dino')}>
                        <div className={styles.gameIcon}>⚽</div>
                        <h3>Nana Run</h3>
                        <p>Pule os carrinhos com os Nana Gangs.</p>
                        <span className={styles.playBtn}>Jogar Agora</span>
                    </div>
                </div>
            </>
        )}

        {/* ÁREA DE JOGAR */}
        
        {/* Renderiza Jogo da Memória */}
        {activeGame === 'memory' && (
            <MemoryGame onExit={closeGame} />
        )}

        {/* Renderiza Dino Game (NOVO) */}
        {activeGame === 'dino' && (
            <DinoGame onExit={closeGame} />
        )}

      </div>
    </section>
  );
}

export default Games;