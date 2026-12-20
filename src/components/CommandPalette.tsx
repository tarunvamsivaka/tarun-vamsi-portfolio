import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import {
  CONTACT_INFO,
  PROJECTS,
  VERIFIED_PROFILES,
} from '../data/portfolio';
import { SPRING_SNAPPY, SPRING_SOFT } from '../lib/motion';

interface CommandItem {
  id: string;
  label: string;
  sub: string;
  group: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onJump: (id: string) => void;
  onOpenProject: (id: string) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onJump,
  onOpenProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<CommandItem[]>(
    () => [
      { id: 'nav-home', label: '00 · Home', sub: 'Jump to Hero section', group: 'Navigate', run: () => onJump('home') },
      { id: 'nav-about', label: '01 · About', sub: 'Bio, metrics, achievements & profiles', group: 'Navigate', run: () => onJump('about') },
      { id: 'nav-skills', label: '02 · Skills', sub: 'Searchable technical stack & cross-references', group: 'Navigate', run: () => onJump('skills') },
      { id: 'nav-projects', label: '03 · Projects', sub: '4 shipped AI & web projects', group: 'Navigate', run: () => onJump('projects') },
      { id: 'nav-education', label: '04 · Education', sub: 'Academic timeline & 14 verified credentials', group: 'Navigate', run: () => onJump('education') },
      { id: 'nav-contact', label: '05 · Contact', sub: 'Direct email, phone & message composer', group: 'Navigate', run: () => onJump('contact') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: p.title,
        sub: p.subtitle,
        group: 'Projects',
        run: () => {
          onClose();
          onOpenProject(p.id);
        },
      })),
      {
        id: 'act-copy-email',
        label: 'Copy Email Address',
        sub: CONTACT_INFO.email,
        group: 'Action',
        run: () => {
          onClose();
          onCopyEmail();
        },
      },
      ...VERIFIED_PROFILES.map((pr) => ({
        id: `link-${pr.name}`,
        label: `Open ${pr.name}`,
        sub: pr.handle,
        group: 'Link',
        run: () => {
          onClose();
          window.open(pr.url, '_blank', 'noopener,noreferrer');
        },
      })),
    ],
    [onJump, onClose, onOpenProject, onCopyEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.sub.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[activeIdx]?.run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            key="cmd-dialog"
            initial={{ opacity: 0, scale: 0.95, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={SPRING_SOFT}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg rounded-xl bg-obsidian text-white border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-vermilion shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or verified link..."
                className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <p className="text-center py-8 text-xs text-white/45">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => item.run()}
                      className="relative w-full text-left px-3.5 py-2.5 rounded-lg flex items-center justify-between gap-3 cursor-pointer"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="cmdActiveRow"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-white/10"
                        />
                      )}
                      <div className="relative z-10 min-w-0">
                        <p
                          className={`text-sm font-semibold truncate transition-colors ${
                            isActive ? 'text-vermilion' : 'text-white'
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="text-xs text-white/45 truncate">
                          {item.sub}
                        </p>
                      </div>
                      <span className="relative z-10 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-white/50 shrink-0">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
