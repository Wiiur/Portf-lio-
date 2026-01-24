import { useState, useEffect } from 'react';
import styles from './Modules/MemoryGame.module.css';

// As cartas do jogo
const cardImages = [
  { "src": "React", type: "React", matched: false },
  { "src": "JS", type: "JS", matched: false },
  { "src": "HTML", type: "HTML", matched: false },
  { "src": "CSS", type: "CSS", matched: false },
  { "src": "Node", type: "Node", matched: false },
  { "src": "Git", type: "Git", matched: false }
];

export default function MemoryGame({ onExit }) {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);

  // Embaralhar as cartas
  const shuffleCards = () => {
    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
  };

  // Lidar com a escolha
  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  // Comparar escolhas
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.type === choiceTwo.type) {
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.type === choiceOne.type) {
              return { ...card, matched: true };
            } else {
              return card;
            }
          });
        });
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  // Resetar escolha
  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(prevTurns => prevTurns + 1);
    setDisabled(false);
  };

  // Iniciar jogo automaticamente
  useEffect(() => {
    shuffleCards();
  }, []);

  return (
    <div className={styles.gameContainer}>
      <div className={styles.gameHeader}>
        <h3>Memory Tech</h3>
        <p>Turnos: {turns}</p>
        <div className={styles.controls}>
            <button onClick={shuffleCards} className={styles.btnRestart}>Reiniciar</button>
            <button onClick={onExit} className={styles.btnExit}>Sair do Jogo</button>
        </div>
      </div>

      <div className={styles.cardGrid}>
        {cards.map(card => ( 
          <div className={styles.card} key={card.id}>
            <div 
              className={card === choiceOne || card === choiceTwo || card.matched ? styles.flipped : ""}
            >
              <div className={styles.front} alt="card front">{card.src === "JS" ? "JS" : card.src === "HTML" ? "HTML" : card.src === "CSS" ? "CSS" : card.src === "Node" ? "Node" : card.src === "Git" ? "Git" : card.src}</div>
              <div 
                className={styles.back} 
                onClick={() => !disabled && handleChoice(card)}
                alt="card back"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}