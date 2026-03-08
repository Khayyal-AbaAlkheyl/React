import { useCallback, useState } from "react";

export const useGameLogic = (cardValues) => {
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const [cards, setCards] = useState(() => {
    const shuffled = shuffleArray(cardValues);
    return shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
  });
  const [FlippedCards, setFlippedCards] = useState([]);
  const [MatchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const initializeGame = useCallback(() => {
    const shuffled = shuffleArray(cardValues);
    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(finalCards);
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setMatchedCards([]);
    setFlippedCards([]);
  }, [cardValues]);

  // No useEffect needed if we initialize in useState, but for restart, we have initializeGame

  const handleCardClick = (card) => {
    //no clicking is ok if card if flipped or matched
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      FlippedCards.length === 2
    ) {
      return;
    }
    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else {
        return c;
      }
    });
    //
    setCards(newCards);

    const newFlippedCards = [...FlippedCards, card.id];
    setFlippedCards(newFlippedCards);

    //Check for a macth
    if (FlippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[FlippedCards[0]];
      if (firstCard.value === card.value) {
        setScore((prev) => prev + 1);
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);

          //
          setCards((prev) =>
            prev.map((c) => {
              if (c.id === card.id || c.id === firstCard.id) {
                return { ...c, isMatched: true };
              } else {
                return c;
              }
            }),
          );
          setIsLocked(false);
          setFlippedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          const flippedBackCards = newCards.map((c) => {
            if (newFlippedCards.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });
          setCards(flippedBackCards);
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
        //flip back card 1,2
      }
      setMoves((prev) => prev + 1);
    }
  };

  const isGameCompelete = MatchedCards.length === cardValues.length;

  return {
    cards,
    score,
    moves,
    isGameCompelete,
    initializeGame,
    handleCardClick,
  };
};
