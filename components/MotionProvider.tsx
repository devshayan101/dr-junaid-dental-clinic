'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface MotionContextValue {
  isReduced: boolean;
  toggleReduced: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  isReduced: false,
  toggleReduced: () => {},
});

export function useMotionPreference() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const systemReduced = useReducedMotion();
  const [manualOverride, setManualOverride] = useState<boolean | null>(null);
  const isReduced = manualOverride ?? systemReduced;

  useEffect(() => {
    if (isReduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [isReduced]);

  const toggleReduced = () => {
    setManualOverride((prev) => !(prev ?? systemReduced));
  };

  return (
    <MotionContext.Provider value={{ isReduced, toggleReduced }}>
      <MotionConfig reducedMotion={isReduced ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}
