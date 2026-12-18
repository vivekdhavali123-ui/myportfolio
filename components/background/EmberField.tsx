'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { netflix, rahul } from '@/lib/tokens';

interface EmberDot {
  id: number;
  leftPct: number;
  opacity: number;
  duration: number;
  delay: number;
}

// Deterministic pseudo-random scatter (~30 dots, 2px, #979494, opacity 0.2-0.6)
const EMBER_DOTS: EmberDot[] = Array.from({ length: 30 }, (_, i) => {
  const seed = (i * 37 + 13) % 97;
  const seed2 = (i * 53 + 7) % 89;
  return {
    id: i,
    leftPct: 3 + ((seed * 100) % 94),
    opacity: 0.2 + ((seed2 % 40) / 100),
    duration: 20 + (i % 5) * 5,
    delay: -(i * 1.4),
  };
});

/**
 * G) CONTACT — EmberField:
 * Deep-space slow rising ember/film-dust dots (2px, #979494) + bottom-center
 * breathing #E50914 ambient glow (0.04 <-> 0.08 over 6s).
 */
export function EmberField() {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {EMBER_DOTS.map((dot) =>
        reduced ? (
          <span
            key={dot.id}
            style={{
              position: 'absolute',
              left: `${dot.leftPct}%`,
              top: `${(dot.id * 29) % 90}%`,
              width: netflix.spacing.s2,
              height: netflix.spacing.s2,
              borderRadius: netflix.radius.circle,
              backgroundColor: netflix.textSecondary,
              opacity: dot.opacity,
            }}
          />
        ) : (
          <motion.span
            key={dot.id}
            initial={{ y: '105vh' }}
            animate={{ y: '-10vh' }}
            transition={{
              duration: dot.duration,
              delay: dot.delay,
              ease: 'linear',
              repeat: Infinity,
            }}
            style={{
              position: 'absolute',
              left: `${dot.leftPct}%`,
              top: 0,
              width: netflix.spacing.s2,
              height: netflix.spacing.s2,
              borderRadius: netflix.radius.circle,
              backgroundColor: netflix.textSecondary,
              opacity: dot.opacity,
              willChange: 'transform',
            }}
          />
        ),
      )}

      {reduced ? (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '-156px',
            transform: 'translateX(-50%)',
            width: `calc(${rahul.spacing.s279} * 2)`,
            height: `calc(${rahul.spacing.s279} * 2)`,
            borderRadius: netflix.radius.circle,
            backgroundColor: netflix.accent,
            opacity: 0.05,
            filter: 'blur(112px)',
          }}
        />
      ) : (
        <motion.div
          initial={{ opacity: 0.04 }}
          animate={{ opacity: [0.04, 0.08, 0.04] }}
          transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '-156px',
            transform: 'translateX(-50%)',
            width: `calc(${rahul.spacing.s279} * 2)`,
            height: `calc(${rahul.spacing.s279} * 2)`,
            borderRadius: netflix.radius.circle,
            backgroundColor: netflix.accent,
            filter: 'blur(112px)',
          }}
        />
      )}
    </div>
  );
}
