import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { mobileMenu } from '@/animations/variants';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { navigationData } from '@/data/navigation';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/utils/cn';

export function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => navigationData.links.map((link) => link.id), []);
  const activeId = useScrollSpy(sectionIds);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-4 sm:top-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3"
      >
        <a
          href={navigationData.brand.href}
          className="pill-eyebrow bg-white/85 text-slate-950 backdrop-blur-md transition-transform hover:scale-[1.02] dark:bg-black/80 dark:text-white"
        >
          <span className="text-gradient-cta font-heading text-sm font-bold tracking-tight">
            {navigationData.brand.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 px-2 py-1.5 backdrop-blur-xl dark:border-white/15 dark:bg-black/70 md:flex">
          {navigationData.links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={cn(
                  'relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors lg:text-sm',
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full border border-slate-900/10 bg-slate-900/10 backdrop-blur-md dark:border-white/20 dark:bg-white/15"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={navigationData.cta.href}
            className="hidden items-center gap-1.5 rounded-full bg-cta-gradient px-4 py-2 text-xs font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            <span>{navigationData.cta.label}</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20">
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 text-slate-900 backdrop-blur-md dark:border-white/15 dark:bg-black/75 dark:text-white md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200/80 bg-white/95 p-3 backdrop-blur-xl dark:border-white/15 dark:bg-black/90 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navigationData.links.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-slate-900/10 text-slate-950 dark:bg-white/15 dark:text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
