'use client';

import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

const HEADER_OFFSET = 64;

export function scrollToId(id: string) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (!el) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (id === 'home') {
    // `force` lets the scroll run even while Lenis is stopped (e.g. a menu
    // link clicked right before the menu's close effect restarts Lenis).
    if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.4, force: true });
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    return;
  }

  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
  if (lenisInstance) {
    lenisInstance.scrollTo(top, { duration: 1.5, force: true });
  } else {
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }
}
