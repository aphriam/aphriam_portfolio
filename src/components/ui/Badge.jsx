import { cn } from '@/utils/cn';

const TONE_CLASSES = {
  default:
    'border-slate-300/80 bg-white/75 text-slate-700 dark:border-white/15 dark:bg-white/10 dark:text-slate-200',
  accent:
    'border-violet-300/70 bg-violet-500/10 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-200',
  dark: 'border-white/20 bg-white/10 text-white',
  custom: '',
};

function resolveToneClasses(tone, className = '') {
  const tokens = (TONE_CLASSES[tone] || '').split(/\s+/).filter(Boolean);
  const hasBg = /\b(dark:)?bg-/.test(className);
  const hasBorder = /\b(dark:)?border-/.test(className);
  const hasText = /\b(dark:)?text-(?!xs\b|sm\b|base\b|lg\b)/.test(className);

  return tokens
    .filter((token) => {
      if (hasBg && /^(dark:)?bg-/.test(token)) return false;
      if (hasBorder && /^(dark:)?border-/.test(token)) return false;
      if (hasText && /^(dark:)?text-/.test(token)) return false;
      return true;
    })
    .join(' ');
}

export function Badge({ children, tone = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm transition-colors',
        resolveToneClasses(tone, className),
        className
      )}
    >
      {children}
    </span>
  );
}
