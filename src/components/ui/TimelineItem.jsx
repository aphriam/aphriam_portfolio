import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { fadeUp } from '@/animations/variants';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

export function TimelineItem({ item, index }) {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        'overflow-hidden rounded-2xl border transition-colors duration-200',
        isOpen
          ? 'border-violet-200 bg-gradient-to-br from-[#ede9fe] via-[#f5f3ff] to-white text-slate-950'
          : 'border-white/70 bg-white text-slate-950 hover:bg-slate-50'
      )}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
      >
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <Badge tone="accent" className="text-black">
              {item.type}
            </Badge>
            {item.period && (
              <span className="text-xs font-medium text-slate-600">{item.period}</span>
            )}
          </div>
          <h3 className="font-heading text-base font-bold text-slate-950 sm:text-lg">
            {item.role}
          </h3>
          <p className="text-xs font-medium text-violet-700 sm:text-sm">
            {item.organization}
          </p>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-300/80 bg-white text-slate-800">
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="border-t border-violet-200/70 px-5 pb-5 pt-3.5 sm:px-6"
          >
            <p className="text-sm leading-relaxed text-slate-700">{item.summary}</p>
            {item.highlights?.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
