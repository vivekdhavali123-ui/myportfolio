'use client';

import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * B) GLOBAL — GrainOverlay:
 * Fixed, pointer-events-none film grain overlay across the whole page (opacity ~0.04).
 * Animated via CSS steps(1) transform translate on a 0.6s infinite loop;
 * static when prefers-reduced-motion is active.
 */
export function GrainOverlay() {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`film-grain-overlay ${reduced ? 'is-static' : ''}`}
    />
  );
}
