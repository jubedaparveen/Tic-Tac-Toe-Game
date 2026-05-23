import { Square } from './Square';
// import { Player } from '../hooks/useGame';


export function GameBoard({ board, onSquareClick, winningLine, isGameOver, currentPlayer }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl shadow-xl">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinning={winningLine.includes(index)}
          disabled={isGameOver}
          currentPlayer={currentPlayer}
        />
      ))}
    </div>
  );
}
