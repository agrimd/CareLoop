import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const ThemeToggleFooter: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <button
        onClick={toggleTheme}
        className="flex items-center space-x-2 p-3 bg-white/95 dark:bg-slate-800/95 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600/50 rounded-full hover:bg-white dark:hover:bg-slate-800 transition-all duration-200 shadow-lg backdrop-blur-sm"
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
        <span className="text-sm font-semibold hidden sm:block">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </span>
      </button>
    </div>
  );
};