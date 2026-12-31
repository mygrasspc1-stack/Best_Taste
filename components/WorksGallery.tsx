'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { FEATURED_PROJECTS } from '@/lib/projects';
import { pad2, paletteVars } from '@/lib/utils';

/**
 * Featured work. On large screens with motion enabled the section pins and
 * scrolls horizontally (RTL: the track travels right); on touch, small screens
 * and reduced-motion setups the panels become a calm vertical stack.
 */
export default function WorksGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const catRef = useRef<HTMLSpanElement>(null);
  const total = FEATURED_PROJECTS.length;

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();
    let raf = 0;

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const panels = Array.from(track.querySelectorAll<HTMLElement>('[data-panel]'));
      let lastIndex = -1;

      const setActive = (index: number) => {
        if (index === lastIndex) return;
        lastIndex = index;
        panels.forEach((panel, i) => panel.classList.toggle('is-current', i === index));
        if (countRef.current) countRef.current.textContent = pad2(index + 1);
        if (catRef.current) catRef.current.textContent = panels[index]?.dataset.category ?? '';
      };

      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      gsap.to(track, {
        x: () => distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.45}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            setActive(Math.min(panels.length - 1, Math.round(self.progress * (panels.length - 1))));
          },
          onUpdate: (self) => {
            const p = self.progress;
            if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
            setActive(Math.min(panels.length - 1, Math.round(p * (panels.length - 1))));
          },
        },
      });

      setActive(0);
      if (barRef.current) barRef.current.style.transform = 'scaleX(0.03)';

      raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        if (raf) window.cancelAnimationFrame(raf);
        gsap.set(track, { clearProps: 'transform' });
        lastIndex = -1;
        panels.forEach((panel) => panel.classList.remove('is-current'));
        if (barRef.current) barRef.current.style.transform = '';
        if (countRef.current) countRef.current.textContent = pad2(1);
        if (catRef.current) catRef.current.textContent = FEATURED_PROJECTS[0]?.shortCategory ?? '';
      };
    });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      mm.revert();
    };
  }, []);

  return (
    <section className="works" id="works" ref={sectionRef} aria-labelledby="works-title">
      <div className="works__hud works__hud--top">
        <div className="works__hud-title">
          <span className="works__hud-idx" dir="ltr">
            ۰۲
          </span>
          <h2 id="works-title">نمونه‌کارهای منتخب</h2>
          <span className="works__hud-en" dir="ltr">
            Selected Work
          </span>
        </div>
        <div className="works__hud-state" aria-hidden="true">
          <span className="works__hud-cat" ref={catRef}>
            {FEATURED_PROJECTS[0]?.shortCategory}
          </span>
          <span className="works__hud-count">
            <b ref={countRef}>{pad2(1)}</b> / {pad2(total)}
          </span>
        </div>
      </div>

      <div className="works__viewport" ref={viewportRef}>
        <div className="works__track" ref={trackRef}>
          {FEATURED_PROJECTS.map((p, i) => (
            <article
              key={p.slug}
              className={`work-panel ${i === 0 ? 'is-current' : ''}`}
              data-panel
              data-category={p.shortCategory}
              style={paletteVars(p.palette)}
              aria-labelledby={`wp-${p.slug}`}
            >
              <span className="work-panel__ghost" aria-hidden="true" dir="ltr">
                {pad2(p.index)}
              </span>

              <div className="work-panel__body">
                <div className="work-panel__head">
                  <span className="work-panel__num" dir="ltr">
                    {pad2(p.index)}
                    <i>/ {pad2(12)}</i>
                  </span>
                  <span className="work-panel__cat">{p.shortCategory}</span>
                </div>

                <div className="work-panel__title-wrap">
                  <h3 className="work-panel__title" id={`wp-${p.slug}`}>
                    {p.title}
                  </h3>
                  <span className="work-panel__en" dir="ltr">
                    {p.titleEn}
                  </span>
                </div>

                <p className="work-panel__summary">{p.summary}</p>

                <p className="work-panel__line">
                  <i aria-hidden="true">✦</i>
                  {p.cardLine}
                </p>

                <div className="work-panel__foot">
                  <ul className="work-panel__scope" aria-label="دامنهٔ کار">
                    {p.scope.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link
                    href={`/works/${p.slug}/`}
                    className="work-panel__cta"
                    data-cursor="مطالعهٔ پروژه"
                    aria-label={`مطالعهٔ کامل پروژهٔ ${p.title}`}
                  >
                    <span>مطالعهٔ کامل پروژه</span>
                    <i aria-hidden="true">←</i>
                  </Link>
                </div>
              </div>

              <figure className="work-panel__media">
                <div className="work-panel__frame">
                  <img
                    src={p.cover.src}
                    alt={p.cover.alt}
                    width={p.cover.width}
                    height={p.cover.height}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                </div>
                <figcaption>
                  <span>{p.category}</span>
                  <span dir="ltr">FIG. {pad2(p.index)}</span>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>

      <div className="works__hud works__hud--bottom" aria-hidden="true">
        <span className="works__hint">
          <i>←</i> برای سفر از یک جهان به جهان بعدی اسکرول کنید
        </span>
        <div className="works__bar">
          <i ref={barRef} />
        </div>
        <span className="works__total" dir="ltr">
          06 WORLDS
        </span>
      </div>
    </section>
  );
}
