

export function StatusBar({ currentPlayer, winner, isDraw, isGameOver }) {
  const getStatusMessage = () => {
    if (winner) {
      return (
        <>
          <span className={winner === 'X' ? 'text-sky-500' : 'text-rose-500'}>{winner}</span>
          <span className="text-slate-700 dark:text-slate-200"> wins!</span>
        </>
      );
    }
    if (isDraw) {
      return <span className="text-amber-500 font-semibold">It's a draw!</span>;
    }
    return (
      <>
        <span className="text-slate-500 dark:text-slate-400">Turn: </span>
        <span className={`font-bold ${currentPlayer === 'X' ? 'text-sky-500' : 'text-rose-500'}`}>
          {currentPlayer}
        </span>
      </>
    );
  };

  return (
    <div className="text-xl sm:text-2xl font-semibold mb-6 flex items-center justify-center">
      {getStatusMessage()}
    </div>
  );
}
