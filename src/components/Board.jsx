import { useState, useEffect, useCallback } from 'react';
import Card from './Card';
import './Board.css';

const cardValues = ['🚀', '🎮', '🎨', '🎵', '⚡', '🌟', '🔥', '💎'];

const createDeck = () => {
  const deck = [...cardValues, ...cardValues].map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false,
  }));

  // Shuffle deck
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
};

const Board = ({ onMove, onWin, resetTrigger }) => {
  const [cards, setCards] = useState(createDeck());
  const [flippedCards, setFlippedCards] = useState([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    setCards(createDeck());
    setFlippedCards([]);
    setDisabled(false);
  }, [resetTrigger]);

  const checkMatch = useCallback(() => {
    const [first, second] = flippedCards;

    if (first.value === second.value) {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === first.id || card.id === second.id
            ? { ...card, isMatched: true }
            : card
        )
      );
      setFlippedCards([]);
      setDisabled(false);

      // Check win condition
      setCards((prevCards) => {
        const allMatched = prevCards.every(
          (card) => card.isMatched || card.id === first.id || card.id === second.id
        );
        if (allMatched) {
          setTimeout(() => onWin(), 500);
        }
        return prevCards;
      });
    } else {
      setTimeout(() => {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.id === first.id || card.id === second.id
              ? { ...card, isFlipped: false }
              : card
          )
        );
        setFlippedCards([]);
        setDisabled(false);
      }, 1000);
    }
  }, [flippedCards, onWin]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      setDisabled(true);
      onMove();
      checkMatch();
    }
  }, [flippedCards, checkMatch, onMove]);

  const handleCardClick = (clickedCard) => {
    if (flippedCards.length < 2) {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === clickedCard.id ? { ...card, isFlipped: true } : card
        )
      );
      setFlippedCards((prev) => [...prev, clickedCard]);
    }
  };

  return (
    <div className="board">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onCardClick={handleCardClick}
          disabled={disabled}
        />
      ))}
    </div>
  );
};

export default Board;
