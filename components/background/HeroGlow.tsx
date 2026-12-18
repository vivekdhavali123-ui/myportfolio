'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { rahul } from '@/lib/tokens';

/**
 * A) HERO — HeroGlow:
 * Subtle radial glow in #E8E8E3 slowly drifting diagonally (~12s easeInOut mirror),
 * paired with a secondary smaller glow in #D1D1C7 on an 18s parallax loop.
 */
export function HeroGlow() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          style={{
            backgroundColor: rahul.light3,
            opacity: 0.45,
            width: rahul.spacing.s279,
            height: rahul.spacing.s279,
            borderRadius: rahul.radius.full,
            filter: 'blur(80px)',
            transform: 'translate3d(20%, -10%, 0)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        initial={{ x: '-10%', y: '-15%' }}
        animate={{ x: '45%', y: '20%' }}
        transition={{
          duration: 12,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'mirror',
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: rahul.spacing.s279,
          height: rahul.spacing.s279,
          borderRadius: rahul.radius.full,
          backgroundColor: rahul.light3,
          opacity: 0.5,
          filter: 'blur(80px)',
          willChange: 'transform',
        }}
      />
      <motion.div
        initial={{ x: '70%', y: '35%' }}
        animate={{ x: '25%', y: '-5%' }}
        transition={{
          duration: 18,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'mirror',
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: rahul.spacing.s112,
          height: rahul.spacing.s112,
          borderRadius: rahul.radius.full,
          backgroundColor: rahul.light2,
          opacity: 0.35,
          filter: 'blur(64px)',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
