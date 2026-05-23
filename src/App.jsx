import { useState, useRef, useEffect } from 'react';
import { GameTitle } from './components/GameTitle';
import { ScoreBoard } from './components/ScoreBoard';
import { GameBoard } from './components/GameBoard';
import { StatusBar } from './components/StatusBar';
import { GameControls } from './components/GameControls';
import { useGame } from './hooks/useGame';
import { useDarkMode } from './hooks/useGameState';
import { useSound } from './hooks/useSound';

function App() {
  const {
    board,
    currentPlayer,
    winner,
    winningLine,
    isDraw,
    isGameOver,
    scores,
    makeMove,
    resetGame,
    resetScores,
  } = useGame();

  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const { playMove, playWin, playDraw } = useSound(soundEnabled);

  const prevWinnerRef = useRef(null);
  const prevDrawRef = useRef(isDraw);

  useEffect(() => {
    if (winner && winner !== prevWinnerRef.current) {
      playWin();
    }
    prevWinnerRef.current = winner;
  }, [winner, playWin]);

  useEffect(() => {
    if (isDraw && !prevDrawRef.current) {
      playDraw();
    }
    prevDrawRef.current = isDraw;
  }, [isDraw, playDraw]);

  const handleSquareClick = (index) => {
    if (!board[index] && !isGameOver) {
      playMove();
      makeMove(index);
    }
  };

  const toggleSound = () => setSoundEnabled((prev) => !prev);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center p-4 transition-colors duration-500">
      <div className="w-full max-w-md">
        <GameTitle />

        <ScoreBoard
          scores={scores}
          currentPlayer={currentPlayer}
          isGameOver={isGameOver}
        />

        <StatusBar
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
          isGameOver={isGameOver}
        />

        <div className="flex justify-center">
          <GameBoard
            board={board}
            onSquareClick={handleSquareClick}
            winningLine={winningLine}
            isGameOver={isGameOver}
            currentPlayer={currentPlayer}
          />
        </div>

        <GameControls
          onResetGame={resetGame}
          onResetScores={resetScores}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />

        <footer className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>Click any square to start • First to 3 in a row wins!</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
