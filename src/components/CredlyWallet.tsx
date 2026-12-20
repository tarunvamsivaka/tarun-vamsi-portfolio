import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, ChevronDown, Search } from 'lucide-react';
import {
  CREDLY_BADGES,
  CREDLY_PROFILE_URL,
  type CredlyIssuer,
} from '../data/credlyBadges';
import { SPRING_SNAPPY, SPRING_SOFT } from '../lib/motion';
import { BlurReveal } from './BlurReveal';
import { SpotlightCard } from './SpotlightCard';

type IssuerFilter = 'all' | CredlyIssuer;

const INITIAL_VISIBLE = 12;

export function CredlyWallet() {
  const [issuer, setIssuer] = useState<IssuerFilter>('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(() => {
    const map: Record<IssuerFilter, number> = {
      all: CREDLY_BADGES.length,
      'Google Cloud': 0,
      MongoDB: 0,
      Celonis: 0,
      Cisco: 0,
    };
    for (const b of CREDLY_BADGES) map[b.issuer] += 1;
    return map;
  }, []);

  const filters: { id: IssuerFilter; label: string }[] = [
    { id: 'all', label: `All (${counts.all})` },
    { id: 'Google Cloud', label: `Google Cloud (${counts['Google Cloud']})` },
    { id: 'MongoDB', label: `MongoDB (${counts.MongoDB})` },
    { id: 'Celonis', label: `Celonis (${counts.Celonis})` },
    { id: 'Cisco', label: `Cisco (${counts.Cisco})` },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREDLY_BADGES.filter((b) => {
      const matchIssuer = issuer === 'all' || b.issuer === issuer;
      const matchQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.issuer.toLowerCase().includes(q) ||
        b.date.toLowerCase().includes(q);
      return matchIssuer && matchQ;
    });
  }, [issuer, query]);

  const visible =
    showAll || query.trim() !== '' || issuer !== 'all'
      ? filtered
      : filtered.slice(0, INITIAL_VISIBLE);

  const hasMore =
    !showAll &&
    query.trim() === '' &&
    issuer === 'all' &&
    filtered.length > INITIAL_VISIBLE;

  return (
    <BlurReveal className="mt-16 pt-12 border-t border-neutral-200">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A7A7A] mb-2 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-vermilion" aria-hidden="true" />
            Verified Credly Skill Wallet
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            {CREDLY_BADGES.length} Verified{' '}
            <span className="text-[#8E8E93]">Credly Badges.</span>
          </h3>
          <p className="text-sm text-neutral-500 mt-1">
            72 Google Cloud · 7 MongoDB · 2 Celonis · 1 Cisco — verified directly
            from Credly.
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 82 badges..."
              aria-label="Search Credly badges"
              className="w-full sm:w-44 pl-8 pr-3 py-2 rounded-sm bg-[#F5F5F5] border border-neutral-200 text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-vermilion transition-colors"
            />
          </div>

          <a
            href={CREDLY_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-[#0E0E0E] hover:bg-vermilion text-white text-[11px] font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            <span>Open Credly Wallet</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Issuer Filter Tabs */}
      <div
        className="inline-flex flex-wrap gap-1 p-1 bg-[#F5F5F5] rounded-sm border border-neutral-200 mb-6"
        role="tablist"
        aria-label="Filter Credly badges by issuer"
      >
        {filters.map((f) => {
          const isActive = issuer === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setIssuer(f.id)}
              className={`relative px-3 py-1.5 rounded-[2px] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                isActive
                  ? 'text-white'
                  : 'text-neutral-600 hover:text-[#111111]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="credlyIssuerPill"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-[2px] bg-[#111111]"
                />
              )}
              <span className="relative z-10">{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Badge Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5"
      >
        <AnimatePresence mode="popLayout">
          {visible.length === 0 ? (
            <motion.p
              key="empty-credly"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="sm:col-span-2 lg:col-span-3 xl:col-span-4 text-center py-10 text-sm text-neutral-500"
            >
              No badges match "{query}".
            </motion.p>
          ) : (
            visible.map((badge) => (
              <motion.a
                key={badge.url}
                layout
                href={badge.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={SPRING_SOFT}
                className="group block h-full"
              >
                <SpotlightCard className="h-full p-4 rounded-sm bg-[#F5F5F5] border border-neutral-200 hover:border-vermilion/60 transition-colors">
                  <div className="flex flex-col justify-between gap-3 h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                        <span className="text-vermilion">✦ {badge.issuer}</span>
                        <span className="text-neutral-400 font-mono">
                          {badge.date}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-[13px] font-bold text-[#111111] group-hover:text-vermilion transition-colors leading-snug">
                        {badge.title}
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-500 group-hover:text-[#111111] transition-colors">
                      <span>Verify on Credly</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </SpotlightCard>
              </motion.a>
            ))
          )}
        </AnimatePresence>
      </motion.div>

      {/* Expand / Collapse toggle */}
      {(hasMore || showAll) && query.trim() === '' && issuer === 'all' && (
        <div className="mt-8 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#111111] hover:bg-vermilion text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            <span>
              {showAll
                ? 'Show Fewer Badges'
                : `Show All ${CREDLY_BADGES.length} Credly Badges`}
            </span>
            <motion.span
              animate={{ rotate: showAll ? 180 : 0 }}
              transition={SPRING_SNAPPY}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </motion.button>
        </div>
      )}
    </BlurReveal>
  );
}
