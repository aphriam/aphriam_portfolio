import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { fadeUp } from '@/animations/variants';
import { Button } from '@/components/ui/Button';
import { cn, isPlaceholderValue } from '@/utils/cn';

const MESH_BY_THEME = {
  sky: 'bg-mesh-sky',
  lavender: 'bg-mesh-lavender',
  peach: 'bg-mesh-peach',
  slate: 'bg-mesh-slate',
};

export function ProjectCard({ project, labels, onSelect }) {
  const hasGithub = !isPlaceholderValue(project.githubUrl);
  const hasLive = !isPlaceholderValue(project.liveUrl);
  const meshClass = MESH_BY_THEME[project.theme] || MESH_BY_THEME.sky;

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${project.title} — ${labels.viewDetails}`}
      className={cn(
        'group grid cursor-pointer grid-cols-1 gap-6 overflow-hidden rounded-[28px] border border-white/60 p-6 text-slate-950 shadow-glass-dark transition-shadow duration-300 lg:grid-cols-12 lg:p-8',
        meshClass
      )}
    >
      {/* Left column: editorial title, description, pill chips & actions */}
      <div className="flex flex-col justify-between lg:col-span-7">
        <div>
          <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            <span>{project.titleLead} </span>
            <span className="font-serif font-medium italic text-slate-800">
              {project.titleAccent}
            </span>
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-300/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-800 backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center gap-3 pt-2"
          onClick={(e) => e.stopPropagation()}
        >
          <Button
            variant="dark"
            size="sm"
            href={hasGithub ? project.githubUrl : undefined}
            disabled={!hasGithub}
            target={hasGithub ? '_blank' : undefined}
            rel={hasGithub ? 'noopener noreferrer' : undefined}
            title={hasGithub ? labels.github : labels.linkPending}
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            {labels.github}
          </Button>

          <Button
            variant="primary"
            size="sm"
            href={hasLive ? project.liveUrl : undefined}
            disabled={!hasLive}
            target={hasLive ? '_blank' : undefined}
            rel={hasLive ? 'noopener noreferrer' : undefined}
            title={hasLive ? labels.liveDemo : labels.linkPending}
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            {labels.liveDemo}
          </Button>

          <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-800 group-hover:text-slate-950">
            {labels.viewDetails}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>

      {/* Right column: framed dark UI preview panel showing real key features */}
      <div className="flex items-center lg:col-span-5">
        <div className="w-full rounded-2xl border border-slate-900/15 bg-[#0c0d14] p-5 text-white shadow-xl transition-transform duration-300 group-hover:scale-[1.01]">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-orange-300">
              {labels.keyFeatures}
            </span>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/50" />
            </div>
          </div>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-snug text-slate-200"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}
