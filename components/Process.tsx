import { PROCESS_STEPS } from '@/lib/site';
import SectionLink from './SectionLink';

export default function Process() {
  return (
    <section className="process" id="process" aria-labelledby="process-title">
      <div className="process__glow" aria-hidden="true" />
      <div className="container">
        <header className="process__head">
          <div className="sec-tag sec-tag--light" data-reveal>
            <span className="sec-tag__idx" dir="ltr">
              ۰۵
            </span>
            <span className="sec-tag__line" aria-hidden="true" />
            <span>مسیر همکاری</span>
            <em dir="ltr">How We Work</em>
          </div>
          <div className="process__head-row">
            <h2 className="process__title" id="process-title" data-lines>
              <span className="line">
                <span className="line__inner">چهار قدم تا</span>
              </span>
              <span className="line">
                <span className="line__inner">
                  نسخه‌ای که <em>کار می‌کند.</em>
                </span>
              </span>
            </h2>
            <p className="process__lead" data-reveal>
              مسیر همکاری روشن و قابل پیش‌بینی است؛ در هر مرحله می‌دانید کجا هستیم، چه چیزی تحویل می‌گیرید و
              قدم بعدی چیست.
            </p>
          </div>
        </header>

        <div className="process__timeline" data-timeline>
          <span className="process__line" aria-hidden="true">
            <i data-grow-line />
          </span>
          <ol className="process__steps">
            {PROCESS_STEPS.map((step) => (
              <li className="pstep" key={step.index} data-process-step>
                <div className="pstep__num" dir="ltr" aria-hidden="true">
                  <span>{step.index}</span>
                </div>
                <div className="pstep__body">
                  <span className="pstep__kicker">{step.kicker}</span>
                  <h3 className="pstep__title">{step.title}</h3>
                  <p className="pstep__desc">{step.description}</p>
                  <ul className="pstep__points">
                    {step.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="pstep__out">
                    <span>تحویل این مرحله</span>
                    <strong>{step.output}</strong>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="process__foot" data-reveal>
          <p>می‌خواهید بدانید پروژهٔ شما از کدام مرحله شروع می‌شود؟</p>
          <SectionLink id="contact" className="btn btn--lime">
            <span>برنامه‌ریزی گفت‌وگوی کشف</span>
            <i aria-hidden="true">←</i>
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
