import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { EDITORIAL_EASE, SPRING_SNAPPY, SPRING_SOFT } from '../lib/motion';

interface HeroProps {
  onJump: (id: string) => void;
}

export function Hero({ onJump }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [talkCardOpen, setTalkCardOpen] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const watermarkY = useTransform(smoothProgress, [0, 1], [0, -110]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, 68]);
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 1.05]);
  const featuredY = useTransform(smoothProgress, [0, 1], [0, -56]);
  const taglineY = useTransform(smoothProgress, [0, 1], [0, -28]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-canvas min-h-screen flex flex-col justify-between overflow-hidden pt-20"
    >
      {/* Architectural blueprint grid + crosshair junctions */}
      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-crosshairs" aria-hidden="true" />

      {/* Parallax Ghosted Background Watermark */}
      <motion.div
        style={{ y: watermarkY }}
        className="absolute inset-x-0 top-[13%] sm:top-[10%] flex justify-center overflow-hidden z-[2] pointer-events-none"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
          className="hero-watermark text-[24vw] sm:text-[21vw] lg:text-[18.5vw] uppercase"
        >
          TARUN
        </motion.span>
      </motion.div>

      {/* Parallax Studio-Edited Portrait */}
      <motion.div
        style={{ y: portraitY, scale: portraitScale }}
        className="absolute inset-x-0 bottom-0 top-auto md:top-16 h-[64%] sm:h-[70%] md:h-auto flex items-end justify-center pointer-events-none z-[3]"
      >
        <motion.img
          src="/images/portrait.jpg"
          alt="Tarun Vamsi Vaka portrait"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
          className="portrait-blend h-full md:h-[96%] max-h-[880px] w-auto object-cover object-top select-none"
        />
      </motion.div>

      {/* Foreground Editorial Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-between py-6 sm:py-10 min-h-[calc(100vh-5rem)]">
        {/* Middle Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:my-auto pt-4 sm:pt-8">
          <motion.div
            style={{ y: taglineY }}
            initial={{ opacity: 0, x: -28, filter: 'blur(6px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
            className="max-w-[280px] sm:max-w-[310px]"
          >
            <p className="text-white/95 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.11em] leading-relaxed drop-shadow-sm">
              I ENGINEER OFFLINE-FIRST ON-DEVICE AI SYSTEMS AND FULL-STACK
              DEVELOPER TOOLS—SIMPLE, SMART, AND ZERO-EGRESS.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6, ease: EDITORIAL_EASE }}
              className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-black/22 backdrop-blur-sm border border-white/25 text-[10px] uppercase tracking-[0.12em] font-semibold text-white"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
              Open to SWE &amp; AI Internships
            </motion.div>
          </motion.div>

          {/* Right Floating White Project Preview Card (Dribbble 27497608 signature) */}
          <motion.button
            type="button"
            onClick={() => onJump('projects')}
            style={{ y: featuredY }}
            initial={{ opacity: 0, x: 28, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ ...SPRING_SOFT, delay: 0.18 }}
            whileHover={{ y: -8, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            className="hidden md:block w-52 lg:w-56 bg-white rounded-sm p-2.5 shadow-2xl shadow-black/25 group text-left cursor-pointer border border-white/80"
          >
            <div className="aspect-square w-full overflow-hidden rounded-[2px] bg-[#F5F5F5]">
              <img
                src="/images/featured-work.jpg"
                alt="Featured engineering projects preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase px-0.5">
              <span className="flex items-center gap-1 text-[#111111]">
                <Sparkles className="w-3 h-3 text-vermilion" aria-hidden="true" />
                AGENTDESK
              </span>
              <span className="text-[#7A7A7A] group-hover:text-vermilion transition-colors">
                /On-Device AI
              </span>
            </div>
          </motion.button>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 sm:pb-4">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.82, delay: 0.08, ease: EDITORIAL_EASE }}
          >
            <p className="text-white/90 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] mb-2">
              ©2026 (Scroll to Explore) · B.TECH CSE ’28
            </p>
            <h1 className="hero-name-display text-white text-[13vw] sm:text-[9.5vw] lg:text-[7.2rem] uppercase drop-shadow-sm">
              TARUN VAMSI
            </h1>
          </motion.div>

          {/* Bottom-Right Floating Dark Quick-Contact Card */}
          <div className="self-end min-h-[76px] flex items-end justify-end">
            <AnimatePresence mode="wait">
              {talkCardOpen ? (
                <motion.div
                  key="talk-card"
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.92 }}
                  transition={SPRING_SOFT}
                  whileHover={{ y: -4 }}
                  className="w-full max-w-[300px] sm:w-[295px] bg-[#0E0E0E] text-white rounded-sm p-3 shadow-2xl shadow-black/40 border border-white/10 relative"
                >
                  <button
                    type="button"
                    onClick={() => setTalkCardOpen(false)}
                    aria-label="Hide quick contact card"
                    className="absolute top-2 right-2 text-white/40 hover:text-white transition-colors p-1 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <div className="flex items-center gap-3 pr-4">
                    <img
                      src="/images/avatar.jpg"
                      alt="Tarun Vamsi Vaka avatar"
                      className="w-14 h-14 rounded-[2px] object-cover shrink-0 border border-white/10"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-vermilion font-bold">
                        Let's Talk
                      </p>
                      <p className="text-sm font-bold text-white truncate mt-0.5">
                        Tarun Vamsi
                      </p>
                      <p className="text-[11px] text-white/60 truncate">
                        AI Systems &amp; Full-Stack
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => onJump('contact')}
                      aria-label="Go to Contact section"
                      className="w-9 h-9 rounded-[2px] bg-white text-[#0E0E0E] flex items-center justify-center shrink-0 hover:bg-vermilion hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.button
                  key="talk-restore"
                  type="button"
                  initial={{ opacity: 0, scale: 0.88, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => setTalkCardOpen(true)}
                  className="px-4 py-2 rounded-sm bg-[#0E0E0E] text-white text-xs font-semibold uppercase tracking-wider border border-white/15 hover:bg-vermilion hover:border-vermilion transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
