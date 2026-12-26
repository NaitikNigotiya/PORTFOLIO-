'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ScrollTelemetry {
  scrollProgressRef: MutableRefObject<number>;
  scrollVelocityRef: MutableRefObject<number>;
  pauseScroll: () => void;
  resumeScroll: () => void;
}

const ScrollTelemetryContext = createContext<ScrollTelemetry | null>(null);

export function useScrollTelemetry(): ScrollTelemetry {
  const ctx = useContext(ScrollTelemetryContext);
  if (!ctx) {
    throw new Error('useScrollTelemetry must be used within SmoothScrollProvider');
  }
  return ctx;
}

export function useOptionalScrollControl() {
  const ctx = useContext(ScrollTelemetryContext);
  return {
    pauseScroll: ctx?.pauseScroll ?? (() => {}),
    resumeScroll: ctx?.resumeScroll ?? (() => {}),
  };
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const pauseScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  useEffect(() => {
    const updateNativeScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    if (reducedMotion) {
      updateNativeScroll();
      window.addEventListener('scroll', updateNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', updateNativeScroll);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      anchors: true,
      allowNestedScroll: true,
    });
    lenisRef.current = lenis;

    const onLenisScroll = ({ progress, velocity }: { progress: number; velocity: number }) => {
      scrollProgressRef.current = progress;
      scrollVelocityRef.current = velocity;
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshTimeout);
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  return (
    <ScrollTelemetryContext.Provider
      value={{ scrollProgressRef, scrollVelocityRef, pauseScroll, resumeScroll }}
    >
      {children}
    </ScrollTelemetryContext.Provider>
  );
}
