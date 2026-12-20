import { motion } from 'framer-motion';
import { EDITORIAL_EASE, REVEAL_VIEWPORT } from '../lib/motion';

const ECOSYSTEM_MARKS = [
  { name: 'Google Cloud', sub: '72 Credly Badges' },
  { name: 'IIT Madras', sub: '2× NPTEL Elite' },
  { name: 'MongoDB', sub: '7× Credly' },
  { name: 'Celonis', sub: '2× Credly' },
  { name: 'LeetCode', sub: '50-Day Streak' },
  { name: 'Netlify', sub: 'Live Deploy' },
];

export function TrustedBar() {
  return (
    <section
      aria-label="Verified platforms and ecosystems"
      className="bg-white border-b border-neutral-200 py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A7A7A] shrink-0">
          Verified On &amp; Built With
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center gap-x-8 gap-y-4">
          {ECOSYSTEM_MARKS.map((mark, i) => (
            <motion.div
              key={mark.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ delay: i * 0.04, duration: 0.45, ease: EDITORIAL_EASE }}
              className="group flex items-baseline gap-2 select-none"
            >
              <span className="font-display text-base sm:text-lg font-bold tracking-tight text-neutral-400 group-hover:text-[#111111] transition-colors">
                {mark.name}
              </span>
              <span className="text-[10px] font-mono text-neutral-400 group-hover:text-vermilion transition-colors">
                {mark.sub}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
