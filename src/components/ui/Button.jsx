import { motion } from 'framer-motion';
import { buttonMotion } from '@/animations/variants';
import { cn } from '@/utils/cn';

const VARIANT_STYLES = {
  primary:
    'bg-cta-gradient text-white shadow-glow hover:shadow-glow-coral border border-transparent',
  secondary:
    'border border-slate-300/80 bg-white/80 text-slate-900 backdrop-blur-md hover:border-violet-400/70 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-white/40',
  dark: 'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 border border-transparent',
  ghost:
    'bg-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/10 border border-transparent',
};

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs sm:text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm sm:text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  disabled = false,
  className,
  onClick,
  type = 'button',
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400',
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    disabled && 'pointer-events-none opacity-45',
    className
  );

  if (href && !disabled) {
    return (
      <motion.a
        href={href}
        whileHover={buttonMotion.whileHover}
        whileTap={buttonMotion.whileTap}
        transition={buttonMotion.transition}
        className={classes}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : buttonMotion.whileHover}
      whileTap={disabled ? undefined : buttonMotion.whileTap}
      transition={buttonMotion.transition}
      className={classes}
      {...props}
    >
      {children}
    </motion.button>
  );
}
