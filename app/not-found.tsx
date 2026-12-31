import type { Metadata } from 'next';
import Link from 'next/link';
import SectionLink from '@/components/SectionLink';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'صفحه پیدا نشد (۴۰۴)',
  description: 'این نشانی در نکست‌وبیو وجود ندارد؛ از خانه یا نمونه‌کارها مسیر را ادامه دهید.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <div className="nf__inner">
        <div className="nf__orb" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="nf__code" aria-hidden="true">
          4<b>0</b>4
        </div>
        <h1>این صفحه در مدار پیدا نشد</h1>
        <p>
          ممکن است نشانی عوض شده باشد یا هنوز چنین صفحه‌ای ساخته نشده است. از خانه شروع کنید یا نگاهی به
          نمونه‌کارها بیندازید؛ اگر دنبال چیز مشخصی بودید، مستقیم بپرسید.
        </p>
        <div className="nf__actions">
          <Link href="/" className="btn btn--light">
            <span>بازگشت به خانه</span>
            <i aria-hidden="true">←</i>
          </Link>
          <SectionLink id="works" className="btn btn--orange">
            <span>دیدن نمونه‌کارها</span>
            <i aria-hidden="true">←</i>
          </SectionLink>
          <a className="btn btn--outline-ink nf__call" href={`tel:${SITE.phoneIntl}`} dir="ltr">
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </main>
  );
}
