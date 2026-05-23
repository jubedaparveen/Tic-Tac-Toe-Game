import { RefreshCw, RotateCcw, Sun, Moon, Volume2, VolumeX } from 'lucide-react';


export function GameControls({
  onResetGame,
  onResetScores,
  isDarkMode,
  onToggleDarkMode,
  soundEnabled,
  onToggleSound,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">
      <button
        onClick={onResetGame}
        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label="Reset game"
      >
        <RefreshCw className="w-5 h-5" />
        Reset Game
      </button>

      <button
        onClick={onResetScores}
        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label="Reset all scores"
      >
        <RotateCcw className="w-5 h-5" />
        Reset Scores
      </button>

      <div className="flex gap-2">
        <button
          onClick={onToggleDarkMode}
          className="p-2.5 rounded-xl bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 hover:ring-2 hover:ring-slate-400 dark:hover:ring-slate-500 hover:scale-105 active:scale-95 transition-all duration-200"
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-amber-500" />
          ) : (
            <Moon className="w-5 h-5 text-slate-600" />
          )}
        </button>

        <button
          onClick={onToggleSound}
          className="p-2.5 rounded-xl bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 hover:ring-2 hover:ring-slate-400 dark:hover:ring-slate-500 hover:scale-105 active:scale-95 transition-all duration-200"
          aria-label={soundEnabled ? 'Disable sound' : 'Enable sound'}
        >
          {soundEnabled ? (
            <Volume2 className="w-5 h-5 text-emerald-500" />
          ) : (
            <VolumeX className="w-5 h-5 text-slate-400" />
          )}
        </button>
      </div>
    </div>
  );
}
