import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { fadeUp, viewportConfig } from '@/animations/variants';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { educationList, educationSection } from '@/data/education';

export function Education() {
  return (
    <section
      id="education"
      className="bg-white py-20 transition-colors duration-300 dark:bg-[#09090d] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={educationSection.eyebrow}
          title={educationSection.title}
          subtitle={educationSection.subtitle}
        />

        <div className="grid grid-cols-1 gap-6">
          {educationList.map((edu) => (
            <motion.article
              key={edu.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="flex flex-col justify-between gap-4 rounded-3xl border border-violet-200/70 bg-mesh-lavender p-7 text-slate-950 shadow-glass dark:border-white/10 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cta-gradient text-white shadow-sm">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-slate-950 sm:text-2xl">
                    {edu.degree}
                  </h3>
                </div>
              </div>

              <Badge className="self-start border-violet-700 bg-white/90 text-black sm:self-center">
                {edu.graduation}
              </Badge>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
