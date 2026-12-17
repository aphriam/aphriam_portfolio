import { Github, Linkedin, Mail } from 'lucide-react';
import { contactData } from '@/data/contact';
import { navigationData } from '@/data/navigation';
import { isPlaceholderValue } from '@/utils/cn';

export function Footer() {
  const year = new Date().getFullYear();
  const hasEmail = !isPlaceholderValue(contactData.email);
  const hasLinkedin = !isPlaceholderValue(contactData.linkedin);
  const hasGithub = !isPlaceholderValue(contactData.github);

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-b from-white via-[#f3e8ff] to-[#c4b5fd] pt-14 dark:border-white/10 dark:from-[#09090d] dark:via-[#161028] dark:to-[#2e1065]">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 pb-10 md:grid-cols-3">
          <div>
            <span className="pill-eyebrow bg-white/80 text-slate-900 dark:bg-white/10 dark:text-white">
              <span className="text-gradient-cta font-heading font-bold">
                {navigationData.brand.name}
              </span>
            </span>
            <p className="mt-4 max-w-xs text-sm text-slate-600 dark:text-slate-300">
              {navigationData.footer.summary}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={hasEmail ? `mailto:${contactData.email}` : '#contact'}
                aria-label={contactData.labels.email}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cta-gradient text-white shadow-sm transition-transform hover:scale-105"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hasLinkedin ? contactData.linkedin : '#contact'}
                target={hasLinkedin ? '_blank' : undefined}
                rel={hasLinkedin ? 'noopener noreferrer' : undefined}
                aria-label={contactData.labels.linkedin}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cta-gradient text-white shadow-sm transition-transform hover:scale-105"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hasGithub ? contactData.github : '#contact'}
                target={hasGithub ? '_blank' : undefined}
                rel={hasGithub ? 'noopener noreferrer' : undefined}
                aria-label={contactData.labels.github}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cta-gradient text-white shadow-sm transition-transform hover:scale-105"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white">
              Quick Links
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {navigationData.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-right">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white">
              {contactData.labels.email}
            </p>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
              {contactData.email}
            </p>
            <p className="mt-4 text-xs text-slate-600 dark:text-slate-400">
              &copy; {year} {navigationData.footer.copyrightName}.{' '}
              {navigationData.footer.builtWith}
            </p>
          </div>
        </div>
      </div>

      {/* Oversized cut-off watermark matching reference footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center"
      >
        <p className="-mb-6 font-heading text-[19vw] font-bold leading-none tracking-tight text-white/55 dark:text-white/15 sm:-mb-10">
          {navigationData.footer.watermark}
        </p>
      </div>
    </footer>
  );
}
