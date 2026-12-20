import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { EDITORIAL_EASE, SPRING_SNAPPY, SPRING_SOFT } from '../lib/motion';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

type ModalTab = 'overview' | 'architecture';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [tab, setTab] = useState<ModalTab>('overview');

  useEffect(() => {
    if (project?.id) setTab('overview');
  }, [project?.id]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            key="project-modal-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={SPRING_SOFT}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-obsidian w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden border border-neutral-200 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 sm:p-7 bg-obsidian text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-vermilion mb-1">
                  {project.num} / {project.categoryLabel}
                </p>
                <h3
                  id="modalTitle"
                  className="font-display text-2xl sm:text-3xl font-bold"
                >
                  {project.title} — {project.subtitle}
                </h3>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={SPRING_SNAPPY}
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-obsidian transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Tabs with layoutId underline */}
            <div
              className="px-6 sm:px-7 pt-3 border-b border-neutral-200 flex gap-6 bg-[#FAFAFA]"
              role="tablist"
            >
              {(
                [
                  { id: 'overview', label: 'Overview & Highlights' },
                  { id: 'architecture', label: 'System Stack Flow' },
                ] as const
              ).map((t) => {
                const isActive = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setTab(t.id)}
                    className={`relative pb-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive
                        ? 'text-vermilion'
                        : 'text-neutral-500 hover:text-obsidian'
                    }`}
                  >
                    {t.label}
                    {isActive && (
                      <motion.span
                        layoutId="modalTabUnderline"
                        transition={SPRING_SNAPPY}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-vermilion"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7 overflow-y-auto">
              {tab === 'overview' ? (
                <motion.div
                  key={`${project.id}-overview`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="space-y-6"
                >
                    <p className="text-neutral-700 text-base leading-relaxed">
                      {project.summary}
                    </p>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
                        Key Highlights
                      </h4>
                      <ul className="space-y-2.5 text-sm text-neutral-700">
                        {project.bullets.map((b, i) => (
                          <motion.li
                            key={b}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: i * 0.04,
                              duration: 0.3,
                              ease: EDITORIAL_EASE,
                            }}
                            className="flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-vermilion mt-2 shrink-0" />
                            <span>{b}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((s) => (
                          <span
                            key={s}
                            className="px-3 py-1 text-xs font-semibold rounded-md bg-neutral-100 text-obsidian border border-neutral-200"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${project.id}-arch`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <p className="text-xs text-neutral-500">
                      Verified system layers powering{' '}
                      <strong className="text-obsidian">{project.title}</strong>:
                    </p>
                    <div className="space-y-2">
                      {project.architecture.map((node, i) => (
                        <div key={node.stage}>
                          <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: i * 0.09,
                              duration: 0.38,
                              ease: EDITORIAL_EASE,
                            }}
                            whileHover={{ x: 4 }}
                            className="p-4 rounded-lg bg-[#FAFAFA] border border-neutral-200 hover:border-vermilion/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors"
                          >
                            <div>
                              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-vermilion">
                                0{i + 1} · {node.stage}
                              </span>
                              <p className="text-sm font-bold text-obsidian mt-0.5">
                                {node.tech}
                              </p>
                            </div>
                            <p className="text-xs text-neutral-600 sm:text-right max-w-xs">
                              {node.note}
                            </p>
                          </motion.div>
                          {i < project.architecture.length - 1 && (
                            <motion.div
                              initial={{ opacity: 0, scaleY: 0 }}
                              animate={{ opacity: 1, scaleY: 1 }}
                              transition={{ delay: i * 0.09 + 0.05 }}
                              className="flex justify-center py-1 text-vermilion origin-top"
                            >
                              <ArrowDown className="w-4 h-4" />
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

              {/* Footer links */}
              <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-md bg-vermilion text-white text-xs font-semibold hover:bg-vermilion-deep transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Open Live Platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-md bg-obsidian text-white text-xs font-semibold hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
