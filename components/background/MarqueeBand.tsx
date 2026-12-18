'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { netflix } from '@/lib/tokens';

/**
 * F) SKILLS MARQUEE — MarqueeBand:
 * Faint horizontal band in #E50914 at opacity 0.02 <-> 0.05 (4s easeInOut loop).
 */
export function MarqueeBand() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: netflix.accent,
          opacity: 0.03,
          pointerEvents: 'none',
        }}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0.02 }}
      animate={{ opacity: [0.02, 0.05, 0.02] }}
      transition={{
        duration: 4,
        ease: 'easeInOut',
        repeat: Infinity,
      }}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        backgroundColor: netflix.accent,
        pointerEvents: 'none',
      }}
    />
  );
}
