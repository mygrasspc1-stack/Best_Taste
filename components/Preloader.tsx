'use client';

import { useEffect, useRef, useState } from 'react';

type Phase = 'loading' | 'exit' | 'done';

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>('loading');
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem('nw-intro') === '1';
    } catch {
      seen = false;
    }

    if (reduce || seen) {
      html.classList.remove('is-loading');
      window.dispatchEvent(new Event('nw:intro-done'));
      setPhase('done');
      return;
    }

    html.classList.add('is-loading');
    const start = performance.now();
    const DURATION = 1500;
    let raf = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      if (countRef.current) {
        countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }
      if (p < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      setPhase('exit');
      try {
        window.sessionStorage.setItem('nw-intro', '1');
      } catch {
        /* ignore private-mode storage errors */
      }
      exitTimer = window.setTimeout(() => {
        html.classList.remove('is-loading');
        window.dispatchEvent(new Event('nw:intro-done'));
      }, 520);
      doneTimer = window.setTimeout(() => setPhase('done'), 1450);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      html.classList.remove('is-loading');
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div className={`preloader ${phase === 'exit' ? 'is-exit' : ''}`} aria-hidden="true">
      <div className="preloader__curtain preloader__curtain--accent" />
      <div className="preloader__curtain preloader__curtain--ink" />
      <div className="preloader__inner">
        <div className="preloader__top">
          <span>استودیوی طراحی و توسعه دیجیتال</span>
          <span className="preloader__mono">NEXTWEBIO — 2026</span>
        </div>

        <div className="preloader__center">
          <div className="preloader__orbit">
            <i />
            <i />
            <i />
          </div>
          <div className="preloader__word" dir="ltr">
            NextWeb<span>io</span>
            <em>/</em>
          </div>
        </div>

        <div className="preloader__bottom">
          <div className="preloader__status">
            <span>در حال چیدن صحنه</span>
            <span className="preloader__dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="preloader__bar">
            <i ref={barRef} />
          </div>
          <span className="preloader__count" ref={countRef}>
            000
          </span>
        </div>
      </div>
    </div>
  );
}
