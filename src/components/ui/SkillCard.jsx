import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Webhook, Wrench } from 'lucide-react';
import {
  SiBootstrap,
  SiCss,
  SiDjango,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { fadeUp } from '@/animations/variants';
import { cn } from '@/utils/cn';

const CATEGORY_ICONS = {
  code: Code2,
  server: Server,
  layout: Layout,
  database: Database,
  wrench: Wrench,
};

const TECH_ICONS = {
  python: SiPython,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  django: SiDjango,
  drf: SiDjango,
  fastapi: SiFastapi,
  api: Webhook,
  react: SiReact,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  sqlite: SiSqlite,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  postman: SiPostman,
};

const CARD_SURFACES = [
  'bg-mesh-peach border-orange-200/70 text-slate-950',
  'bg-[#101016] border-white/10 text-white',
  'bg-mesh-sky border-sky-200/70 text-slate-950',
  'bg-mesh-lavender border-violet-200/70 text-slate-950',
  'bg-[#120e1b] border-violet-500/20 text-white',
];

export function SkillCard({ group, index = 0 }) {
  const CategoryIcon = CATEGORY_ICONS[group.iconKey] || Code2;
  const isDarkCard = index === 1 || index === 4;
  const surfaceClass = CARD_SURFACES[index % CARD_SURFACES.length];

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={cn(
        'flex flex-col justify-between rounded-3xl border p-6 shadow-glass transition-shadow duration-300',
        surfaceClass
      )}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="font-heading text-lg font-bold">{group.category}</h3>
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl',
            isDarkCard ? 'bg-cta-gradient text-white' : 'bg-slate-950 text-white'
          )}
        >
          <CategoryIcon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => {
          const TechIcon = TECH_ICONS[item.iconKey] || Code2;
          return (
            <li
              key={item.name}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-sm',
                isDarkCard
                  ? 'border-white/15 bg-white/10 text-slate-100'
                  : 'border-slate-300/70 bg-white/80 text-slate-800'
              )}
            >
              <TechIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.name}</span>
            </li>
          );
        })}
      </ul>
    </motion.article>
  );
}
