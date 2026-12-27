import React, { useRef } from 'react';
import { gsap, MOTION_DURATION, MOTION_EASE, prefersReducedMotion, useGSAP } from '@/lib/motion';
import { cn } from '@/lib/utils';

type RevealMode = 'fade-up' | 'fade-left' | 'fade-right' | 'clip-reveal' | 'stagger-children';

interface CinematicRevealProps {
  children: React.ReactNode;
  mode?: RevealMode;
  delay?: number;
  className?: string;
}

export function CinematicReveal({
  children,
  mode = 'fade-up',
  delay = 0,
  className,
}: CinematicRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;

      const el = containerRef.current;
      const triggerConfig = {
        trigger: el,
        start: 'top 88%',
        once: true,
      };

      if (mode === 'clip-reveal') {
        gsap.from(el, {
          clipPath: 'inset(8% 0% 8% 0%)',
          opacity: 0,
          duration: MOTION_DURATION.hero,
          delay,
          ease: MOTION_EASE.main,
          clearProps: 'clipPath,opacity,transform',
          scrollTrigger: triggerConfig,
        });
      } else if (mode === 'stagger-children') {
        const items = el.children;
        if (items.length > 0) {
          gsap.from(items, {
            y: 20,
            opacity: 0,
            duration: MOTION_DURATION.ui,
            stagger: 0.06,
            delay,
            ease: MOTION_EASE.main,
            clearProps: 'transform,opacity',
            scrollTrigger: triggerConfig,
          });
        }
      } else {
        const fromVars: gsap.TweenVars = {
          opacity: 0,
          duration: MOTION_DURATION.ui,
          delay,
          ease: MOTION_EASE.main,
          clearProps: 'transform,opacity',
          scrollTrigger: triggerConfig,
        };
        if (mode === 'fade-up') fromVars.y = 24;
        if (mode === 'fade-left') fromVars.x = -24;
        if (mode === 'fade-right') fromVars.x = 24;

        gsap.from(el, fromVars);
      }
    },
    { scope: containerRef, dependencies: [mode, delay] }
  );

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
