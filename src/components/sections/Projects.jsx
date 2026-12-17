import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { stagger, viewportConfig } from '@/animations/variants';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { projects, projectsSection } from '@/data/projects';

const ProjectModal = lazy(() => import('@/components/ui/ProjectModal'));

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#f1f2f8] py-20 text-slate-950 transition-colors duration-300 dark:bg-[#070709] dark:text-white sm:py-24"
    >
      {/* Warm coral-violet top glow behind oversized PROJECTS typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(251,146,60,0.45),rgba(167,139,250,0.18)_45%,transparent_75%)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="pill-eyebrow mb-4 bg-white text-slate-900 dark:bg-white/10 dark:text-white">
            {projectsSection.eyebrow}
          </span>
          <h2 className="select-none font-heading text-[16vw] font-bold leading-[0.82] tracking-tight text-slate-900/90 dark:text-white sm:text-[8.5rem] lg:text-[10.5rem]">
            {projectsSection.backdropWord}
          </h2>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="relative z-10 -mt-4 space-y-6 sm:-mt-8"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              labels={projectsSection.labels}
              onSelect={setSelectedProject}
            />
          ))}
        </motion.div>

        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            labels={projectsSection.labels}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      </div>
    </section>
  );
}
