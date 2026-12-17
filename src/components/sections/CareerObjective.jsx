import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { fadeUp, viewportConfig } from '@/animations/variants';
import { personalData } from '@/data/personal';

export function CareerObjective() {
  const { careerObjective } = personalData;

  return (
    <section
      id="career-objective"
      className="bg-[#f7f7fb] py-14 transition-colors duration-300 dark:bg-[#0c0c12] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="rounded-3xl bg-[#0e0a1a] p-8 text-white shadow-glass-dark sm:p-10"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cta-gradient text-white shadow-sm">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="pill-eyebrow mb-3 bg-white/10 text-white">
                {careerObjective.eyebrow}
              </span>
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                {careerObjective.title}
              </h2>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-slate-300">
                {careerObjective.statement}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
