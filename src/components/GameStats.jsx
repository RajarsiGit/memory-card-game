import { useState, useEffect } from 'react';
import './GameStats.css';

const GameStats = ({ moves, onRestart, gameWon, gameStarted }) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval;
    if (gameStarted && !gameWon) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, gameWon]);

  useEffect(() => {
    if (!gameStarted) {
      setTime(0);
    }
  }, [gameStarted]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="game-stats">
      <div className="stats-container">
        <div className="stat">
          <span className="stat-label">Moves:</span>
          <span className="stat-value">{moves}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Time:</span>
          <span className="stat-value">{formatTime(time)}</span>
        </div>
      </div>
      <button className="restart-button" onClick={onRestart}>
        🔄 Restart
      </button>
    </div>
  );
};

export default GameStats;
