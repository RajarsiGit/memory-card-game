import { useState, useCallback } from 'react';
import Board from './components/Board';
import GameStats from './components/GameStats';
import './App.css';

function App() {
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleMove = useCallback(() => {
    setMoves((prev) => prev + 1);
    setGameStarted(true);
  }, []);

  const handleWin = useCallback(() => {
    setGameWon(true);
  }, []);

  const handleRestart = () => {
    setMoves(0);
    setGameWon(false);
    setGameStarted(false);
    setResetTrigger((prev) => prev + 1);
  };

  return (
    <div className="app">
      <h1 className="title">🧠 Memory Card Game</h1>

      {gameWon && (
        <div className="win-message">
          🎉 Congratulations! You won in {moves} moves! 🎉
        </div>
      )}

      <GameStats
        moves={moves}
        onRestart={handleRestart}
        gameWon={gameWon}
        gameStarted={gameStarted}
      />

      <Board
        onMove={handleMove}
        onWin={handleWin}
        resetTrigger={resetTrigger}
      />
    </div>
  );
}

export default App;
