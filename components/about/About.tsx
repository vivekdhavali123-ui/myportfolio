'use client';

import { motion } from 'motion/react';
import { AboutGradient } from '@/components/background/AboutGradient';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { portfolioData } from '@/lib/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { netflix, rahul } from '@/lib/tokens';

/**
 * About Section (Design System B + Slow Gradient Breathe background).
 */
export function About() {
  const reduced = useReducedMotion();
  const { about } = portfolioData;

  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      variants={reduced ? undefined : staggerContainer}
      initial={reduced ? undefined : 'hidden'}
      whileInView={reduced ? undefined : 'show'}
      viewport={viewportOnce}
      className="section-rhythm relative overflow-hidden"
      style={{
        borderTop: `1px solid ${rahul.border}`,
      }}
    >
      <AboutGradient />

      <div className="portfolio-container relative z-10">
        <div
          className="flex flex-col md:flex-row md:items-end md:justify-between"
          style={{ gap: rahul.spacing.s12, marginBottom: rahul.spacing.s64 }}
        >
          <div>
            <motion.span
              variants={reduced ? undefined : fadeUp}
              custom={0}
              className="block font-bold"
              style={{
                fontFamily: netflix.fonts.sans,
                fontSize: netflix.type.sm,
                color: rahul.dark1,
                marginBottom: rahul.spacing.s8,
              }}
            >
              {about.eyebrow}
            </motion.span>
            <motion.h2
              id="about-heading"
              variants={reduced ? undefined : fadeUp}
              custom={1}
              className="section-display-heading font-bold leading-[1.05] tracking-[-0.03em]"
              style={{
                fontFamily: rahul.fonts.display,
                color: rahul.text,
              }}
            >
              {about.title}
            </motion.h2>
          </div>

          <motion.p
            variants={reduced ? undefined : fadeUp}
            custom={2}
            style={{
              fontFamily: rahul.fonts.body,
              fontSize: rahul.type.sm,
              color: rahul.text2,
              maxWidth: '44ch',
            }}
          >
            {about.subtitle}
          </motion.p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12"
          style={{ gap: rahul.spacing.s40 }}
        >
          <div
            className="flex flex-col lg:col-span-7"
            style={{ gap: rahul.spacing.s20 }}
          >
            {about.paragraphs.map((text, idx) => (
              <motion.p
                key={idx}
                variants={reduced ? undefined : fadeUp}
                custom={idx + 2}
                style={{
                  fontFamily: rahul.fonts.body,
                  fontSize: rahul.type.base,
                  color: idx === 0 ? rahul.text : rahul.text2,
                  lineHeight: 1.6,
                }}
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              variants={reduced ? undefined : fadeUp}
              custom={4}
              style={{
                borderTop: `1px solid ${rahul.border}`,
                paddingTop: rahul.spacing.s20,
                marginTop: rahul.spacing.s8,
              }}
            >
              <span
                className="block font-bold"
                style={{
                  fontFamily: netflix.fonts.sans,
                  fontSize: netflix.type.sm,
                  color: rahul.dark1,
                  marginBottom: rahul.spacing.s4,
                }}
              >
                Education
              </span>
              <p
                className="font-bold"
                style={{
                  fontFamily: rahul.fonts.display,
                  fontSize: rahul.type.sm,
                  color: rahul.text,
                }}
              >
                {about.education.degree} — {about.education.institution} ({about.education.year})
              </p>
            </motion.div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-5"
            style={{ gap: rahul.spacing.s12 }}
            aria-label="Verified impact metrics"
          >
            {about.metrics.map((m, idx) => (
              <motion.div
                key={m.label}
                variants={reduced ? undefined : fadeUp}
                custom={idx + 3}
                className="flex flex-col justify-between"
                style={{
                  backgroundColor: rahul.light3,
                  border: `1px solid ${rahul.border}`,
                  borderRadius: rahul.radius.sm,
                  padding: rahul.spacing.s24,
                  gap: rahul.spacing.s12,
                }}
              >
                <span
                  className="font-bold leading-none"
                  style={{
                    fontFamily: rahul.fonts.display,
                    fontSize: netflix.type['2xl'],
                    color: rahul.text,
                  }}
                >
                  {m.value}
                </span>
                <span
                  style={{
                    fontFamily: rahul.fonts.body,
                    fontSize: rahul.type.xs,
                    color: rahul.text2,
                  }}
                >
                  {m.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
