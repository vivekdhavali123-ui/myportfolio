'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { rahul } from '@/lib/tokens';

interface RowSpotlightProps {
  activeX: number | null;
}

/**
 * D) SELECTED WORK — "Row spotlight":
 * Soft radial highlight (#E8E8E3, opacity 0.6) tracking the hovered/focused project card.
 */
export function RowSpotlight({ activeX }: RowSpotlightProps) {
  const reduced = useReducedMotion();

  if (reduced || activeX === null) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      layout
      initial={{ opacity: 0 }}
      animate={{
        opacity: 0.6,
        x: activeX,
      }}
      exit={{ opacity: 0 }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 28,
      }}
      style={{
        position: 'absolute',
        top: rahul.spacing.s12,
        left: 0,
        width: rahul.spacing.s279,
        height: rahul.spacing.s279,
        borderRadius: rahul.radius.full,
        backgroundColor: rahul.light3,
        filter: 'blur(40px)',
        pointerEvents: 'none',
        zIndex: 0,
        willChange: 'transform, opacity',
      }}
    />
  );
}
