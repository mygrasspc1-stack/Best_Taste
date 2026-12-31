'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { HERO_COPY } from '@/lib/site';
import { scrollToId } from '@/lib/scroll';
import { trapSceneAnimationLoop } from '@/lib/splineRaf';
import SceneBoundary from './SceneBoundary';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => null,
});

const SCENE_URL = 'https://prod.spline.design/FJuSlHtaYE-nz1Y4/scene.splinecode';

const LINK_MAP: Record<string, string> = {
  portfolio: 'works',
  services: 'services',
  contact: 'contact',
  start: 'contact',
};

type Mode = 'pending' | 'spline' | 'fallback';

export default function Hero() {
  const [mode, setMode] = useState<Mode>('pending');
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const appLoadedRef = useRef(false);

  const showSpline = mode === 'spline' && mounted && !failed;
  const fallbackHidden = showSpline && ready;

  // Decide whether the 3D scene should load, and mount it a beat after first paint
  // so the static hero can paint first.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = conn?.saveData === true;

    let webgl = false;
    try {
      const c = document.createElement('canvas');
      webgl = Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      webgl = false;
    }

    // Phones get the hand-built static hero (same composition, zero scene
    // payload). A visitor can still opt in to the 3D scene with one tap.
    const narrow = window.matchMedia('(max-width: 767px)').matches;

    if (reduce || saveData || !webgl || narrow) {
      setMode('fallback');
      return;
    }

    setMode('spline');
    const t = window.setTimeout(() => setMounted(true), 220);
    return () => window.clearTimeout(t);
  }, []);

  // The scene's overlay script runs its own rAF loop; stop it when the scene
  // unmounts so it cannot keep throwing on pages that have no overlay. This
  // must be a layout effect: its cleanup runs before React detaches the
  // overlay DOM, cancelling the loop while `#title` still exists.
  useLayoutEffect(() => {
    if (!showSpline) return undefined;
    return trapSceneAnimationLoop();
  }, [showSpline]);

  // Watch for the scene's HTML overlay, strip its remote Google Fonts link
  // (these fonts are self-hosted in app/fonts), and mark the stage ready.
  useEffect(() => {
    if (!showSpline) return;
    const stage = stageRef.current;
    if (!stage) return;

    let done = false;

    const stripRemoteFonts = () => {
      stage
        .querySelectorAll('link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]')
        .forEach((node) => node.remove());
    };

    const detect = () => {
      if (done) return;
      const overlay = stage.querySelector('[data-spline-html-content]');
      if (overlay && overlay.querySelector('#go')) {
        done = true;
        stripRemoteFonts();
        setReady(true);
      }
    };

    stripRemoteFonts();
    detect();

    const mo = new MutationObserver(() => {
      stripRemoteFonts();
      detect();
    });
    mo.observe(stage, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });

    return () => mo.disconnect();
  }, [showSpline]);

  // If the runtime hangs, keep the static hero instead of an endless loader.
  useEffect(() => {
    if (!showSpline || ready) return;
    const t = window.setTimeout(() => {
      if (!ready) setFailed(true);
    }, 32000);
    return () => window.clearTimeout(t);
  }, [showSpline, ready]);

  // Make the buttons inside the Spline overlay drive real navigation.
  useEffect(() => {
    if (!ready) return;
    const stage = stageRef.current;
    if (!stage) return;

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(
        '[data-link], #about, [data-nav="home"]'
      );
      if (!target || !stage.contains(target)) return;

      let dest = '';
      const link = target.dataset.link;
      const nav = target.dataset.nav;
      if (link && LINK_MAP[link]) dest = LINK_MAP[link];
      // The Spline overlay owns the `#about` id for its nav button, so the
      // studio section itself lives under `#studio`.
      else if (target.id === 'about') dest = 'studio';
      else if (nav === 'home') dest = 'home';
      if (!dest) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      scrollToId(dest);
    };

    stage.addEventListener('click', onClick, true);
    return () => stage.removeEventListener('click', onClick, true);
  }, [ready]);

  const onLoad = useCallback(() => {
    appLoadedRef.current = true;
    // The overlay may already be in the DOM when onLoad fires.
    const stage = stageRef.current;
    if (stage?.querySelector('[data-spline-html-content] #go')) {
      setReady(true);
    }
  }, []);

  const handleSceneError = useCallback(() => {
    setReady(false);
    setFailed(true);
  }, []);

  const enableSpline = () => {
    setFailed(false);
    setReady(false);
    setAttempt((n) => n + 1);
    setMode('spline');
    setMounted(true);
  };

  const feats = useMemo(
    () => [
      {
        label: HERO_COPY.features[0],
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 4h12l4 6-10 11L2 10zM2 10h20M12 21 8 10l4-6 4 6z" />
          </svg>
        ),
      },
      {
        label: HERO_COPY.features[1],
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M13 2 5 14h6l-1 8 9-12h-6z" />
          </svg>
        ),
      },
      {
        label: HERO_COPY.features[2],
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 21v-6h4v6zM10 21v-9h4v9zM17 21V9h4v12zM3 10l6-5 4 3 7-5M15 3h5v5" />
          </svg>
        ),
      },
    ],
    []
  );

  return (
    <section className="hero" id="hero" aria-label="معرفی نکست‌وبیو">
      <div
        className={`hero-stage ${ready ? 'is-ready' : ''}`}
        ref={stageRef}
        aria-hidden={!ready}
      >
        {showSpline ? (
          <SceneBoundary key={attempt} onError={handleSceneError}>
            <Spline scene={SCENE_URL} onLoad={onLoad} />
          </SceneBoundary>
        ) : null}
      </div>

      <div
        className={`hero-fallback ${fallbackHidden ? 'is-hidden' : ''}`}
        aria-hidden={fallbackHidden}
        inert={fallbackHidden}
      >
        <div className="hf-stars" aria-hidden="true" />
        <div className="hf-art" aria-hidden="true">
          <div className="hf-art__halo" />
          <div className="hf-art__lens" />
          <div className="hf-art__disc" />
          <div className="hf-art__core" />
          <div className="hf-art__spark" />
        </div>

        <div className="hf-inner">
          <header className="hf-top">
            <a
              className="hf-logo"
              href="#hero"
              dir="ltr"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('home');
              }}
            >
              NextWeb<span>io</span>
              <em>/</em>
            </a>
            <a
              className="hf-top-cta"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('contact');
              }}
            >
              شروع پروژه
              <i aria-hidden="true">←</i>
            </a>
          </header>

          <div className="hf-copy">
            <span className="hf-badge">
              <i aria-hidden="true" />
              {HERO_COPY.eyebrow}
            </span>
            <h1 className="hf-title">
              <span>{HERO_COPY.titleLines[0]}</span>
              <span>
                برای خودتان <em>تغییر دهید.</em>
              </span>
            </h1>
            <p className="hf-sub">{HERO_COPY.subtitle}</p>

            <div className="hf-actions">
              <a
                className="hf-primary"
                href="#studio"
                data-cursor="کشف"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('studio');
                }}
              >
                <span>{HERO_COPY.primaryCta}</span>
                <i aria-hidden="true">←</i>
              </a>
              <a
                className="hf-secondary"
                href="#works"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('works');
                }}
              >
                <i aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </i>
                {HERO_COPY.secondaryCta}
              </a>
            </div>

            <ul className="hf-feats">
              {feats.map((f) => (
                <li key={f.label}>
                  {f.icon}
                  {f.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="hf-scroll" aria-hidden="true">
            <i>
              <svg viewBox="0 0 24 24">
                <path d="M12 4v16M5 13l7 7 7-7" />
              </svg>
            </i>
            <span>{HERO_COPY.scroll}</span>
          </div>

          {!showSpline || failed ? (
            <button type="button" className="hf-enable" onClick={enableSpline}>
              <span className="hf-enable__dot" aria-hidden="true" />
              {failed ? 'بارگذاری سه‌بعدی انجام نشد؛ تلاش دوباره' : 'نمایش تجربهٔ سه‌بعدی'}
            </button>
          ) : null}
        </div>
      </div>

      <div
        className={`hero-loader ${showSpline && !ready && !failed ? 'is-active' : ''}`}
        role="status"
        aria-live="polite"
      >
        <i aria-hidden="true" />
        <span>در حال آماده‌سازی میدان جاذبه</span>
        <b dir="ltr">3D</b>
      </div>
    </section>
  );
}
