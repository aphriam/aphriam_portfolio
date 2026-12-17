import { motion } from 'framer-motion';
import { stagger, viewportConfig } from '@/animations/variants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SkillCard } from '@/components/ui/SkillCard';
import { skillCategories, skillsSection } from '@/data/skills';

export function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#f7f7fb] py-20 transition-colors duration-300 dark:bg-[#0c0c12] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={skillsSection.eyebrow}
          title={skillsSection.title}
          subtitle={skillsSection.subtitle}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((group, index) => (
            <SkillCard key={group.id} group={group} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
