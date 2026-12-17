import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { modalBackdrop, modalContent } from '@/animations/variants';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { isPlaceholderValue } from '@/utils/cn';

export default function ProjectModal({ project, labels, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  const hasGithub = project && !isPlaceholderValue(project.githubUrl);
  const hasLive = project && !isPlaceholderValue(project.liveUrl);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            variants={modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/20 bg-white p-6 text-slate-950 shadow-2xl dark:bg-[#101018] dark:text-white sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.closeModal}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h3
              id="project-modal-title"
              className="pr-10 font-heading text-2xl font-bold sm:text-3xl"
            >
              <span>{project.titleLead} </span>
              <span className="font-serif font-medium italic">{project.titleAccent}</span>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {project.description}
            </p>

            <div className="mt-5">
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {labels.techStack}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech} tone="accent">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {labels.keyFeatures}
              </h4>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-orange-300"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200/80 pt-5 dark:border-white/10">
              <Button
                variant="dark"
                href={hasGithub ? project.githubUrl : undefined}
                disabled={!hasGithub}
                target={hasGithub ? '_blank' : undefined}
                rel={hasGithub ? 'noopener noreferrer' : undefined}
                title={hasGithub ? labels.github : labels.linkPending}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {labels.github}
              </Button>
              <Button
                variant="primary"
                href={hasLive ? project.liveUrl : undefined}
                disabled={!hasLive}
                target={hasLive ? '_blank' : undefined}
                rel={hasLive ? 'noopener noreferrer' : undefined}
                title={hasLive ? labels.liveDemo : labels.linkPending}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {labels.liveDemo}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
