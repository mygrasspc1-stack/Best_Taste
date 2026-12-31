'use client';

import { useState } from 'react';
import { SERVICES } from '@/lib/site';
import SectionLink from './SectionLink';

export default function Services() {
  const [openId, setOpenId] = useState<string>(SERVICES[0].id);

  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="services__head">
          <div className="sec-tag sec-tag--ink" data-reveal>
            <span className="sec-tag__idx" dir="ltr">
              ۰۴
            </span>
            <span className="sec-tag__line" aria-hidden="true" />
            <span>خدمات</span>
            <em dir="ltr">Capabilities</em>
          </div>
          <div className="services__head-row">
            <h2 className="services__title" id="services-title" data-lines>
              <span className="line">
                <span className="line__inner">از ایده تا اجرا؛</span>
              </span>
              <span className="line">
                <span className="line__inner">
                  یک تیم، <em>چند تخصص</em>.
                </span>
              </span>
            </h2>
            <p className="services__lead" data-reveal>
              لازم نیست برای هر تکه از پروژه سراغ یک تیم جدا بروید. طراحی، متن، کد، حرکت و اتصال سرویس‌ها
              را یک‌جا و با یک زبان مشترک پیش می‌بریم؛ همین انسجام، تفاوت را در نتیجه نشان می‌دهد.
            </p>
          </div>
        </header>

        <div className="serv-list" data-reveal-stagger>
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            return (
              <article className={`serv ${isOpen ? 'is-open' : ''}`} key={service.id} data-reveal-item>
                <h3 className="serv__h">
                  <button
                    type="button"
                    className="serv__btn"
                    id={`serv-btn-${service.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`serv-${service.id}`}
                    onClick={() => setOpenId(isOpen ? '' : service.id)}
                  >
                    <span className="serv__idx" dir="ltr">
                      {service.index}
                    </span>
                    <span className="serv__title">{service.title}</span>
                    <span className="serv__plus" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>
                <div
                  className="serv__panel"
                  id={`serv-${service.id}`}
                  role="region"
                  aria-labelledby={`serv-btn-${service.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="serv__panel-inner">
                    <div className="serv__main">
                      <p className="serv__tag">{service.tagline}</p>
                      <p className="serv__desc">{service.description}</p>
                      <p className="serv__fit">
                        <strong>مناسب برای:</strong> {service.fit}
                      </p>
                    </div>
                    <div className="serv__side">
                      <span className="serv__side-label">در این خدمت تحویل می‌گیرید</span>
                      <ul>
                        {service.deliverables.map((item) => (
                          <li key={item}>
                            <i aria-hidden="true">✦</i>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="services__foot" data-reveal>
          <p>مطمئن نیستید کدام خدمت مسئلهٔ شما را حل می‌کند؟ در یک گفت‌وگوی کوتاه با هم مشخصش می‌کنیم.</p>
          <SectionLink id="contact" className="btn btn--ink">
            <span>گفت‌وگوی کشف</span>
            <i aria-hidden="true">←</i>
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
