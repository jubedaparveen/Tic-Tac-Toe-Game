import { useState, useCallback } from 'react';



const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(board){
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: combo };
    }
  }
  return null;
}

export function useGame() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const result = calculateWinner(board);
  const winner = result?.winner ?? null;
  const winningLine = result?.line ?? [];
  const isDraw = !winner && board.every((cell) => cell !== null);
  const isGameOver = winner !== null || isDraw;

  const makeMove = useCallback(
    (index) => {
      if (board[index] || isGameOver) return;

      const newBoard = [...board];
      newBoard[index] = currentPlayer;
      setBoard(newBoard);

      const moveResult = calculateWinner(newBoard);
      if (moveResult?.winner) {
        setScores((prev) => ({
          ...prev,
          [moveResult.winner]: prev[moveResult.winner] + 1,
        }));
      } else if (newBoard.every((cell) => cell !== null)) {
        setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      }

      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    },
    [board, currentPlayer, isGameOver]
  );

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
  }, []);

  const resetScores = useCallback(() => {
    setScores({ X: 0, O: 0, draws: 0 });
    resetGame();
  }, [resetGame]);

  return {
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
  };
}
