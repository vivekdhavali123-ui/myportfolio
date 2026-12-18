'use client';

import dynamic from 'next/dynamic';

const IntroSequence = dynamic(() => import('./IntroSequence'), {
  ssr: false,
});

interface IntroClientMountProps {
  onHandoff?: () => void;
  onDone?: () => void;
}

export function IntroClientMount({ onHandoff, onDone }: IntroClientMountProps) {
  return <IntroSequence onHandoff={onHandoff} onDone={onDone} />;
}
