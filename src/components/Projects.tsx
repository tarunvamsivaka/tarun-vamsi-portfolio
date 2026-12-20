import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { SPRING_SNAPPY, SPRING_SOFT } from '../lib/motion';
import { BlurReveal } from './BlurReveal';
import { SpotlightCard } from './SpotlightCard';

type ProjectFilter = 'all' | Project['category'];

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All (4)' },
  { id: 'on-device', label: 'On-Device AI (2)' },
  { id: 'web', label: 'Full-Stack & Web (2)' },
];

interface ProjectsProps {
  onOpenProject: (id: string) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#0E0E0E] text-white editorial-grid-dark border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <BlurReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55 mb-3 flex items-center gap-1.5">
              <span className="text-vermilion text-xs" aria-hidden="true">
                ✦
              </span>
              03 / Selected Shipped Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.03] uppercase text-white">
              Tarun®{' '}
              <span className="text-white/45">Featured Projects.</span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 p-1 bg-[#18181A] rounded-sm border border-white/10 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((f) => {
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(f.id)}
                  className={`relative px-4 py-2 rounded-[2px] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-[2px] bg-vermilion"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </BlurReveal>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -8 }}
                transition={SPRING_SOFT}
              >
                <SpotlightCard
                  spotlightColor="rgba(232, 83, 30, 0.22)"
                  className="h-full group bg-[#141414] rounded-sm border border-white/10 hover:border-vermilion/60 transition-colors"
                >
                  <div className="flex flex-col justify-between h-full">
                    <div className="p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <span className="text-xs font-mono font-bold text-vermilion flex items-center gap-1.5">
                          <span>✦</span>
                          <span>{p.num}</span>
                        </span>
                        <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm bg-white/[0.06] text-white/70 border border-white/10">
                          {p.categoryLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white group-hover:text-vermilion transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-sm font-medium text-white/60 mt-1">
                        {p.subtitle}
                      </p>
                      <p className="text-xs font-mono text-vermilion mt-2.5">
                        {p.tagline}
                      </p>
                      <p className="text-sm text-white/65 mt-4 leading-relaxed">
                        {p.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-6">
                        {p.stack.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-[11px] font-medium bg-white/[0.04] border border-white/10 text-white/80 rounded-[2px]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Dribbble 27497608 signature split CTA bar that floods burnt orange on hover */}
                    <div className="border-t border-white/10 flex items-stretch justify-between">
                      <button
                        type="button"
                        onClick={() => onOpenProject(p.id)}
                        className="flex-1 flex items-center justify-between px-6 sm:px-8 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white bg-[#1A1A1C] hover:bg-vermilion transition-colors duration-300 cursor-pointer group/cta"
                      >
                        <span>Architecture &amp; Details</span>
                        <span className="w-7 h-7 rounded-[2px] bg-vermilion group-hover/cta:bg-white text-white group-hover/cta:text-[#111111] flex items-center justify-center transition-colors duration-300">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </button>

                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-4 bg-[#141414] hover:bg-white hover:text-[#111111] border-l border-white/10 text-[11px] font-bold uppercase tracking-wider text-white/85 flex items-center gap-1 transition-colors"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-4 bg-[#141414] hover:bg-white hover:text-[#111111] border-l border-white/10 text-[11px] font-bold uppercase tracking-wider text-white/75 flex items-center gap-1 transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
