import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { CONTACT_INFO, NAV_SECTIONS, VERIFIED_PROFILES } from '../data/portfolio';
import { EDITORIAL_EASE, SPRING_SNAPPY, SPRING_SOFT } from '../lib/motion';

interface NavbarProps {
  activeSection: string;
  onJump: (id: string) => void;
  onOpenCmd: () => void;
  isDrawerOpen: boolean;
  onToggleDrawer: (open: boolean) => void;
}

export function Navbar({
  activeSection,
  onJump,
  onOpenCmd,
  isDrawerOpen,
  onToggleDrawer,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'nav-scrolled' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onJump('home')}
            className="text-white font-bold text-lg sm:text-xl tracking-tight flex items-center gap-0.5 hover:opacity-90 transition-opacity cursor-pointer"
          >
            TarunVamsi
            <sup className="text-[10px] font-semibold opacity-80">®</sup>
          </button>

          {/* Center Desktop Nav with gliding layoutId pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 text-[13px] font-medium tracking-wide text-white/85"
          >
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onJump(sec.id)}
                  className={`relative px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-white/16 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center">
                    {sec.label}
                    {'badge' in sec && sec.badge && (
                      <span className="text-[10px] opacity-65 ml-0.5 -mt-1.5">
                        {sec.badge}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenCmd}
              aria-label="Open quick command palette"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-black/20 hover:bg-black/35 border border-white/20 text-[11px] font-mono text-white/90 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>⌘K</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => onToggleDrawer(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 flex flex-col items-end justify-center gap-1.5 text-white hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span className="block w-6 h-[2px] bg-white rounded-full" />
              <span className="block w-6 h-[2px] bg-white rounded-full" />
              <span className="block w-4 h-[2px] bg-white rounded-full" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Slide-out Editorial Menu Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => onToggleDrawer(false)}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.aside
              key="drawer-panel"
              aria-label="Full navigation drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={SPRING_SOFT}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-obsidian text-white flex flex-col justify-between p-7 sm:p-9 border-l border-white/10 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="font-bold text-lg tracking-tight">
                    TarunVamsi
                    <sup className="text-[10px] opacity-70">®</sup>
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => onToggleDrawer(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-obsidian transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>

                <nav className="mt-8 flex flex-col gap-1.5">
                  {NAV_SECTIONS.map((sec, i) => (
                    <motion.button
                      key={sec.id}
                      type="button"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + i * 0.045,
                        duration: 0.4,
                        ease: EDITORIAL_EASE,
                      }}
                      onClick={() => {
                        onToggleDrawer(false);
                        onJump(sec.id);
                      }}
                      className="group w-full flex items-baseline justify-between py-2.5 border-b border-white/5 text-2xl font-bold tracking-tight hover:text-vermilion transition-colors text-left cursor-pointer"
                    >
                      <span className="group-hover:translate-x-1.5 transition-transform">
                        {sec.label}
                      </span>
                      <span className="text-xs font-mono text-white/40 group-hover:text-vermilion">
                        {sec.num}
                      </span>
                    </motion.button>
                  ))}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4, ease: EDITORIAL_EASE }}
                className="pt-6 border-t border-white/10 space-y-3 text-xs text-white/65"
              >
                <p className="uppercase tracking-widest text-white/40 font-semibold">
                  Direct Contact
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="block text-sm text-white hover:text-vermilion transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
                <p>
                  {CONTACT_INFO.phone} · {CONTACT_INFO.location}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {VERIFIED_PROFILES.slice(0, 4).map((p) => (
                    <a
                      key={p.name}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-vermilion underline underline-offset-4 transition-colors"
                    >
                      {p.name}
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
