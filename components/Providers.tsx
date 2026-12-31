'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { scrollToId, setLenis } from '@/lib/scroll';
import CustomCursor from './CustomCursor';
import MotionBoot from './MotionBoot';
import Preloader from './Preloader';

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Land on the right section when arriving with a hash (e.g. /#works from a case page):
  // the preloader freezes scrolling while it plays, so wait for it before scrolling.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (!hash) return;

    const html = document.documentElement;
    let cancelled = false;
    let timer = 0;

    const go = () => {
      if (cancelled || html.classList.contains('is-loading')) return;
      scrollToId(hash);
    };
    const onIntroDone = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(go, 160);
    };

    if (html.classList.contains('is-loading')) {
      window.addEventListener('nw:intro-done', onIntroDone, { once: true });
    } else {
      timer = window.setTimeout(go, 240);
    }
    // Safety net in case the intro event fired between renders.
    const late = window.setTimeout(go, 2200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(late);
      window.removeEventListener('nw:intro-done', onIntroDone);
    };
  }, [pathname]);

  // The supplied Spline scene injects a leftover self-test script that talks to
  // the runtime after a delay. If the visitor leaves home before it settles,
  // the disposed runtime rejects with a harmless TypeError. Ignore only that
  // known third-party artifact; every other rejection still reports normally.
  useEffect(() => {
    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason as { message?: string } | undefined;
      const message = String(reason?.message || event.reason || '');
      if (/createObject|createCustomMaterial|__dbg/.test(message)) event.preventDefault();
    };
    window.addEventListener('unhandledrejection', onRejection);
    return () => window.removeEventListener('unhandledrejection', onRejection);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    // Lenis updates are driven by GSAP's ticker so both share one clock.
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    if (document.documentElement.classList.contains('is-loading')) {
      lenis.stop();
    }

    const onIntroDone = () => lenis.start();
    window.addEventListener('nw:intro-done', onIntroDone);

    return () => {
      window.removeEventListener('nw:intro-done', onIntroDone);
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <>
      {children}
      <Preloader />
      <CustomCursor />
      <MotionBoot />
    </>
  );
}
