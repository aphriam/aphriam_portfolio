import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, User } from 'lucide-react';
import { fadeUp, stagger } from '@/animations/variants';
import { Button } from '@/components/ui/Button';
import { personalData } from '@/data/personal';
import { useTypewriter } from '@/hooks/useTypewriter';
import { isPlaceholderValue } from '@/utils/cn';

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const typedRole = useTypewriter(personalData.roles);
  const hasResume = !isPlaceholderValue(personalData.resumeUrl);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#f6f6fa] pt-20 text-slate-950 dark:bg-[#050507] dark:text-white"
    >
      {/* Subtle radial top vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(167,139,250,0.14),transparent_60%)] dark:bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.08),transparent_58%)]"
      />

      {/* Main centered monochrome portrait stage + overlaid greeting */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        {/* Reserved centered portrait frame */}
        <div className="relative flex h-[360px] w-full max-w-md items-end justify-center sm:h-[440px]">
          {/* Giant monogram letters positioned directly behind the portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex w-screen -translate-x-1/2 -translate-y-1/2 select-none items-center justify-center overflow-hidden"
          >
            <span className="font-heading text-[42vw] font-bold leading-none tracking-tighter text-slate-950/[0.045] dark:text-white/[0.50] sm:text-[24rem]">
              {personalData.monogram}
            </span>
          </div>

          {!imgError ? (
            <img
              key={personalData.profileImage}
              src={personalData.profileImage}
              alt={personalData.profileImageAlt}
              onError={() => setImgError(true)}
              className="relative z-10 h-full w-auto select-none object-contain object-bottom grayscale contrast-110"
            />
          ) : (
            <div
              aria-label={personalData.profilePlaceholderHint}
              className="relative z-10 flex h-[280px] w-[230px] flex-col items-center justify-center rounded-t-[120px] border border-b-0 border-slate-300/80 bg-gradient-to-b from-slate-200/80 via-slate-100/50 to-transparent dark:border-white/15 dark:from-white/[0.07] dark:via-white/[0.03] sm:h-[350px] sm:w-[280px]"
            >
              <User
                className="h-24 w-24 text-slate-400 dark:text-white/25 sm:h-28 sm:w-28"
                strokeWidth={1.1}
              />
              <span className="mt-2 px-4 text-center text-[11px] text-slate-500 dark:text-white/40">
                {personalData.profilePlaceholderHint}
              </span>
            </div>
          )}

          {/* Smooth fade into section background at bottom of portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-40 w-screen -translate-x-1/2 bg-gradient-to-t from-[#f6f6fa] via-[#f6f6fa]/80 to-transparent dark:from-[#050507] dark:via-[#050507]/80"
          />
        </div>

        {/* Centered bold overlay text */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="relative z-30 -mt-32 text-center sm:-mt-36"
        >
          <motion.p
            variants={fadeUp}
            className="font-heading text-3xl font-semibold tracking-tight text-slate-950 drop-shadow-sm dark:text-white sm:text-5xl"
          >
            {personalData.greeting}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-1 font-heading text-3xl font-bold tracking-tight text-slate-950 drop-shadow-sm dark:text-white sm:text-5xl lg:text-6xl"
          >
            {personalData.introPrefix} {personalData.name}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-3 flex min-h-[2rem] items-center justify-center font-heading text-base font-medium text-slate-700 dark:text-slate-300 sm:text-xl"
          >
            <span className="text-gradient-cta font-semibold">{typedRole}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-orange-400 dark:bg-orange-300"
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm"
          >
            {personalData.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              variant="primary"
              size="md"
              href={personalData.heroActions.projects.href}
            >
              {personalData.heroActions.projects.label}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="md"
              href={personalData.heroActions.contact.href}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {personalData.heroActions.contact.label}
            </Button>
            <Button
              variant="secondary"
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
          </motion.div>
        </motion.div>

        {/* Minimalist scroll mouse pill matching hero reference */}
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="mt-8 inline-flex h-8 w-5 items-start justify-center rounded-full border border-slate-400 p-1 transition-colors hover:border-slate-900 dark:border-white/40 dark:hover:border-white"
        >
          <motion.span
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-slate-900 dark:bg-white"
          />
        </a>
      </div>

      {/* Bottom core-stack strip */}
      <div className="border-t border-slate-200/80 bg-white/75 py-4 backdrop-blur-sm dark:border-white/10 dark:bg-black/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 sm:justify-between sm:px-6 lg:px-8">
          {personalData.coreStackMarquee.map((tech) => (
            <span
              key={tech}
              className="font-heading text-xs font-medium tracking-wide text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white sm:text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
