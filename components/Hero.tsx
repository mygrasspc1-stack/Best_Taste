'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { scrollToId } from '@/lib/scroll';
import { trapSceneAnimationLoop } from '@/lib/splineRaf';
import SceneBoundary from './SceneBoundary';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => null,
});

/**
 * The hero is the Spline scene authored in Spline itself
 * (exported as `aether_the_gravity_experiment`), served from our own origin so
 * it renders the exact composition — canvas and the overlay HTML that ships
 * inside the scene — on every viewport. No recreated stand-in is shown: while
 * the scene loads the hero is a plain dark loader, and if it cannot load the
 * visitor gets a neutral message with a retry.
 */
const SCENE_URL = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/spline/scene.splinecode`;

const LINK_MAP: Record<string, string> = {
  portfolio: 'works',
  services: 'services',
  contact: 'contact',
  start: 'contact',
};

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const showSpline = mounted && !failed;

  // Mount the scene a beat after first paint so the shell can paint first.
  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 80);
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

  // The interactive hero UI (nav, title, buttons, scroll cue) is part of the
  // Spline scene and injected as `[data-spline-html-content]`. Strip its remote
  // Google Fonts link (the same families — Vazirmatn, Lalezar, Roboto Condensed
  // — are self-hosted in app/fonts) and reveal the stage once it is in place.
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

  // If the runtime hangs, surface the retry instead of an endless loader.
  // Generous on purpose: software WebGL and slow connections can take a while
  // to decode the scene before the overlay appears.
  useEffect(() => {
    if (!showSpline || ready) return;
    const t = window.setTimeout(() => {
      if (!ready) setFailed(true);
    }, 60000);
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

  const retry = () => {
    setFailed(false);
    setReady(false);
    setAttempt((n) => n + 1);
  };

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
        className={`hero-load ${ready ? 'is-done' : ''} ${failed ? 'is-hidden' : ''}`}
        role="status"
        aria-live="polite"
        aria-hidden={ready || failed}
      >
        <i aria-hidden="true" />
        <span>در حال بارگذاری تجربهٔ سه‌بعدی</span>
      </div>

      {failed ? (
        <div className="hero-fail" role="alert">
          <p>تجربهٔ سه‌بعدی بارگذاری نشد.</p>
          <button type="button" onClick={retry}>
            تلاش دوباره
          </button>
        </div>
      ) : null}
    </section>
  );
}
