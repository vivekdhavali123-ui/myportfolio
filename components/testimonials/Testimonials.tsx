'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { portfolioData } from '@/lib/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { netflix, rahul } from '@/lib/tokens';

/**
 * Testimonials Section (Design System B).
 * Placeholder quotes structured in lib/data.ts for straightforward replacement.
 */
export function Testimonials() {
  const reduced = useReducedMotion();
  const { testimonials } = portfolioData;

  return (
    <motion.section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      variants={reduced ? undefined : staggerContainer}
      initial={reduced ? undefined : 'hidden'}
      whileInView={reduced ? undefined : 'show'}
      viewport={viewportOnce}
      className="section-rhythm"
      style={{
        backgroundColor: rahul.bg,
        borderTop: `1px solid ${rahul.border}`,
      }}
    >
      <div className="portfolio-container">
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
              05 · Testimonials
            </motion.span>
            <motion.h2
              id="testimonials-heading"
              variants={reduced ? undefined : fadeUp}
              custom={1}
              className="section-display-heading font-bold leading-[1.05] tracking-[-0.03em]"
              style={{
                fontFamily: rahul.fonts.display,
                color: rahul.text,
              }}
            >
              Testimonials.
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
            Placeholder endorsements structured for quick swap before deployment.
          </motion.p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: rahul.spacing.s20 }}
        >
          {testimonials.map((t, idx) => (
            <motion.article
              key={t.id}
              variants={reduced ? undefined : fadeUp}
              custom={idx + 2}
              className="flex flex-col justify-between"
              style={{
                backgroundColor: rahul.light3,
                border: `1px solid ${rahul.border}`,
                borderRadius: rahul.radius.sm,
                padding: rahul.spacing.s28,
                gap: rahul.spacing.s20,
              }}
            >
              <p
                style={{
                  fontFamily: rahul.fonts.body,
                  fontSize: rahul.type.sm,
                  color: rahul.text,
                  lineHeight: 1.55,
                }}
              >
                {t.quote}
              </p>
              <div>
                <p
                  className="font-bold"
                  style={{
                    fontFamily: rahul.fonts.body,
                    fontSize: rahul.type.xs,
                    color: rahul.text,
                  }}
                >
                  {t.author}
                </p>
                <p
                  style={{
                    fontFamily: netflix.fonts.sans,
                    fontSize: netflix.type.sm,
                    color: rahul.text2,
                  }}
                >
                  {t.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
