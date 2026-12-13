import type { ReactNode } from 'react';
import AppProvider from '@/components/landing/AppProvider';
import { MotionScript, Grain } from '@/components/motion';
import ScrollReveal from '@/components/landing/ScrollReveal';
import '@/components/motion/motion.css';

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <MotionScript />
      <ScrollReveal />
      <link rel="stylesheet" href="/style.css" />
      <AppProvider />
      {children}
      <Grain />
    </>
  );
}
