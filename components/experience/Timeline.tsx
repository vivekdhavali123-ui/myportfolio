'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { TimelineGlow } from '@/components/background/TimelineGlow';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { portfolioData } from '@/lib/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { netflix, rahul } from '@/lib/tokens';

/**
 * Experience Timeline:
 * - 2px vertical line (#E5E7EB) with scaleY driven by useScroll + useTransform
 * - Overlaid with #8C8C73 TimelineProgressGlow
 * - Netflix Sans typography, dates in text-xs (10px) #979494, company in weight 700
 */
export function Timeline() {
  const reduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.section
      id="timeline"
      aria-labelledby="timeline-heading"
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
              04 · Experience Timeline
            </motion.span>
            <motion.h2
              id="timeline-heading"
              variants={reduced ? undefined : fadeUp}
              custom={1}
              className="section-display-heading font-bold leading-[1.05] tracking-[-0.03em]"
              style={{
                fontFamily: rahul.fonts.display,
                color: rahul.text,
              }}
            >
              Experience.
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
            Six years shipping applied ML, sensor diagnostics, and generative AI pipelines.
          </motion.p>
        </div>

        <div
          ref={timelineRef}
          className="relative"
          style={{ paddingLeft: rahul.spacing.s32 }}
        >
          <TimelineGlow scaleY={scaleY} />

          <ol className="flex flex-col" style={{ gap: rahul.spacing.s28 }}>
            {portfolioData.experience.map((exp, idx) => (
              <motion.li
                key={exp.id}
                variants={reduced ? undefined : fadeUp}
                custom={idx}
                className="relative"
                style={{
                  border: `1px solid ${rahul.border}`,
                  borderRadius: rahul.radius.sm,
                  backgroundColor: rahul.bg,
                  padding: rahul.spacing.s24,
                  fontFamily: netflix.fonts.sans,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: `-${rahul.spacing.s32}`,
                    top: rahul.spacing.s28,
                    width: rahul.spacing.s12,
                    height: rahul.spacing.s12,
                    borderRadius: rahul.radius.full,
                    backgroundColor: rahul.bg,
                    border: `2px solid ${rahul.dark1}`,
                  }}
                />

                <div
                  className="flex flex-wrap items-center justify-between"
                  style={{ gap: rahul.spacing.s12, marginBottom: rahul.spacing.s12 }}
                >
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: netflix.fonts.sans,
                      fontWeight: netflix.weight.bold,
                      fontSize: netflix.type.lg,
                      color: rahul.text,
                    }}
                  >
                    {exp.company}
                  </span>

                  {/* Dates strictly text-xs (10px) #979494 on dark pill for WCAG AA */}
                  <span
                    className="font-bold"
                    style={{
                      backgroundColor: netflix.bg,
                      color: netflix.textSecondary,
                      fontFamily: netflix.fonts.sans,
                      fontSize: netflix.type.xs,
                      padding: `${rahul.spacing.s4} ${rahul.spacing.s12}`,
                      borderRadius: rahul.radius.full,
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <h3
                  className="font-bold"
                  style={{
                    fontFamily: rahul.fonts.display,
                    fontSize: rahul.type.lg,
                    color: rahul.text,
                    marginBottom: rahul.spacing.s12,
                  }}
                >
                  {exp.role}
                </h3>

                <ul
                  className="flex max-w-[72ch] flex-col"
                  style={{
                    gap: rahul.spacing.s8,
                    color: rahul.text2,
                    fontSize: netflix.type.base,
                  }}
                >
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      style={{
                        paddingLeft: rahul.spacing.s12,
                        borderLeft: `2px solid ${rahul.light2}`,
                      }}
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </motion.section>
  );
}
