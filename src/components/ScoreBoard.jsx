import { Trophy, Minus } from 'lucide-react';



export function ScoreBoard({ scores, currentPlayer, isGameOver }) {
  return (
    <div className="flex justify-center gap-6 sm:gap-8 mb-6">
      <div
        className={`
          flex flex-col items-center px-4 py-3 rounded-xl
          transition-all duration-300
          ${!isGameOver && currentPlayer === 'X'
            ? 'bg-sky-500/20 ring-2 ring-sky-500 scale-105'
            : 'bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700'
          }
        `}
      >
        <span className={`text-2xl sm:text-3xl font-bold text-sky-500`}>X</span>
        <span className="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200 mt-1">
          {scores.X}
        </span>
      </div>

      <div className="flex flex-col items-center px-4 py-3 rounded-xl bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700">
        <Minus className="w-6 h-6 text-slate-400" />
        <span className="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200 mt-1">
          {scores.draws}
        </span>
      </div>

      <div
        className={`
          flex flex-col items-center px-4 py-3 rounded-xl
          transition-all duration-300
          ${!isGameOver && currentPlayer === 'O'
            ? 'bg-rose-500/20 ring-2 ring-rose-500 scale-105'
            : 'bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700'
          }
        `}
      >
        <span className={`text-2xl sm:text-3xl font-bold text-rose-500`}>O</span>
        <span className="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200 mt-1">
          {scores.O}
        </span>
      </div>
    </div>
  );
}
