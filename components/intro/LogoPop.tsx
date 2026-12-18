'use client';

import { motion } from 'motion/react';
import { portfolioData } from '@/lib/data';
import { easeBase, netflix } from '@/lib/tokens';

interface LogoPopProps {
  phase: 'black' | 'pop' | 'settle' | 'bloom' | 'wipe' | 'handoff';
}

/**
 * Phase 2 — LOGO POP:
 * Snap-in from scale(1.4) + blur(8px) over 0.3s easeBase,
 * followed by subtle settle scale(1 -> 0.98 -> 1) over 0.5s easeInOut.
 */
export function LogoPop({ phase }: LogoPopProps) {
  const isSettling = phase === 'settle' || phase === 'bloom';
  const isExiting = phase === 'wipe' || phase === 'handoff';

  return (
    <motion.div
      initial={{ scale: 1.4, opacity: 0, filter: 'blur(8px)' }}
      animate={
        isExiting
          ? { scale: 1.15, opacity: 0, filter: 'blur(4px)' }
          : isSettling
            ? { scale: [1, 0.98, 1], opacity: 1, filter: 'blur(0px)' }
            : phase === 'pop'
              ? { scale: 1, opacity: 1, filter: 'blur(0px)' }
              : { scale: 1.4, opacity: 0, filter: 'blur(8px)' }
      }
      transition={
        isExiting
          ? { duration: 0.3, ease: easeBase }
          : isSettling
            ? { duration: 0.5, ease: 'easeInOut' }
            : { duration: 0.3, ease: easeBase }
      }
      className="relative z-10 select-none text-center font-black leading-[0.9] tracking-[-0.03em]"
      style={{
        fontFamily: netflix.fonts.condensed,
        color: netflix.accent,
        fontWeight: netflix.weight.black,
        fontSize: `clamp(${netflix.type['3xl']}, 15vw, ${netflix.type['4xl']})`,
        willChange: 'transform, opacity, filter',
      }}
    >
      {portfolioData.profile.shortName}
    </motion.div>
  );
}
