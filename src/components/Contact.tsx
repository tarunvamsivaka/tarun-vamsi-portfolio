import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_INFO, NAV_SECTIONS, VERIFIED_PROFILES } from '../data/portfolio';
import { EDITORIAL_EASE, REVEAL_VIEWPORT, SPRING_SNAPPY } from '../lib/motion';
import { BlurReveal } from './BlurReveal';

interface ContactProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenCmd: () => void;
  onJump: (id: string) => void;
  onToast: (msg: string) => void;
}

export function Contact({
  onCopyEmail,
  emailCopied,
  onOpenCmd,
  onJump,
  onToast,
}: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const body = `Hi Tarun,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;
    onToast(`Opening email draft to ${CONTACT_INFO.email}`);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="bg-[#FAFAFA] text-[#111111] border-t border-neutral-200">
      {/* Main Contact Band — Dribbble 27497608 layout */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <BlurReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-neutral-200">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A7A7A] mb-3 flex items-center gap-1.5">
              <span className="text-vermilion text-xs" aria-hidden="true">
                ✦
              </span>
              05 / Ready to Start?
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[1] uppercase text-[#111111]">
              Get in <span className="text-[#8E8E93]">Touch.</span>
            </h2>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={onCopyEmail}
            className="inline-flex items-stretch rounded-[2px] overflow-hidden border border-[#111111] self-start sm:self-auto cursor-pointer group"
          >
            <span className="px-5 py-3 bg-[#111111] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center gap-2 group-hover:bg-vermilion transition-colors">
              {emailCopied ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{emailCopied ? 'Copied!' : 'Copy Email'}</span>
            </span>
            <span className="px-3.5 bg-vermilion text-white flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.button>
        </BlurReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12">
          {/* Left: 2x2 Info Tiles Grid matching Dribbble 27497608 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start"
          >
            <div className="p-6 rounded-sm bg-[#F5F5F5] border border-neutral-200 sm:col-span-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A7A7A]">
                Email
              </p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-[13px] sm:text-base font-bold text-[#111111] hover:text-vermilion transition-colors mt-2 block whitespace-nowrap"
              >
                {CONTACT_INFO.email}
              </a>
            </div>

            <div className="p-6 rounded-sm bg-[#F5F5F5] border border-neutral-200">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A7A7A]">
                Phone
              </p>
              <a
                href={CONTACT_INFO.phoneHref}
                className="text-sm sm:text-base font-bold text-[#111111] hover:text-vermilion transition-colors mt-2 block"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>

            <div className="p-6 rounded-sm bg-[#F5F5F5] border border-neutral-200">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A7A7A]">
                Location
              </p>
              <p className="text-sm sm:text-base font-bold text-[#111111] mt-2">
                {CONTACT_INFO.location}
              </p>
            </div>

            <div className="p-6 rounded-sm bg-[#0E0E0E] text-white border border-[#0E0E0E] sm:col-span-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-vermilion">
                ✦ Availability
              </p>
              <p className="text-sm sm:text-base font-bold text-white mt-2">
                SWE &amp; AI Internships
              </p>
              <p className="text-xs text-white/60 mt-1">
                Remote · Hybrid · On-site
              </p>
            </div>
          </motion.div>

          {/* Right: Elevated white Reach Out to Me form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-sm bg-white border border-neutral-200 shadow-lg shadow-black/[0.04] space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                  Reach Out to Me
                </h3>
                <span className="text-[11px] font-mono text-neutral-400">
                  Opens email client
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="senderName"
                    className="block text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 mb-1.5"
                  >
                    Full Name*
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-[2px] bg-[#FAFAFA] border border-neutral-200 text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-vermilion transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="senderEmail"
                    className="block text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 mb-1.5"
                  >
                    E-mail*
                  </label>
                  <input
                    id="senderEmail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-3 rounded-[2px] bg-[#FAFAFA] border border-neutral-200 text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-vermilion transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="senderSubject"
                  className="block text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 mb-1.5"
                >
                  Subject*
                </label>
                <input
                  id="senderSubject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="w-full px-4 py-3 rounded-[2px] bg-[#FAFAFA] border border-neutral-200 text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-vermilion transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="senderMessage"
                  className="block text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 mb-1.5"
                >
                  Message*
                </label>
                <textarea
                  id="senderMessage"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Tarun, I'd love to connect about..."
                  className="w-full px-4 py-3 rounded-[2px] bg-[#FAFAFA] border border-neutral-200 text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-vermilion transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600 font-medium" role="alert">
                  {error}
                </p>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_SNAPPY}
                className="w-full py-3.5 px-6 rounded-[2px] bg-[#111111] hover:bg-vermilion text-white font-bold text-xs uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Your Message</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Editorial Footer with Oversized Tarun® Wordmark (Dribbble 27497608 signature) */}
      <footer className="bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
            {/* Two vertical navigation columns */}
            <div className="md:col-span-5 grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400 mb-4">
                  Navigation
                </p>
                <ul className="space-y-2.5">
                  {NAV_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => onJump(sec.id)}
                        className="font-medium text-[#111111] hover:text-vermilion transition-colors cursor-pointer"
                      >
                        {sec.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400 mb-4">
                  Profiles
                </p>
                <ul className="space-y-2.5">
                  {VERIFIED_PROFILES.map((p) => (
                    <li key={p.name}>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#111111] hover:text-vermilion transition-colors inline-flex items-center gap-1"
                      >
                        <span>{p.name}</span>
                        <ArrowUpRight className="w-3 h-3 opacity-60" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Oversized Tarun® wordmark */}
            <div className="md:col-span-7 md:text-right">
              <p className="font-display font-bold tracking-[-0.05em] leading-[0.88] text-[18vw] md:text-[7.5rem] lg:text-[9rem] text-[#111111] select-none">
                Tarun
                <sup className="text-[0.28em] font-semibold align-super text-vermilion ml-0.5">
                  ®
                </sup>
              </p>
            </div>
          </div>
        </div>

        {/* Full-width Obsidian Copyright Strip */}
        <div className="bg-[#0E0E0E] text-white/60 text-xs">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>©2026 {CONTACT_INFO.name} · Powered by Framer Motion &amp; Lenis.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={onOpenCmd}
                className="text-white/75 hover:text-vermilion transition-colors font-mono cursor-pointer"
              >
                ⌘K Quick Jump
              </button>
              <button
                type="button"
                onClick={() => onJump('home')}
                className="text-white hover:text-vermilion transition-colors font-bold uppercase tracking-wider cursor-pointer"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
