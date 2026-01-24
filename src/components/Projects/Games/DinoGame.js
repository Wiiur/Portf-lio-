import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './Modules/DinoGame.module.css';

export default function DinoGame({ onExit }) {
  const [isJumping, setIsJumping] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const playerRef = useRef(null);
  const obstacleRef = useRef(null);

// Função de Pular (Agora memorizada)
  const jump = useCallback(() => {
    if (!isJumping && !gameOver) {
      setIsJumping(true);
      setTimeout(() => {
        setIsJumping(false);
      }, 500);
    }
  }, [isJumping, gameOver]); // Dependências da própria função jump

  // Controles (Espaço ou Clique)
  // Controles (Espaço)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.code === 'Space') {
        event.preventDefault();
        if (!hasStarted) setHasStarted(true);
        jump();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
    
    // Agora adicionamos 'jump' e 'hasStarted' aqui
  }, [hasStarted, jump]);

  // Loop do Jogo (Colisão e Pontuação)
  useEffect(() => {
    let interval;

    if (hasStarted && !gameOver) {
      interval = setInterval(() => {
        // Pontuação sobe com o tempo
        setScore((prev) => prev + 1);

        // Lógica de Colisão (Matemática pura)
        const player = playerRef.current;
        const obstacle = obstacleRef.current;

        if (player && obstacle) {
          // Pega a posição atual dos elementos na tela
          const playerBottom = parseInt(window.getComputedStyle(player).getPropertyValue('bottom'));
          const obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue('left'));

          // SE o obstáculo estiver encostando no jogador (entre 0 e 50px da esquerda)
          // E o jogador NÃO estiver alto o suficiente (menos de 40px do chão)
          // ENTÃO = Game Over
          if (obstacleLeft > 0 && obstacleLeft < 50 && playerBottom < 40) {
            setGameOver(true);
            setHasStarted(false);
          }
        }
      }, 10); // Roda a cada 10ms
    }

    return () => clearInterval(interval);
  }, [hasStarted, gameOver]);

  // Reiniciar
  const resetGame = () => {
    setGameOver(false);
    setScore(0);
    setHasStarted(true);
  };

  return (
    <div className={styles.gameContainer}>
      <div className={styles.gameHeader}>
        <h3>Nana Run ⚽</h3>
        <p>Score: {Math.floor(score / 10)}</p>
        <button onClick={onExit} className={styles.btnExit}>Sair</button>
      </div>

      <div className={styles.field} onClick={() => !hasStarted ? setHasStarted(true) : jump()}>
        
        {/* O Jogador (Nana Gangs) */}
        <div 
          ref={playerRef} 
          className={`${styles.player} ${isJumping ? styles.animateJump : ''}`}
        >
          🏃
        </div>

        {/* O Obstáculo (Carrinho/Adversário) */}
        <div 
          ref={obstacleRef} 
          className={`${styles.obstacle} ${hasStarted ? styles.animateObstacle : ''}`}
        >
          👟
        </div>

        {/* Telas de Aviso */}
        {!hasStarted && !gameOver && (
            <div className={styles.overlay}>
                <p>Pressione <strong>ESPAÇO</strong> ou <strong>CLIQUE</strong> para pular os carrinhos!</p>
            </div>
        )}

        {gameOver && (
            <div className={styles.overlay}>
                <h3 className={styles.gameOverText}>EXPULSO! 🟥</h3>
                <p>Score Final: {Math.floor(score / 10)}</p>
                <button onClick={resetGame} className={styles.btnRestart}>Jogar Novamente</button>
            </div>
        )}
      </div>
    </div>
  );
}