import { FAQS } from '@/lib/site';
import { pad2 } from '@/lib/utils';
import SectionLink from './SectionLink';

export default function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__intro">
          <div className="sec-tag sec-tag--light" data-reveal>
            <span className="sec-tag__idx" dir="ltr">
              ۰۶
            </span>
            <span className="sec-tag__line" aria-hidden="true" />
            <span>پرسش‌های پرتکرار</span>
            <em dir="ltr">Good Questions</em>
          </div>
          <h2 className="faq__title" id="faq-title" data-lines>
            <span className="line">
              <span className="line__inner">سؤال‌های خوب،</span>
            </span>
            <span className="line">
              <span className="line__inner">
                قبل از <em>شروع.</em>
              </span>
            </span>
          </h2>
          <p className="faq__lead" data-reveal>
            پاسخ پرتکرارترین پرسش‌ها دربارهٔ طراحی سایت اختصاصی، هزینه، زمان و شکل همکاری. اگر پاسخ سوالتان
            این‌جا نبود، مستقیم بپرسید.
          </p>
          <div className="faq__ask" data-reveal>
            <span>پاسخ‌تان را پیدا نکردید؟</span>
            <SectionLink id="contact" className="btn btn--orange">
              <span>بپرسید</span>
              <i aria-hidden="true">←</i>
            </SectionLink>
          </div>
        </div>

        <div className="faq__list" data-reveal-stagger>
          {FAQS.map((item, i) => (
            <details className="faq__item" key={item.q} name="faq" open={i === 0} data-reveal-item>
              <summary className="faq__q">
                <span className="faq__q-idx" dir="ltr" aria-hidden="true">
                  {pad2(i + 1)}
                </span>
                <span className="faq__q-text">{item.q}</span>
                <span className="faq__q-icon" aria-hidden="true" />
              </summary>
              <div className="faq__a">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
