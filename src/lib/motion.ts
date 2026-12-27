import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';

// Register GSAP plugins once for the entire application
gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

/**
 * Shared Motion Tokens
 * - feedback: 180ms (toggles, heart pop, focus/press)
 * - ui: 350ms (dropdowns, tabs, card transitions, Flip)
 * - hero: 700ms (orchestrated hero entrance)
 */
export const MOTION_DURATION = {
  feedback: 0.18,
  ui: 0.35,
  hero: 0.7,
} as const;

export const MOTION_EASE = {
  main: 'power3.out',
  css: 'cubic-bezier(0.22, 1, 0.36, 1)',
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export { gsap, ScrollTrigger, Flip, useGSAP };
