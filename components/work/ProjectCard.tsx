'use client';

import { motion, type MotionValue } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ProjectItem } from '@/lib/data';
import { easeBase, netflix, rahul } from '@/lib/tokens';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  skewX: MotionValue<number>;
  onHoverStart: (el: HTMLElement) => void;
  onHoverEnd: () => void;
}

/**
 * Product-grade Project Card (Design System B):
 * radius 6px, border 1px #E5E7EB, bg white,
 * hover: scale(1.03) + y(-8px) over 0.3s easeBase.
 */
export function ProjectCard({
  project,
  skewX,
  onHoverStart,
  onHoverEnd,
}: ProjectCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.article
      style={{
        borderRadius: rahul.radius.sm,
        border: `1px solid ${rahul.border}`,
        backgroundColor: netflix.white,
        skewX: reduced ? 0 : skewX,
        willChange: 'transform',
      }}
      whileHover={reduced ? undefined : { scale: 1.03, y: -8 }}
      transition={{ duration: 0.3, ease: easeBase }}
      onMouseEnter={(e) => onHoverStart(e.currentTarget)}
      onMouseLeave={onHoverEnd}
      onFocus={(e) => onHoverStart(e.currentTarget)}
      onBlur={onHoverEnd}
      tabIndex={0}
      className="project-card-size relative z-10 flex snap-start flex-col justify-between overflow-hidden outline-none"
    >
      <div
        className="project-card-thumb relative overflow-hidden"
        style={{
          borderBottom: `1px solid ${rahul.border}`,
        }}
      >
        <ProjectVisual theme={project.visualTheme} />
        <span
          className="absolute font-bold"
          style={{
            top: rahul.spacing.s12,
            left: rahul.spacing.s12,
            backgroundColor: netflix.bg,
            color: netflix.textLight,
            fontFamily: netflix.fonts.sans,
            fontSize: netflix.type.xs,
            padding: `${rahul.spacing.s4} ${rahul.spacing.s12}`,
            borderRadius: rahul.radius.full,
          }}
        >
          {project.metric}
        </span>
      </div>

      <div
        className="flex flex-1 flex-col"
        style={{
          padding: rahul.spacing.s20,
          gap: rahul.spacing.s12,
        }}
      >
        <span
          className="font-bold"
          style={{
            fontFamily: netflix.fonts.sans,
            fontSize: netflix.type.sm,
            color: rahul.dark1,
          }}
        >
          {project.client}
        </span>

        <h3
          className="font-bold leading-[1.2]"
          style={{
            fontFamily: rahul.fonts.display,
            fontSize: rahul.type.lg,
            color: rahul.text,
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontFamily: rahul.fonts.body,
            fontSize: rahul.type.xs,
            color: rahul.text2,
            lineHeight: 1.5,
          }}
        >
          {project.description}
        </p>

        <ul
          className="mt-auto flex flex-wrap"
          style={{ gap: rahul.spacing.s8, paddingTop: rahul.spacing.s12 }}
          aria-label="Technologies used"
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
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
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
