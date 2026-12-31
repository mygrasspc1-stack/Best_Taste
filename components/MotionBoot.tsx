'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

/**
 * Boots scroll-driven motion for the whole page.
 * All initial hidden states live behind `.js` in CSS, so content stays
 * visible if JavaScript or motion is unavailable.
 */
export default function MotionBoot() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
        const lines = el.querySelectorAll<HTMLElement>('.line__inner');
        if (!lines.length) return;
        gsap.fromTo(
          lines,
          { yPercent: 112, y: 0, autoAlpha: 0 },
          {
            yPercent: 0,
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            stagger: 0.085,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 88%', once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const y = parseFloat(el.dataset.parallax || '-60');
        gsap.to(el, {
          y,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest<HTMLElement>('[data-parallax-scope]') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-grow-line]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: el.closest<HTMLElement>('[data-timeline]') || el,
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.6,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-process-step]').forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 64%',
          end: 'bottom 36%',
          toggleClass: { targets: step, className: 'is-active' },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-tilt]').forEach((el) => {
        gsap.fromTo(
          el,
          { rotate: parseFloat(el.dataset.tilt || '-1.5') },
          {
            rotate: 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 55%', scrub: 0.8 },
          }
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 500);
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener('load', refresh);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
