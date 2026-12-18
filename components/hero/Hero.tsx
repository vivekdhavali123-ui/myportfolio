'use client';

import { motion } from 'motion/react';
import { HeroGlow } from '@/components/background/HeroGlow';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { portfolioData } from '@/lib/data';
import { easeBase, easeSlow, netflix, rahul } from '@/lib/tokens';

interface HeroProps {
  ready?: boolean;
}

/**
 * Hero Section (Design System B):
 * - Cabinet Grotesk giant display name (93px mobile -> 160px -> 243px desktop)
 * - Per-letter stagger reveal (0.04s increments, 0.5s easeSlow)
 * - Maximum ONE accent word in #E50914
 * - 1px #E5E7EB divider growing scaleX 0 -> 1 over 0.5s easeInOut
 * - Single primary pill CTA (#0E0E0C -> #70705C hover)
 */
export function Hero({ ready = true }: HeroProps) {
  const reduced = useReducedMotion();
  const { profile } = portfolioData;

  const firstChars = profile.firstName.split('');
  const lastChars = profile.lastName.split('');

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="hero-rhythm relative overflow-hidden"
      style={{
        backgroundColor: rahul.bg,
      }}
    >
      <HeroGlow />

      <div className="portfolio-container relative z-10">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: easeSlow }}
          style={{
            fontFamily: netflix.fonts.sans,
            fontSize: netflix.type.sm,
            fontWeight: netflix.weight.bold,
            color: rahul.text2,
            marginBottom: rahul.spacing.s20,
          }}
        >
          {profile.role} · {profile.location}
        </motion.p>

        <h1
          id="hero-heading"
          className="hero-display-heading font-bold leading-[0.92] tracking-[-0.04em]"
          style={{
            fontFamily: rahul.fonts.display,
            fontWeight: rahul.weight.bold,
            color: rahul.text,
          }}
        >
          {/* Line 1 */}
          <span className="block" aria-label={profile.firstName}>
            {firstChars.map((ch, idx) => (
              <span
                key={`f-${idx}`}
                aria-hidden="true"
                className="inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  className="inline-block"
                  initial={reduced ? false : { y: '100%' }}
                  animate={ready ? { y: '0%' } : { y: '100%' }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.04,
                    ease: easeSlow,
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>

          {/* Line 2 — Single #E50914 accent word per Hero rule */}
          <span
            className="block"
            style={{ color: netflix.accent }}
            aria-label={profile.lastName}
          >
            {lastChars.map((ch, idx) => (
              <span
                key={`l-${idx}`}
                aria-hidden="true"
                className="inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  className="inline-block"
                  initial={reduced ? false : { y: '100%' }}
                  animate={ready ? { y: '0%' } : { y: '100%' }}
                  transition={{
                    duration: 0.5,
                    delay: (firstChars.length + idx) * 0.04,
                    ease: easeSlow,
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        {/* 1px #E5E7EB divider line growing scaleX 0 -> 1 */}
        <motion.div
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: 'easeInOut' }}
          style={{
            width: '100%',
            height: netflix.spacing.s1,
            backgroundColor: rahul.border,
            marginTop: rahul.spacing.s36,
            marginBottom: rahul.spacing.s36,
            transformOrigin: 'left',
          }}
        />

        <div
          className="grid grid-cols-1 items-end md:grid-cols-12"
          style={{ gap: rahul.spacing.s32 }}
        >
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.45, ease: easeSlow }}
            className="md:col-span-7"
            style={{
              fontFamily: rahul.fonts.body,
              fontSize: rahul.type.base,
              color: rahul.text2,
              lineHeight: 1.55,
              maxWidth: '58ch',
            }}
          >
            Data Scientist with 6+ years in analytics and applied machine learning (Python, R, SQL) — building production LSTM forecasting pipelines, 91%-precision predictive-maintenance models, and grounded Generative AI workflows on Azure and Databricks.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.55, ease: easeSlow }}
            className="flex flex-col items-start md:col-span-5 md:items-end"
            style={{ gap: rahul.spacing.s12 }}
          >
            {/* Single Primary CTA per viewport rule */}
            <motion.a
              href="#work"
              whileHover={reduced ? undefined : { backgroundColor: rahul.dark1 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.3, ease: easeBase }}
              className="inline-flex items-center justify-center font-medium no-underline"
              style={{
                borderRadius: rahul.radius.full,
                backgroundColor: rahul.text,
                color: rahul.bg,
                padding: `${rahul.spacing.s20} ${rahul.spacing.s40}`,
                fontFamily: rahul.fonts.body,
                fontSize: rahul.type.sm,
                fontWeight: rahul.weight.medium,
              }}
            >
              Explore selected work
            </motion.a>
            <span
              style={{
                fontFamily: rahul.fonts.body,
                fontSize: rahul.type.xs,
                color: rahul.text2,
              }}
            >
              {profile.availability}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
