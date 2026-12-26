'use client';

import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MonographMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !scopeRef.current) return;

      const rulerFill = document.querySelector<HTMLElement>('[data-ruler-progress]');
      if (rulerFill) {
        gsap.fromTo(
          rulerFill,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: scopeRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          },
        );
      }

      const headings = scopeRef.current.querySelectorAll<HTMLElement>('[data-masked-heading]');
      headings.forEach((heading) => {
        const words = heading.querySelectorAll<HTMLElement>('.masked-word');
        if (!words.length) return;
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            stagger: 0.035,
            clearProps: 'transform,willChange',
            scrollTrigger: {
              trigger: heading,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      const parallaxTargets =
        scopeRef.current.querySelectorAll<HTMLElement>('[data-parallax-shift]');
      parallaxTargets.forEach((target) => {
        gsap.fromTo(
          target,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: target,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });
    },
    { scope: scopeRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={scopeRef} className="relative">
      {children}
    </div>
  );
}
