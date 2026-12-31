'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { getLenis, scrollToId } from '@/lib/scroll';

type SectionLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & {
  id: string;
  children: ReactNode;
  onNavigate?: () => void;
};

/**
 * Links to a home-page section. On the home page it smooth-scrolls through
 * Lenis; everywhere else it navigates to `/#id`.
 */
export default function SectionLink({ id, children, onNavigate, ...rest }: SectionLinkProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  if (!isHome) {
    return (
      <Link href={`/#${id}`} {...rest} onClick={() => onNavigate?.()}>
        {children}
      </Link>
    );
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks (new tab, copy link, etc.) behave natively.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (onNavigate) {
      onNavigate();
      // The full-screen menu locks scrolling while it is open; wait for its
      // close effect to release Lenis, then scroll to the freshly measured target.
      const started = performance.now();
      const step = () => {
        const lenis = getLenis();
        if (!lenis || !lenis.isStopped || performance.now() - started > 600) {
          scrollToId(id);
          return;
        }
        window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    } else {
      scrollToId(id);
    }
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      /* history can be unavailable in sandboxed frames */
    }
  };

  return (
    <a href={`#${id}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
