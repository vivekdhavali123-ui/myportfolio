'use client';

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from '@/components/about/About';
import { GrainOverlay } from '@/components/background/GrainOverlay';
import { ContactDark } from '@/components/contact/ContactDark';
import { Timeline } from '@/components/experience/Timeline';
import { Hero } from '@/components/hero/Hero';
import { IntroClientMount } from '@/components/intro/IntroClientMount';
import { SiteNav } from '@/components/nav/SiteNav';
import { SkillsMarquee } from '@/components/skills/SkillsMarquee';
import { Testimonials } from '@/components/testimonials/Testimonials';
import { ProjectRows } from '@/components/work/ProjectRows';

export function PortfolioShell() {
  const [heroReady, setHeroReady] = useState(false);
  const [introMounted, setIntroMounted] = useState(true);

  const handleHandoff = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleDone = useCallback(() => {
    setIntroMounted(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GrainOverlay />
      {introMounted && (
        <IntroClientMount onHandoff={handleHandoff} onDone={handleDone} />
      )}
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <Hero ready={heroReady} />
        <About />
        <ProjectRows />
        <SkillsMarquee />
        <Timeline />
        <Testimonials />
      </main>
      <ContactDark />
    </MotionConfig>
  );
}
