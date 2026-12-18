'use client';

import { motion, type MotionValue } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { rahul } from '@/lib/tokens';

interface TimelineGlowProps {
  scaleY: MotionValue<number>;
}

/**
 * E) EXPERIENCE TIMELINE — TimelineGlow:
 * 2px vertical line (#E5E7EB) scaled with scrollYProgress,
 * overlaid with a 2px blurred glow line in #8C8C73 tracking the same progress.
 */
export function TimelineGlow({ scaleY }: TimelineGlowProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: rahul.spacing.s6,
          top: rahul.spacing.s8,
          bottom: rahul.spacing.s8,
          width: '2px',
          backgroundColor: rahul.border,
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: rahul.spacing.s6,
          top: rahul.spacing.s8,
          bottom: rahul.spacing.s8,
          width: '2px',
          backgroundColor: rahul.dark2,
          filter: 'blur(4px)',
          transformOrigin: 'top',
          scaleY: reduced ? 1 : scaleY,
          willChange: 'transform',
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: rahul.spacing.s6,
          top: rahul.spacing.s8,
          bottom: rahul.spacing.s8,
          width: '2px',
          backgroundColor: rahul.dark1,
          transformOrigin: 'top',
          scaleY: reduced ? 1 : scaleY,
          willChange: 'transform',
        }}
      />
    </>
  );
}
