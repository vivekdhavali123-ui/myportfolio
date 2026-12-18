'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { RowSpotlight } from '@/components/background/RowSpotlight';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { portfolioData } from '@/lib/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { netflix, rahul } from '@/lib/tokens';
import { ProjectCard } from './ProjectCard';

/**
 * Selected Work — "Netflix rows meet product cards"
 * Horizontal scroll row on #FAFAF9 with edge fade masks, RowSpotlight tracking,
 * and pointer drag-to-scroll with spring skewX velocity physics (stiffness 300, damping 30).
 */
export function ProjectRows() {
  const reduced = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [spotlightX, setSpotlightX] = useState<number | null>(null);

  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartLeft = useRef(0);
  const lastClientX = useRef(0);

  const rawSkew = useMotionValue(0);
  const skewX = useSpring(rawSkew, { stiffness: 300, damping: 30 });

  const handleCardEnter = (el: HTMLElement) => {
    if (!wrapperRef.current) return;
    const wrapperRect = wrapperRef.current.getBoundingClientRect();
    const cardRect = el.getBoundingClientRect();
    setSpotlightX(cardRect.left - wrapperRect.left);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !rowRef.current) return;
    isDragging.current = true;
    dragStartX.current = e.clientX;
    lastClientX.current = e.clientX;
    scrollStartLeft.current = rowRef.current.scrollLeft;
    rowRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !rowRef.current) return;
    const dx = e.clientX - dragStartX.current;
    rowRef.current.scrollLeft = scrollStartLeft.current - dx;

    if (!reduced) {
      const velocity = e.clientX - lastClientX.current;
      const clampedSkew = Math.max(-4, Math.min(4, velocity * -0.18));
      rawSkew.set(clampedSkew);
    }
    lastClientX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !rowRef.current) return;
    isDragging.current = false;
    rawSkew.set(0);
    if (rowRef.current.hasPointerCapture(e.pointerId)) {
      rowRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const scrollByStep = (dir: -1 | 1) => {
    rowRef.current?.scrollBy({
      left: dir * 299,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <motion.section
      id="work"
      aria-labelledby="work-heading"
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
              02 · Selected Work
            </motion.span>
            <motion.h2
              id="work-heading"
              variants={reduced ? undefined : fadeUp}
              custom={1}
              className="section-display-heading font-bold leading-[1.05] tracking-[-0.03em]"
              style={{
                fontFamily: rahul.fonts.display,
                color: rahul.text,
              }}
            >
              Selected work.
            </motion.h2>
          </div>

          <motion.div
            variants={reduced ? undefined : fadeUp}
            custom={2}
            className="flex items-center"
            style={{ gap: rahul.spacing.s8 }}
          >
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              aria-label="Scroll projects left"
              className="inline-flex cursor-pointer items-center justify-center transition-colors duration-300 hover:opacity-80"
              style={{
                width: rahul.spacing.s40,
                height: rahul.spacing.s40,
                borderRadius: rahul.radius.full,
                border: `1px solid ${rahul.border}`,
                backgroundColor: rahul.bg,
                color: rahul.text,
              }}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              aria-label="Scroll projects right"
              className="inline-flex cursor-pointer items-center justify-center transition-colors duration-300 hover:opacity-80"
              style={{
                width: rahul.spacing.s40,
                height: rahul.spacing.s40,
                borderRadius: rahul.radius.full,
                border: `1px solid ${rahul.border}`,
                backgroundColor: rahul.bg,
                color: rahul.text,
              }}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Row + Edge Fade Masks + Hover Row Spotlight */}
      <div ref={wrapperRef} className="relative overflow-hidden">
        <RowSpotlight activeX={spotlightX} />

        {/* Left & Right #FAFAF9 fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20"
          style={{
            width: rahul.spacing.s40,
            background: `linear-gradient(90deg, ${rahul.bg} 0%, rgba(250, 250, 249, 0) 100%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20"
          style={{
            width: rahul.spacing.s40,
            background: `linear-gradient(270deg, ${rahul.bg} 0%, rgba(250, 250, 249, 0) 100%)`,
          }}
        />

        <div
          ref={rowRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          tabIndex={0}
          aria-label="Horizontal project cards row"
          className="no-scrollbar flex cursor-grab snap-x snap-mandatory overflow-x-auto active:cursor-grabbing"
          style={{
            gap: rahul.spacing.s20,
            paddingTop: rahul.spacing.s12,
            paddingBottom: rahul.spacing.s24,
            paddingLeft: rahul.spacing.s24,
            paddingRight: rahul.spacing.s24,
          }}
        >
          {portfolioData.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              skewX={skewX}
              onHoverStart={handleCardEnter}
              onHoverEnd={() => setSpotlightX(null)}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
