import { Motion } from './Motion';
// import { Player } from '../hooks/useGame';



export function Square({ value, onClick, isWinning, disabled, currentPlayer }) {
  const isEmpty = value === null;
  const showHover = isEmpty && !disabled;

  return (
    <button
      onClick={onClick}
      disabled={disabled || value !== null}
      className={`
        w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28
        border-2 rounded-xl
        flex items-center justify-center
        text-4xl sm:text-5xl md:text-6xl font-bold
        transition-all duration-200 ease-out
        ${isWinning
          ? 'border-emerald-500 bg-emerald-500/20 scale-105 shadow-lg shadow-emerald-500/30'
          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
        }
        ${showHover
          ? 'hover:border-slate-400 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:scale-105 cursor-pointer'
          : ''
        }
        ${value !== null ? 'cursor-not-allowed' : ''}
        disabled:opacity-100
        active:scale-95
      `}
      aria-label={`Square ${value ?? 'empty'}`}
    >
      {value && (
        <Motion
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className={`
            ${value === 'X' ? 'text-sky-500' : 'text-rose-500'}
          `}
        >
          {value}
        </Motion>
      )}
      {isEmpty && showHover && (
        <span className={`
          opacity-0 group-hover:opacity-30 transition-opacity
          ${currentPlayer === 'X' ? 'text-sky-500' : 'text-rose-500'}
        `}>
          {currentPlayer}
        </span>
      )}
    </button>
  );
}
