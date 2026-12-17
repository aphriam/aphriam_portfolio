import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { buttonMotion } from '@/animations/variants';

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={buttonMotion.whileHover}
      whileTap={buttonMotion.whileTap}
      transition={buttonMotion.transition}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 text-slate-800 backdrop-blur-md transition-colors hover:border-violet-400 hover:text-slate-950 dark:border-white/15 dark:bg-black/70 dark:text-slate-200 dark:hover:border-violet-400/60 dark:hover:text-white"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </motion.button>
  );
}
