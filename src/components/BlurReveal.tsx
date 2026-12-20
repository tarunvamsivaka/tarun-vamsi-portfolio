import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EDITORIAL_EASE, REVEAL_VIEWPORT } from '../lib/motion';

interface BlurRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function BlurReveal({
  children,
  className = '',
  delay = 0,
}: BlurRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(7px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
