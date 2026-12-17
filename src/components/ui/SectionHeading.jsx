import { motion } from 'framer-motion';
import { fadeUp, viewportConfig } from '@/animations/variants';
import { cn } from '@/utils/cn';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={cn('mb-10 max-w-2xl sm:mb-12', alignment)}
    >
      {eyebrow && (
        <span
          className={cn(
            'pill-eyebrow mb-4',
            dark
              ? 'bg-white/10 text-white'
              : 'bg-white text-slate-800 dark:bg-white/10 dark:text-slate-100'
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]',
          dark ? 'text-white' : 'text-slate-950 dark:text-white'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-3 text-sm leading-relaxed sm:text-base',
            dark ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
