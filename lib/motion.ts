import type { Variants, Transition } from 'motion/react';
import { easeBase, easeSlow } from './tokens';

export const transitionBase: Transition = {
  duration: 0.3,
  ease: easeBase,
};

export const transitionSlowOpacity: Transition = {
  duration: 0.5,
  ease: easeSlow,
};

export const transitionSlowTransform: Transition = {
  duration: 0.5,
  ease: 'easeInOut',
};

export const transitionSpin: Transition = {
  duration: 1,
  ease: 'linear',
  repeat: Infinity,
};

/**
 * Shared scroll-reveal variant across all sections.
 * Staggers children by 80ms increments.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeSlow,
      delay: i * 0.08,
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const viewportOnce = {
  once: true,
  margin: '-20% 0px',
} as const;
