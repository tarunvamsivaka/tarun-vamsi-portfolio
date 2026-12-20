import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { CONTACT_INFO, NAV_SECTIONS, PROJECTS, type Project } from './data/portfolio';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedBar } from './components/TrustedBar';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { Toast } from './components/Toast';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [activeSection, setActiveSection] = useState<string>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  // Smooth inertia scrolling with Lenis
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock body scroll when overlay is open
  useEffect(() => {
    const isLocked = drawerOpen || cmdOpen || Boolean(modalProject);
    document.body.style.overflow = isLocked ? 'hidden' : '';
    if (isLocked) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [drawerOpen, cmdOpen, modalProject]);

  // Scroll-spy active section tracking
  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const onScroll = () => {
      const scrollPos = window.scrollY + 190;
      let current: string = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) current = id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard shortcuts (⌘K / Ctrl+K, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setModalProject(null);
        setCmdOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2800);
  }, []);

  const jumpToSection = useCallback((id: string) => {
    setCmdOpen(false);
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(el, { duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const openProjectById = useCallback((id: string) => {
    const found = PROJECTS.find((p) => p.id === id) ?? null;
    setModalProject(found);
  }, []);

  const copyEmail = useCallback(() => {
    const markCopied = () => {
      setEmailCopied(true);
      showToast(`Email copied: ${CONTACT_INFO.email}`);
      window.setTimeout(() => setEmailCopied(false), 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(CONTACT_INFO.email)
        .then(markCopied)
        .catch(() => showToast(`Email: ${CONTACT_INFO.email}`));
    } else {
      showToast(`Email: ${CONTACT_INFO.email}`);
    }
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-obsidian">
        <ScrollProgress />

        <Navbar
          activeSection={activeSection}
          onJump={jumpToSection}
          onOpenCmd={() => setCmdOpen(true)}
          isDrawerOpen={drawerOpen}
          onToggleDrawer={setDrawerOpen}
        />

        <main>
          <Hero onJump={jumpToSection} />
          <TrustedBar />
          <About />
          <Skills onOpenProject={openProjectById} />
          <Projects onOpenProject={openProjectById} />
          <Education />
          <Contact
            onCopyEmail={copyEmail}
            emailCopied={emailCopied}
            onOpenCmd={() => setCmdOpen(true)}
            onJump={jumpToSection}
            onToast={showToast}
          />
        </main>

        <ProjectModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onJump={jumpToSection}
          onOpenProject={openProjectById}
          onCopyEmail={copyEmail}
        />

        <Toast message={toastMsg} />
      </div>
    </MotionConfig>
  );
}
export default App;
