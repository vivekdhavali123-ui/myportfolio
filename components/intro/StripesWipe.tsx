'use client';

import { motion } from 'motion/react';
import { netflix } from '@/lib/tokens';

const STRIPE_CONFIGS = [
  { width: netflix.spacing.s2, blur: '0px', delay: 0 },
  { width: netflix.spacing.s1, blur: '1px', delay: 0.05 },
  { width: netflix.spacing.s2, blur: '2px', delay: 0.1 },
  { width: netflix.spacing.s1, blur: '4px', delay: 0.15 },
  { width: netflix.spacing.s2, blur: '6px', delay: 0.2 },
] as const;

interface StripesWipeProps {
  active: boolean;
}

/**
 * Phase 4 — STRIPE WIPE:
 * 5 vertical #F7F5F5 stripes (width 1px-2px), zooming toward viewer
 * with scaleY 0 -> 14, 0.05s staggered delays, and progressive blur.
 */
export function StripesWipe({ active }: StripesWipeProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
      style={{ gap: netflix.spacing.s24 }}
    >
      {STRIPE_CONFIGS.map((stripe, idx) => (
        <motion.span
          key={idx}
          initial={{ scaleY: 0, scaleX: 1, opacity: 0.95, filter: `blur(${stripe.blur})` }}
          animate={{ scaleY: 14, scaleX: 48, opacity: 0, filter: `blur(${stripe.blur})` }}
          transition={{
            duration: 0.5,
            delay: stripe.delay,
            ease: 'easeInOut',
          }}
          style={{
            display: 'block',
            width: stripe.width,
            height: netflix.spacing.s156,
            backgroundColor: netflix.textLight,
            borderRadius: netflix.radius.sm,
            transformOrigin: 'center',
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  );
}
