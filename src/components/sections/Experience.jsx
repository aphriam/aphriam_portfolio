import { motion } from 'framer-motion';
import { Briefcase, Download } from 'lucide-react';
import { fadeUp, stagger, viewportConfig } from '@/animations/variants';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TimelineItem } from '@/components/ui/TimelineItem';
import { experiences, experienceSection } from '@/data/experience';
import { personalData } from '@/data/personal';
import { isPlaceholderValue } from '@/utils/cn';

export function Experience() {
  const hasResume = !isPlaceholderValue(personalData.resumeUrl);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#f3efff] py-20 text-slate-950 transition-colors duration-300 dark:bg-[#0e0717] dark:text-white sm:py-24"
    >
      {/* Atmospheric violet & coral corner glows matching Dribbble Experience/FAQ container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={experienceSection.eyebrow}
          title={experienceSection.title}
          subtitle={experienceSection.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left pastel mesh highlight card */}
          <motion.aside
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex flex-col justify-between rounded-3xl bg-mesh-peach p-7 text-slate-950 shadow-glass-dark lg:col-span-5"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-heading text-2xl font-bold tracking-tight text-slate-950">
                {personalData.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {personalData.about.summary}
              </p>
            </div>

            <div className="mt-8">
              <Button
                variant="primary"
                size="md"
                href={hasResume ? personalData.resumeUrl : undefined}
                disabled={!hasResume}
                download={hasResume ? true : undefined}
                title={
                  hasResume
                    ? personalData.heroActions.resume.label
                    : 'Resume PDF placeholder — add file to public/resume/'
                }
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {personalData.heroActions.resume.label}
              </Button>
            </div>
          </motion.aside>

          {/* Right stacked interactive experience cards */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="space-y-4 lg:col-span-7"
          >
            {experiences.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
