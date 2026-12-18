'use client';

import { useRef } from 'react';
import { useInView as useMotionInView } from 'motion/react';

export function useInView(once = true) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useMotionInView(ref, { once, margin: '-20% 0px' });
  return { ref, isInView };
}
