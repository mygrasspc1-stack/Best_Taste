import { SITE, WHATSAPP_PREFILL } from '@/lib/site';
import BriefComposer from './BriefComposer';

const STEPS = [
  {
    index: '۰۱',
    title: 'پیام شما',
    text: 'بریف یا یک سلام کوتاه؛ همان اول بفهمیم دربارهٔ چه چیزی حرف می‌زنیم.',
  },
  {
    index: '۰۲',
    title: 'گفت‌وگوی کشف',
    text: 'دربارهٔ هدف، مخاطب، رقبا و محدودیت‌ها دقیق‌تر صحبت می‌کنیم.',
  },
  {
    index: '۰۳',
    title: 'پیشنهاد شفاف',
    text: 'دامنه، مراحل، زمان‌بندی و هزینه را روشن و مکتوب می‌بینید.',
  },
];

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__rings" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="container contact__inner">
        <header className="contact__head">
          <div className="sec-tag sec-tag--ink" data-reveal>
            <span className="sec-tag__idx" dir="ltr">
              ۰۷
            </span>
            <span className="sec-tag__line" aria-hidden="true" />
            <span>شروع همکاری</span>
            <em dir="ltr">Start a Project</em>
          </div>
          <h2 className="contact__title" id="contact-title" data-lines>
            <span className="line">
              <span className="line__inner">پروژه‌ای در ذهن دارید؟</span>
            </span>
            <span className="line">
              <span className="line__inner">
                بفرستیمش <em>مدار.</em>
              </span>
            </span>
          </h2>
        </header>

        <div className="contact__grid">
          <div className="contact__side">
            <p className="contact__lead" data-reveal>
              از یک ایدهٔ خام تا محصولی کامل؛ کافی است شروع کنید. بریف‌ساز سریع یا تماس مستقیم، هر کدام که
              راحت‌تر است.
            </p>

            <a
              className="contact__phone"
              href={`tel:${SITE.phoneIntl}`}
              dir="ltr"
              data-reveal
              data-cursor="تماس"
              aria-label={`تماس با شماره ${SITE.phoneDisplay}`}
            >
              {SITE.phoneDisplay}
            </a>

            <div className="contact__btns" data-reveal>
              <a className="btn btn--ink" href={`tel:${SITE.phoneIntl}`}>
                <span>تماس تلفنی</span>
                <i aria-hidden="true">←</i>
              </a>
              <a
                className="btn btn--outline-ink"
                href={`${SITE.whatsapp}?text=${WHATSAPP_PREFILL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>گفت‌وگوی سریع در واتساپ</span>
                <i aria-hidden="true">←</i>
              </a>
            </div>

            <ol className="contact__steps" data-reveal>
              {STEPS.map((step) => (
                <li key={step.index}>
                  <span dir="ltr">{step.index}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="contact__note" data-reveal>
              <span className="contact__dot" aria-hidden="true" />
              شمارهٔ تماس و واتساپ یکسان است: <bdi dir="ltr">{SITE.phoneIntl}</bdi>
            </p>
          </div>

          <div className="contact__form" data-reveal>
            <BriefComposer />
          </div>
        </div>
      </div>
    </section>
  );
}
