import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Search } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  type Certification,
} from '../data/portfolio';
import {
  EDITORIAL_EASE,
  REVEAL_VIEWPORT,
  SPRING_SNAPPY,
  SPRING_SOFT,
} from '../lib/motion';
import { BlurReveal } from './BlurReveal';
import { CredlyWallet } from './CredlyWallet';
import { SpotlightCard } from './SpotlightCard';

type CertFilter = 'all' | Certification['group'];

const CERT_FILTERS: { id: CertFilter; label: string }[] = [
  { id: 'all', label: 'All (18)' },
  { id: 'Google', label: 'Google (4)' },
  { id: 'MongoDB', label: 'MongoDB (7)' },
  { id: 'IIT Madras', label: 'IIT Madras (2)' },
  { id: 'Other', label: 'Other (5)' },
];

export function Education() {
  const [expandedIdx, setExpandedIdx] = useState<number>(0);
  const [certFilter, setCertFilter] = useState<CertFilter>('all');
  const [certSearch, setCertSearch] = useState('');

  const filteredCerts = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return CERTIFICATIONS.filter((c) => {
      const matchGroup = certFilter === 'all' || c.group === certFilter;
      const matchQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.detail.toLowerCase().includes(q);
      return matchGroup && matchQ;
    });
  }, [certFilter, certSearch]);

  return (
    <section
      id="education"
      className="py-20 sm:py-28 bg-white editorial-grid-light border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <BlurReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-neutral-200">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A7A7A] mb-3 flex items-center gap-1.5">
              <span className="text-vermilion text-xs" aria-hidden="true">
                ✦
              </span>
              04 / Honors &amp; Education
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.03] uppercase text-[#111111]">
              Academic Path{' '}
              <span className="text-[#8E8E93]">&amp; Credentials.</span>
            </h2>
          </div>
          <p className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            82 Credly Badges · 18 Featured Credentials
          </p>
        </BlurReveal>

        {/* Expandable Academic Timeline */}
        <div className="pt-12 space-y-4">
          {EDUCATION.map((edu, idx) => {
            const isOpen = expandedIdx === idx;
            return (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  delay: idx * 0.06,
                  duration: 0.5,
                  ease: EDITORIAL_EASE,
                }}
                className={`rounded-sm border transition-colors overflow-hidden bg-[#F5F5F5] ${
                  isOpen
                    ? 'border-vermilion/60'
                    : 'border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedIdx(isOpen ? -1 : idx)}
                  className="w-full text-left p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-[2px] ${
                          edu.active
                            ? 'bg-vermilion text-white'
                            : 'bg-neutral-200 text-[#111111]'
                        }`}
                      >
                        {edu.period}
                      </span>
                      <span className="text-xs font-medium text-neutral-500">
                        {edu.location}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                      {edu.institution}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-700 font-medium">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                    <div className="md:text-right">
                      <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">
                        {edu.metricLabel}
                      </p>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                        {edu.metricValue}{' '}
                        {edu.metricSuffix && (
                          <span className="text-base font-normal text-neutral-400">
                            {edu.metricSuffix}
                          </span>
                        )}
                      </p>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={SPRING_SNAPPY}
                      className="w-8 h-8 rounded-sm border border-neutral-300 bg-white flex items-center justify-center text-[#111111] shrink-0"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={SPRING_SOFT}
                      className="overflow-hidden"
                    >
                      <ul className="px-6 sm:px-8 pb-6 pt-3 border-t border-neutral-200 space-y-2 text-sm text-neutral-600">
                        {edu.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-vermilion mt-2 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications Vault */}
        <BlurReveal className="mt-16 pt-12 border-t border-neutral-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
                Licenses, Certifications{' '}
                <span className="text-[#8E8E93]">&amp; Badges</span>
              </h3>
              <p className="text-sm text-neutral-500 mt-1">
                18 verified credentials from Resume, LinkedIn &amp; Credly with
                direct verification links.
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
                  value={certSearch}
                  onChange={(e) => setCertSearch(e.target.value)}
                  placeholder="Search credentials..."
                  aria-label="Search certifications"
                  className="w-full sm:w-44 pl-8 pr-3 py-1.5 rounded-sm bg-[#F5F5F5] border border-neutral-200 text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-vermilion transition-colors"
                />
              </div>

              <div
                className="inline-flex flex-wrap gap-1 p-1 bg-[#F5F5F5] rounded-sm border border-neutral-200"
                role="tablist"
              >
                {CERT_FILTERS.map((f) => {
                  const isActive = certFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCertFilter(f.id)}
                      className={`relative px-3 py-1.5 rounded-[2px] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        isActive
                          ? 'text-white'
                          : 'text-neutral-600 hover:text-[#111111]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="certFilterPill"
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
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredCerts.map((cert) => (
                <motion.div
                  key={cert.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={SPRING_SOFT}
                >
                  <SpotlightCard className="h-full p-5 rounded-sm bg-[#F5F5F5] border border-neutral-200 hover:border-vermilion/45 transition-colors">
                    <div className="flex flex-col justify-between gap-3 h-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
                          <span className="text-vermilion">✦ {cert.issuer}</span>
                          <span>{cert.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-[#111111] leading-snug">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-1.5">
                          {cert.detail}
                        </p>
                      </div>
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-vermilion transition-colors pt-1"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-[11px] text-neutral-400 font-medium pt-1">
                          Listed on Resume &amp; LinkedIn
                        </span>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </BlurReveal>

        {/* Full Verified Credly Skill Wallet (82 Badges) */}
        <CredlyWallet />
      </div>
    </section>
  );
}
