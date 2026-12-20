import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import {
  PROJECTS,
  SKILL_GROUPS,
  type SkillGroup,
  type SkillItem,
} from '../data/portfolio';
import { SPRING_SNAPPY, SPRING_SOFT } from '../lib/motion';
import { BlurReveal } from './BlurReveal';

type SkillFilter = 'all' | SkillGroup['id'];

const FILTERS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Systems' },
  { id: 'languages', label: 'Languages' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'tools', label: 'Tools' },
];

interface SkillsProps {
  onOpenProject: (projectId: string) => void;
}

export function Skills({ onOpenProject }: SkillsProps) {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const [search, setSearch] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SKILL_GROUPS.filter((g) => filter === 'all' || g.id === filter)
      .map((g) => ({
        ...g,
        items: q
          ? g.items.filter((i) => i.name.toLowerCase().includes(q))
          : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [filter, search]);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#FAFAFA] editorial-grid-light border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <BlurReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A7A7A] mb-3 flex items-center gap-1.5">
              <span className="text-vermilion text-xs" aria-hidden="true">
                ✦
              </span>
              02 / Capabilities &amp; Stack
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.03] uppercase text-[#111111]">
              Technical Stack{' '}
              <span className="text-[#8E8E93]">&amp; Core Craft.</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2.5">
              Click any skill marked with an orange dot to cross-reference the
              shipped project(s) powered by it.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter skills..."
                aria-label="Filter skills by keyword"
                className="w-full sm:w-44 pl-8 pr-3 py-2 rounded-sm bg-white border border-neutral-200 text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-vermilion transition-colors"
              />
            </div>

            <div
              className="inline-flex flex-wrap gap-1 p-1 bg-white rounded-sm border border-neutral-200"
              role="tablist"
              aria-label="Filter skills by category"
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
                    className={`relative px-3 py-1.5 rounded-[2px] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-neutral-600 hover:text-[#111111]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skillFilterPill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-[2px] bg-[#111111]"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </BlurReveal>

        {/* Cross-reference banner */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              key="skill-ref-banner"
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={SPRING_SOFT}
              className="overflow-hidden"
            >
              <div className="mt-6 p-4 sm:p-5 rounded-sm bg-[#0E0E0E] text-white border border-vermilion/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-vermilion">
                    ✦ Skill Cross-Reference
                  </p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {selectedSkill.name} —{' '}
                    {selectedSkill.projects.length > 0
                      ? `used in ${selectedSkill.projects.length} verified project${
                          selectedSkill.projects.length > 1 ? 's' : ''
                        }`
                      : 'verified on Resume & LinkedIn'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedSkill.projects.map((pid) => {
                    const proj = PROJECTS.find((p) => p.id === pid);
                    if (!proj) return null;
                    return (
                      <motion.button
                        key={pid}
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onOpenProject(pid)}
                        className="px-3.5 py-2 rounded-[2px] bg-vermilion hover:bg-vermilion-bright text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Inspect {proj.title} ↗
                      </motion.button>
                    );
                  })}
                  <button
                    type="button"
                    aria-label="Close skill reference"
                    onClick={() => setSelectedSkill(null)}
                    className="p-1.5 text-white/50 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dribbble 27497608 Numbered 3-Column Services-Style List */}
        <motion.div layout className="divide-y divide-neutral-200 pt-2">
          <AnimatePresence mode="popLayout">
            {filteredGroups.length === 0 ? (
              <motion.div
                key="empty-skills"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 text-sm text-neutral-500"
              >
                No skills match "{search}".{' '}
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setFilter('all');
                  }}
                  className="text-vermilion underline underline-offset-4 cursor-pointer"
                >
                  Reset filters
                </button>
              </motion.div>
            ) : (
              filteredGroups.map((group) => (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={SPRING_SOFT}
                  className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start group"
                >
                  {/* Left: Orange Starburst + 3-digit index */}
                  <div className="lg:col-span-2 flex items-center gap-2 font-mono text-xs font-bold text-[#111111]">
                    <span className="text-vermilion text-sm" aria-hidden="true">
                      ✦
                    </span>
                    <span>0{group.index}</span>
                  </div>

                  {/* Center: Uppercase burnt-orange heading + desc + skill pills */}
                  <div className="lg:col-span-7 space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-vermilion">
                      {group.title}
                    </h3>
                    <p className="text-sm text-neutral-600 max-w-xl leading-relaxed">
                      {group.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {group.items.map((skill) => {
                        const isSelected = selectedSkill?.name === skill.name;
                        const hasProjects = skill.projects.length > 0;
                        return (
                          <motion.button
                            key={skill.name}
                            type="button"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.95 }}
                            transition={SPRING_SNAPPY}
                            onClick={() =>
                              setSelectedSkill(isSelected ? null : skill)
                            }
                            className={`px-3 py-1.5 text-xs font-medium rounded-sm border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-vermilion text-white border-vermilion'
                                : 'bg-white text-[#111111] border-neutral-200 hover:border-vermilion'
                            }`}
                          >
                            {hasProjects && (
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isSelected ? 'bg-white' : 'bg-vermilion'
                                }`}
                              />
                            )}
                            <span>{skill.name}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Minimal metric badge matching template visual rhythm */}
                  <div className="lg:col-span-3 lg:text-right flex lg:flex-col items-center lg:items-end justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-white border border-neutral-200 text-[11px] font-mono font-bold text-[#111111]">
                      <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />
                      {group.items.length} Skills
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400">
                      {group.items.filter((i) => i.projects.length > 0).length}{' '}
                      linked to projects
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
