import { Gamepad2 } from 'lucide-react';

export function GameTitle() {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
      <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg shadow-emerald-500/30">
        <Gamepad2 className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
        Tic Tac Toe
      </h1>
    </div>
  );
}
