import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Asterisk, Zap } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CONNECTED_TOOLS,
  VERIFIED_PROFILES,
} from '../data/portfolio';
import { EDITORIAL_EASE, SPRING_SNAPPY } from '../lib/motion';
import { BlurReveal } from './BlurReveal';
import { CountUp } from './CountUp';
import { SpotlightCard } from './SpotlightCard';

type AboutTab = 'overview' | 'achievements' | 'profiles';

const TABS: { id: AboutTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'achievements', label: 'Achievements (7)' },
  { id: 'profiles', label: 'Profiles & Tools' },
];

export function About() {
  const [activeTab, setActiveTab] = useState<AboutTab>('overview');

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-white editorial-grid-light border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <BlurReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A7A7A] mb-3 flex items-center gap-1.5">
              <span className="text-vermilion text-xs" aria-hidden="true">
                ✦
              </span>
              01 / Better Engineering Systems
            </p>
            {/* Two-tone uppercase headline matching Dribbble 27497608 */}
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.03] uppercase text-[#111111]">
              Offline-First AI{' '}
              <span className="text-[#8E8E93]">&amp; Full-Stack</span>{' '}
              Engineering.
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <Asterisk
              className="hidden lg:block w-10 h-10 text-neutral-300"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            {/* Interactive About Tabs with layoutId glider */}
            <div
              className="inline-flex flex-wrap gap-1 p-1 bg-[#F5F5F5] rounded-sm border border-neutral-200"
              role="tablist"
              aria-label="About section tabs"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-2 text-[11px] uppercase tracking-wider font-bold rounded-[2px] transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-neutral-600 hover:text-[#111111]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aboutTabPill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-[2px] bg-[#111111]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </BlurReveal>

        {/* Dynamic About Panel */}
        <div className="pt-12 min-h-[340px]">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
              >
                <div className="lg:col-span-6 space-y-5 text-neutral-600 text-base sm:text-[17px] leading-relaxed">
                  <p className="text-xl sm:text-2xl font-medium text-[#111111] leading-snug">
                    I'm <strong className="font-bold">Tarun Vamsi Vaka</strong>, a
                    B.Tech Computer Science and Engineering student building
                    offline-first on-device AI systems and full-stack developer
                    tools.
                  </p>
                  <p>
                    While most AI wrappers rely on cloud APIs, I focus on
                    constrained environments, hybrid retrieval, and production
                    reliability—turning complex LLM architectures into fast,
                    zero-egress applications alongside scalable web platforms.
                  </p>
                  <p>
                    My shipped work includes native Android AI assistants in
                    Kotlin and Jetpack Compose, a bidirectional code-to-English
                    translation engine across 35+ languages powered by Next.js
                    16, FastAPI, AST parsing, and pgvector, and a live Netlify
                    academic hub for engineering students.
                  </p>
                  <div className="pt-3 flex flex-wrap gap-2">
                    {[
                      'Software Engineering',
                      'AI Applications',
                      'Web Technologies',
                      'Narsapur, India',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider bg-[#F5F5F5] text-[#111111] rounded-sm border border-neutral-200"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider bg-vermilion-soft text-vermilion rounded-sm border border-vermilion/25">
                      Open to Internships
                    </span>
                  </div>
                </div>

                {/* Bento Grid echoing Dribbble 27497608 */}
                <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                  <SpotlightCard className="p-6 bg-[#F5F5F5] border border-neutral-200 hover:border-vermilion/50 rounded-sm transition-colors">
                    <div className="flex flex-col justify-between h-full">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A7A7A] flex items-center gap-1">
                        <span className="text-vermilion">✦</span> Google Cloud
                      </span>
                      <div className="mt-6">
                        <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
                          <CountUp to={79} suffix="+" />
                        </p>
                        <p className="text-xs text-neutral-600 mt-1.5">
                          Skill Badges (Cloud Run, GKE, BigQuery, Vertex AI)
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>

                  <SpotlightCard className="p-6 bg-[#F5F5F5] border border-neutral-200 hover:border-vermilion/50 rounded-sm transition-colors">
                    <div className="flex flex-col justify-between h-full">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A7A7A]">
                        B.Tech CSE
                      </span>
                      <div className="mt-6">
                        <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-vermilion">
                          <CountUp to={8.04} decimals={2} />
                        </p>
                        <p className="text-xs text-neutral-600 mt-1.5">
                          CGPA out of 10.0 (2024 – 2028 Expected)
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>

                  <SpotlightCard
                    spotlightColor="rgba(232, 83, 30, 0.28)"
                    className="p-6 bg-[#0E0E0E] text-white border border-[#0E0E0E] rounded-sm"
                  >
                    <div className="flex flex-col justify-between h-full">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50">
                        IIT Madras
                      </span>
                      <div className="mt-6">
                        <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                          2× Elite
                        </p>
                        <p className="text-xs text-white/65 mt-1.5">
                          NPTEL Python (2025) &amp; Cyber Security (73%)
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>

                  <SpotlightCard className="p-6 bg-[#F5F5F5] border border-neutral-200 hover:border-vermilion/50 rounded-sm transition-colors">
                    <div className="flex flex-col justify-between h-full">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A7A7A] flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-vermilion" aria-hidden="true" />
                        Fast &amp; Reliable
                      </span>
                      <div className="mt-6">
                        <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
                          <CountUp to={50} suffix="-Day" />
                        </p>
                        <p className="text-xs text-neutral-600 mt-1.5">
                          LeetCode 2026 Streak &amp; Daily Coding Badge
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </motion.div>
            )}

            {activeTab === 'achievements' && (
              <motion.div
                key="achievements"
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {ACHIEVEMENTS.map((a, i) => (
                  <motion.div
                    key={a.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: i * 0.045,
                      duration: 0.4,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <SpotlightCard className="h-full p-6 rounded-sm bg-[#F5F5F5] border border-neutral-200 hover:border-vermilion/50 transition-colors">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-vermilion">
                          ✦ {a.tag}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                          {a.source}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#111111]">
                        {a.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                        {a.detail}
                      </p>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'profiles' && (
              <motion.div
                key="profiles"
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {VERIFIED_PROFILES.map((p, i) => (
                    <motion.a
                      key={p.name}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: i * 0.045,
                        duration: 0.4,
                        ease: EDITORIAL_EASE,
                      }}
                      whileHover={{ y: -4 }}
                      className="p-5 rounded-sm bg-[#F5F5F5] border border-neutral-200 hover:border-vermilion flex items-start justify-between gap-3 group transition-colors"
                    >
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#111111] group-hover:text-vermilion transition-colors">
                          {p.name}
                        </h3>
                        <p className="text-xs font-mono text-neutral-500 mt-0.5">
                          {p.handle}
                        </p>
                        <p className="text-xs text-neutral-600 mt-2">
                          {p.meta}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-vermilion group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </motion.a>
                  ))}
                </div>

                <div className="p-6 rounded-sm bg-[#0E0E0E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-vermilion">
                      ✦ Connected Apps on LinkedIn
                    </p>
                    <p className="text-xs text-white/65 mt-1">
                      Verified productivity and developer workflow tools
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CONNECTED_TOOLS.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-sm bg-white/10 border border-white/15 text-xs font-medium text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
