import type { ReactNode } from 'react';
import AppProvider from '@/components/landing/AppProvider';
import ScrollReveal from '@/components/landing/ScrollReveal';
import Navbar from '@/components/landing/Navbar';
import '@/components/motion/motion.css';
import './landing.css';

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollReveal />
      <AppProvider />
      <Navbar />
      {children}
    </>
  );
}
