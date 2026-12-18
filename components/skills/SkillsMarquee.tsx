'use client';

import { motion } from 'motion/react';
import { MarqueeBand } from '@/components/background/MarqueeBand';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { portfolioData } from '@/lib/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { netflix, rahul } from '@/lib/tokens';

/**
 * Skills / Tools Section:
 * - Infinite horizontal marquee (x: ["0%", "-50%"], ~20s linear, pause on hover)
 * - 6px gap + 4px #E50914 dot separators
 * - Faint SkillsDotTrail backdrop
 * - 6 structured skill groups below
 */
export function SkillsMarquee() {
  const reduced = useReducedMotion();
  const { marqueeSkills, skillGroups } = portfolioData;

  return (
    <motion.section
      id="skills"
      aria-labelledby="skills-heading"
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
          style={{ gap: rahul.spacing.s12, marginBottom: rahul.spacing.s40 }}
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
              03 · Skills &amp; Tools
            </motion.span>
            <motion.h2
              id="skills-heading"
              variants={reduced ? undefined : fadeUp}
              custom={1}
              className="section-display-heading font-bold leading-[1.05] tracking-[-0.03em]"
              style={{
                fontFamily: rahul.fonts.display,
                color: rahul.text,
              }}
            >
              Core stack.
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
            Hover the marquee to pause. Structured across six engineering disciplines.
          </motion.p>
        </div>
      </div>

      {/* Infinite Marquee Band with SkillsDotTrail + CSS pause-on-hover */}
      <div
        className="marquee-hover-pause relative overflow-hidden"
        style={{
          borderTop: `1px solid ${rahul.border}`,
          borderBottom: `1px solid ${rahul.border}`,
          backgroundColor: rahul.light3,
          paddingTop: rahul.spacing.s24,
          paddingBottom: rahul.spacing.s24,
          marginBottom: rahul.spacing.s40,
        }}
        aria-label="Core technologies marquee"
      >
        <MarqueeBand />

        <div
          className={`relative z-10 flex w-max ${reduced ? '' : 'marquee-css-loop'}`}
        >
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center"
            >
              {marqueeSkills.map((item) => (
                <span
                  key={`${dupIdx}-${item}`}
                  className="inline-flex items-center whitespace-nowrap font-bold"
                  style={{
                    gap: rahul.spacing.s6,
                    paddingRight: rahul.spacing.s6,
                    fontFamily: rahul.fonts.display,
                    fontSize: rahul.type.lg,
                    color: rahul.text,
                  }}
                >
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    style={{
                      width: rahul.spacing.s4,
                      height: rahul.spacing.s4,
                      borderRadius: rahul.radius.full,
                      backgroundColor: netflix.accent,
                      marginLeft: rahul.spacing.s6,
                      marginRight: rahul.spacing.s6,
                      display: 'inline-block',
                    }}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 6 Structured Skill Groups */}
      <div className="portfolio-container">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ gap: rahul.spacing.s20 }}
        >
          {skillGroups.map((grp, idx) => (
            <motion.article
              key={grp.id}
              variants={reduced ? undefined : fadeUp}
              custom={idx}
              className="flex flex-col"
              style={{
                border: `1px solid ${rahul.border}`,
                borderRadius: rahul.radius.sm,
                backgroundColor: rahul.bg,
                padding: rahul.spacing.s24,
                gap: rahul.spacing.s12,
              }}
            >
              <h3
                className="font-bold"
                style={{
                  fontFamily: rahul.fonts.display,
                  fontSize: rahul.type.base,
                  color: rahul.text,
                }}
              >
                {grp.title}
              </h3>
              <ul
                className="flex flex-wrap"
                style={{ gap: rahul.spacing.s8 }}
              >
                {grp.items.map((skill) => (
                  <li
                    key={skill}
                    style={{
                      fontFamily: netflix.fonts.sans,
                      fontSize: netflix.type.sm,
                      padding: `${rahul.spacing.s4} ${rahul.spacing.s12}`,
                      borderRadius: rahul.radius.full,
                      backgroundColor: rahul.light3,
                      color: rahul.text,
                      border: `1px solid ${rahul.border}`,
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
