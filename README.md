# Vivek Dhavali — Dual-System Editorial Portfolio (Next.js 15 + Motion + Tailwind CSS)

Built with **Next.js 15 (App Router)**, **TypeScript (strict mode)**, **Motion (`motion/react`)**, and **Tailwind CSS**, strictly synthesizing **Design System A (Netflix Careers)** and **Design System B (Rahul A Dharwadkar)**.

---

## File Tree

```text
app/
  layout.tsx                          # Next/font + Fontshare fonts, SEO/OG metadata, skip link
  page.tsx                            # App Router entry page
  globals.css                         # CSS variables, token typography, GPU-safe keyframe backgrounds
components/
  PortfolioShell.tsx                  # Client MotionConfig & intro-to-hero handoff orchestrator
  background/
    GrainOverlay.tsx                  # Fixed film grain (B, 0.04 opacity steps(1))
    HeroGlow.tsx                      # Drifting radial glows (A, 12s / 18s mirror)
    AboutGradient.tsx                 # Breathing gradient (C, 15s #FAFAF9 <-> #E8E8E3)
    RowSpotlight.tsx                  # Hover-following glow (D)
    TimelineGlow.tsx                  # Progress glow line (E, scaleY + #8C8C73 blur)
    MarqueeBand.tsx                   # Faint pulsing band (F, 4s #E50914 0.02 <-> 0.05)
    EmberField.tsx                    # Drifting ember dots (G, 30 dust dots + glow)
  intro/
    IntroClientMount.tsx              # next/dynamic ssr: false client loader
    IntroSequence.tsx                 # 6-phase Netflix entry animation (runs on every page load)
    LogoPop.tsx                       # 93px->234px #E50914 weight-900 pop & settle
    StripesWipe.tsx                   # 5 staggered #F7F5F5 vertical light stripes
  nav/
    SiteNav.tsx                       # Minimal fixed top bar adapting over dark #contact
  hero/
    Hero.tsx                          # 93px->160px->243px per-letter stagger, single CTA pill
  about/
    About.tsx                         # Editorial story + 4 metric cards
  work/
    ProjectRows.tsx                   # Horizontal drag-scroll row + skewX velocity spring + fade masks
    ProjectCard.tsx                   # 6px radius product card (scale 1.03, y -8px hover)
    ProjectVisual.tsx                 # Palette-only SVG & CSS gradient technical visuals
  skills/
    SkillsMarquee.tsx                 # 20s infinite marquee (hover pause) + 6 skill group cards
  experience/
    Timeline.tsx                      # Scroll-drawn 2px timeline + 10px #979494 date pills
  testimonials/
    Testimonials.tsx                  # 3 structured placeholder testimonial cards
  contact/
    ContactDark.tsx                   # #201C1B dark bookend + #E50914 CTA + validation + spinner
lib/
  tokens.ts                           # Single source of truth for System A & System B tokens
  motion.ts                           # Shared Motion variants (fadeUp, staggerContainer, spin)
  data.ts                             # Typed, swappable portfolio content
hooks/
  useReducedMotion.ts                 # Motion reduced-motion hook wrapper
  useInView.ts                        # Intersection helper
```

---

## Definition of Done Checklist

- [x] **Zero hardcoded visual values**: All components import from `lib/tokens.ts` and CSS variables in `app/globals.css`.
- [x] **All interactive states defined**: Links (`default`, `hover` underline `scaleX 0->1`, `focus-visible` `2px #E50914` offset `2px`), Buttons (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading` with `1s linear infinite` spin).
- [x] **Reduced-motion compliance**: `useReducedMotion` + `@media (prefers-reduced-motion: reduce)` disable intro, marquee, grain steps, and parallax, rendering static end-states immediately.
- [x] **Keyboard navigation & WCAG 2.2 AA**: Skip-to-content link, semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `Escape` skips intro, keyboard-focusable horizontal row and cards, high-contrast text pairings (`#979494` dates on `#201C1B` pills).
- [x] **Client-only intro without hydration mismatch**: `IntroClientMount.tsx` wraps `IntroSequence.tsx` via `next/dynamic(..., { ssr: false })` and runs on every page load/refresh without `sessionStorage` persistence.
- [x] **Responsive breakpoints verified (`360px -> 1920px`)**: Intro logo scales `93px` mobile -> `234px` desktop; Hero display scales `93px` mobile -> `160px` -> `243px` desktop with zero horizontal overflow.
- [x] **Strict TypeScript & Production Build**: `npx tsc --noEmit` and `npm run build` (`next build`) verified clean.
