'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SERVICES, SITE, WHATSAPP_PREFILL } from '@/lib/site';
import { getLenis, scrollToId } from '@/lib/scroll';
import Logo from './Logo';
import SectionLink from './SectionLink';

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="foot" aria-labelledby="foot-title">
      <h2 id="foot-title" className="sr-only">
        اطلاعات تماس و دسترسی‌های نکست‌وبیو
      </h2>
      <div className="container foot__top">
        <div className="foot__brand">
          <Link
            href="/"
            className="foot__logo"
            aria-label="نکست‌وبیو — بازگشت به خانه"
            onClick={(e) => {
              if (!isHome) return;
              e.preventDefault();
              scrollToId('home');
            }}
          >
            <Logo decorative />
          </Link>
          <p>
            استودیوی مستقل طراحی و توسعهٔ دیجیتال؛ وب‌سایت‌های اختصاصی، رابط کاربری، تجربه‌های سه‌بعدی وب و
            اتوماسیون فرآیندها برای برندهایی که نمی‌خواهند شبیه بقیه باشند.
          </p>
          <div className="foot__contact">
            <a href={`tel:${SITE.phoneIntl}`} dir="ltr" data-cursor="تماس">
              {SITE.phoneDisplay}
            </a>
            <a href={`${SITE.whatsapp}?text=${WHATSAPP_PREFILL}`} target="_blank" rel="noopener noreferrer">
              واتساپ
            </a>
          </div>
        </div>

        <nav className="foot__col" aria-label="دسترسی سریع">
          <h3>کاوش</h3>
          {NAV_LINKS.map((link) => (
            <SectionLink key={link.id} id={link.id} className="foot__link">
              {link.label}
            </SectionLink>
          ))}
        </nav>

        <nav className="foot__col" aria-label="خدمات">
          <h3>خدمات</h3>
          {SERVICES.map((service) => (
            <SectionLink key={service.id} id="services" className="foot__link">
              {service.title}
            </SectionLink>
          ))}
        </nav>

        <div className="foot__col foot__col--cta">
          <h3>شروع گفت‌وگو</h3>
          <p>ایده‌تان را بنویسید؛ دربارهٔ مسیر، زمان‌بندی و قدم‌های بعدی صحبت می‌کنیم.</p>
          <SectionLink id="contact" className="btn btn--light foot__btn">
            <span>بریف‌ساز سریع</span>
            <i aria-hidden="true">←</i>
          </SectionLink>
        </div>
      </div>

      <div className="foot__mark" aria-hidden="true" dir="ltr">
        Nextwebio<i>/</i>
      </div>

      <div className="container foot__bottom">
        <span>© ۲۰۲۶ نکست‌وبیو. همهٔ حقوق محفوظ است.</span>
        <span>طراحی و توسعه در ایران — با وسواس، خط به خط.</span>
        <button type="button" className="foot__top-btn" onClick={toTop}>
          بازگشت به بالا
          <i aria-hidden="true">↑</i>
        </button>
      </div>
    </footer>
  );
}
