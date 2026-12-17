import { motion } from 'framer-motion';
import { Briefcase, Code2, Compass, GraduationCap } from 'lucide-react';
import { fadeUp, stagger, viewportConfig } from '@/animations/variants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { educationList } from '@/data/education';
import { experiences } from '@/data/experience';
import { personalData } from '@/data/personal';

export function About() {
  const { about, careerObjective } = personalData;
  const primaryEdu = educationList[0];
  const internship = experiences[0];
  const training = experiences[1];

  return (
    <section
      id="about"
      className="bg-white py-20 text-slate-900 transition-colors duration-300 dark:bg-[#09090d] dark:text-slate-100 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />

        {/* Editorial mixed-contrast statement matching Dribbble About section */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-4xl space-y-5"
        >
          <p className="font-heading text-xl font-semibold leading-snug text-slate-950 dark:text-white sm:text-2xl lg:text-[1.7rem]">
            {about.introduction}
          </p>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
            {about.summary}
          </p>
        </motion.div>

        {/* 3-column Dribbble Bento row using only real profile data */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {/* Left lavender mesh card */}
          <motion.article
            variants={fadeUp}
            className="flex flex-col justify-between rounded-3xl border border-violet-200/70 bg-mesh-lavender p-7 shadow-glass dark:border-white/10"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cta-gradient text-white shadow-sm">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-700">
                {primaryEdu.graduation}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-slate-950">
                {primaryEdu.degree}
              </h3>
            </div>
          </motion.article>

          {/* Center stacked dark-aurora + peach bento cards */}
          <div className="grid grid-cols-1 gap-5">
            <motion.article
              variants={fadeUp}
              className="rounded-3xl bg-[#0e0a1a] p-6 text-white shadow-glass-dark"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cta-gradient text-white">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">{internship.period}</p>
                  <h3 className="font-heading text-sm font-bold text-white">
                    {internship.role}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-300">{internship.organization}</p>
            </motion.article>

            <motion.article
              variants={fadeUp}
              className="rounded-3xl border border-orange-200/70 bg-mesh-peach p-6 shadow-glass dark:border-white/10"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-slate-950">
                    {training.role}
                  </h3>
                  <p className="text-xs text-slate-600">{training.organization}</p>
                </div>
              </div>
            </motion.article>
          </div>

          {/* Right warm dark card */}
          <motion.article
            variants={fadeUp}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#111015] p-7 text-white shadow-glass-dark"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-orange-400/20 blur-2xl"
            />
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-orange-300">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-200">
              &ldquo;{careerObjective.statement}&rdquo;
            </p>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
