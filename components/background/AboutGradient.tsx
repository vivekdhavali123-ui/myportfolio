'use client';

import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * C) ABOUT — AboutGradient:
 * Wide linear gradient (#FAFAF9 -> #E8E8E3 -> #FAFAF9), background-size 200%,
 * animated via pure CSS keyframes (15s easeInOut infinite mirror),
 * static under prefers-reduced-motion.
 */
export function AboutGradient() {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`about-gradient-breathe ${reduced ? 'is-static' : ''}`}
    />
  );
}
