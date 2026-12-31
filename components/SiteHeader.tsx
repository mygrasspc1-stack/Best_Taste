'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_LINKS, SITE, WHATSAPP_PREFILL } from '@/lib/site';
import { getLenis, scrollToId } from '@/lib/scroll';
import Logo from './Logo';
import SectionLink from './SectionLink';

const NAV_IDS = NAV_LINKS.map((l) => l.id) as string[];

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [visible, setVisible] = useState(!isHome);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const barRef = useRef<HTMLElement>(null);
  const openRef = useRef(open);
  openRef.current = open;

  const closeMenu = useCallback(() => setOpen(false), []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Track scroll: header visibility over the hero, chapter highlighting and progress.
  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - vh);
      const progress = Math.min(1, Math.max(0, y / max));

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      if (isHome) {
        const threshold = Math.min(vh * 0.25, 180);
        setVisible(y > threshold || openRef.current);
      } else {
        setVisible(true);
      }

      let current = '';
      if (!isHome) {
        current = 'works';
      } else {
        const probe = y + vh * 0.35;
        let bestTop = -Infinity;
        for (const id of NAV_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top + y;
          if (top <= probe && top >= bestTop) {
            bestTop = top;
            current = id;
          }
        }
        const hero = document.getElementById('hero');
        if (hero && y < hero.offsetHeight * 0.55) current = '';
        if (y + vh >= doc.scrollHeight - 4) current = 'contact';
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  // Lock page scroll while the full-screen menu is open.
  useEffect(() => {
    const html = document.documentElement;
    const lenis = getLenis();
    if (open) {
      html.classList.add('menu-open');
      lenis?.stop();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        html.classList.remove('menu-open');
        lenis?.start();
        window.removeEventListener('keydown', onKey);
      };
    }
    html.classList.remove('menu-open');
    lenis?.start();
    return undefined;
  }, [open]);

  const onLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (isHome) {
      e.preventDefault();
      scrollToId('home');
      try {
        window.history.replaceState(null, '', window.location.pathname);
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <>
      <header
        className={`site-head ${visible || open ? 'is-visible' : ''} ${isHome ? '' : 'is-inner'}`}
        aria-label="سربرگ سایت"
      >
        <div className="site-head__inner">
          <Link href="/" className="site-head__logo" aria-label="نکست‌وبیو — بازگشت به خانه" onClick={onLogoClick}>
            <Logo decorative />
          </Link>

          <nav className="site-head__nav" aria-label="ناوبری اصلی">
            {NAV_LINKS.map((link) => (
              <SectionLink
                key={link.id}
                id={link.id}
                className={`site-head__link ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'true' : undefined}
              >
                {link.label}
              </SectionLink>
            ))}
          </nav>

          <div className="site-head__actions">
            <SectionLink id="contact" className="site-head__cta" data-cursor="شروع پروژه" onNavigate={closeMenu}>
              <span>شروع پروژه</span>
              <i aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h16M13 5l7 7-7 7" />
                </svg>
              </i>
            </SectionLink>
            <button
              type="button"
              className={`burger ${open ? 'is-open' : ''}`}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'بستن منوی ناوبری' : 'باز کردن منوی ناوبری'}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <div className="site-head__progress" aria-hidden="true">
          <i ref={barRef} />
        </div>
      </header>

      {isHome && (
        <nav
          className={`rail ${visible ? 'is-visible' : ''}`}
          aria-label="فصل‌های صفحه"
          style={{ opacity: open ? 0 : undefined, pointerEvents: open ? 'none' : undefined }}
        >
          {NAV_LINKS.map((link) => (
            <SectionLink
              key={link.id}
              id={link.id}
              className={`rail__item ${active === link.id ? 'is-active' : ''}`}
              aria-current={active === link.id ? 'true' : undefined}
              data-cursor={link.label}
            >
              <span className="rail__dot" aria-hidden="true" />
              <span className="rail__label">{link.label}</span>
            </SectionLink>
          ))}
        </nav>
      )}

      {open && (
        <div className="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="منوی اصلی">
          <div className="menu__glow" aria-hidden="true" />
          <div className="menu__inner">
            <nav className="menu__nav" aria-label="ناوبری موبایل">
              {NAV_LINKS.map((link, i) => (
                <SectionLink
                  key={link.id}
                  id={link.id}
                  className={`menu__link ${active === link.id ? 'is-active' : ''}`}
                  onNavigate={closeMenu}
                  style={{ '--i': i } as React.CSSProperties}
                >
                  <span className="menu__idx" dir="ltr">
                    {link.index}
                  </span>
                  <span className="menu__label">{link.label}</span>
                  <i aria-hidden="true">←</i>
                </SectionLink>
              ))}
            </nav>

            <div className="menu__foot">
              <div className="menu__contact">
                <span>تماس مستقیم</span>
                <a href={`tel:${SITE.phoneIntl}`} dir="ltr">
                  {SITE.phoneDisplay}
                </a>
              </div>
              <a
                className="btn btn--orange menu__wa"
                href={`${SITE.whatsapp}?text=${WHATSAPP_PREFILL}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                <span>گفت‌وگو در واتساپ</span>
                <i aria-hidden="true">←</i>
              </a>
            </div>

            <p className="menu__tag" dir="ltr">
              Nextwebio — Digital Studio
            </p>
          </div>
        </div>
      )}
    </>
  );
}
