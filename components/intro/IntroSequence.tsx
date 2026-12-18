'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { easeSlow, netflix, rahul } from '@/lib/tokens';
import { LogoPop } from './LogoPop';
import { StripesWipe } from './StripesWipe';

export type IntroPhase = 'black' | 'pop' | 'settle' | 'bloom' | 'wipe' | 'handoff' | 'done';

interface IntroSequenceProps {
  onHandoff?: () => void;
  onDone?: () => void;
}

/**
 * Netflix-inspired entry animation state machine.
 * Runs strictly ONCE per page load/refresh (no sessionStorage/cookies, and
 * ref-stabilized callbacks so parent state updates never re-trigger the timeline).
 */
export default function IntroSequence({ onHandoff, onDone }: IntroSequenceProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>(() => (reduced ? 'done' : 'black'));
  const [showSkip, setShowSkip] = useState(false);

  const onHandoffRef = useRef(onHandoff);
  const onDoneRef = useRef(onDone);
  const hasTriggeredHandoffRef = useRef(false);
  const hasFinishedRef = useRef(false);

  useEffect(() => {
    onHandoffRef.current = onHandoff;
  }, [onHandoff]);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const finishIntro = useCallback(() => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    setPhase('done');
    document.body.style.overflow = '';
    if (!hasTriggeredHandoffRef.current) {
      hasTriggeredHandoffRef.current = true;
      onHandoffRef.current?.();
    }
    onDoneRef.current?.();
  }, []);

  useEffect(() => {
    if (reduced) {
      finishIntro();
      return;
    }

    if (hasFinishedRef.current) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Single deterministic timeline (~3.05s total) — never re-triggered by parent state
    const timers = [
      window.setTimeout(() => setPhase('pop'), 400),
      window.setTimeout(() => setPhase('settle'), 700),
      window.setTimeout(() => setPhase('bloom'), 900),
      window.setTimeout(() => setShowSkip(true), 1000),
      window.setTimeout(() => setPhase('wipe'), 1900),
      window.setTimeout(() => {
        setPhase('handoff');
        if (!hasTriggeredHandoffRef.current) {
          hasTriggeredHandoffRef.current = true;
          onHandoffRef.current?.();
        }
      }, 2500),
      window.setTimeout(() => {
        finishIntro();
      }, 3050),
    ];

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reduced, finishIntro]);

  if (reduced || phase === 'done') {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        key="intro-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio opening sequence"
        initial={{ backgroundColor: netflix.bg, opacity: 1 }}
        animate={{
          backgroundColor: phase === 'handoff' ? rahul.bg : netflix.bg,
          opacity: phase === 'handoff' ? 0 : 1,
        }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: easeSlow }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      >
        {/* Phase 3 — LIGHT BLOOM */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'bloom' ? 0.35 : 0 }}
          transition={{ duration: 0.5, ease: easeSlow, delay: 0.2 }}
          style={{
            position: 'absolute',
            width: rahul.spacing.s279,
            height: rahul.spacing.s279,
            borderRadius: netflix.radius.circle,
            background: `radial-gradient(circle, ${netflix.accent} 0%, rgba(32, 28, 27, 0) 70%)`,
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />

        {/* Phase 2 — LOGO POP */}
        {phase !== 'handoff' && <LogoPop phase={phase} />}

        {/* Phase 4 — STRIPE WIPE */}
        <StripesWipe active={phase === 'wipe'} />

        {/* Phase 6 — SKIP */}
        {showSkip && (
          <motion.button
            type="button"
            onClick={finishIntro}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: easeSlow }}
            className="cursor-pointer transition-colors duration-300"
            style={{
              position: 'absolute',
              right: netflix.spacing.s24,
              bottom: netflix.spacing.s24,
              zIndex: 30,
              fontFamily: netflix.fonts.sans,
              fontSize: netflix.type.xs,
              fontWeight: netflix.weight.bold,
              color: netflix.textSecondary,
              backgroundColor: 'transparent',
              border: `${netflix.spacing.s1} solid ${netflix.textSecondary}`,
              borderRadius: netflix.radius.pill,
              padding: `${netflix.spacing.s8} ${netflix.spacing.s20}`,
            }}
          >
            Skip
          </motion.button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
