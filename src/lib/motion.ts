import type { Transition } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
};

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 'some',
} as const;
