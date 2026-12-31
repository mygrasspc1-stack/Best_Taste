import { PRINCIPLES } from '@/lib/site';

const STACK = ['Next.js', 'React', 'TypeScript', 'GSAP', 'WebGL', 'Spline', 'Figma', 'n8n'];

export default function About() {
  return (
    <section className="about" id="studio" aria-labelledby="about-title">
      <div className="about__dots" aria-hidden="true" />
      <div className="container">
        <header className="about__head">
          <div className="sec-tag sec-tag--ink" data-reveal>
            <span className="sec-tag__idx" dir="ltr">
              ۰۱
            </span>
            <span className="sec-tag__line" aria-hidden="true" />
            <span>استودیو</span>
            <em dir="ltr">The Studio</em>
          </div>
          <h2 className="about__title" id="about-title" data-lines>
            <span className="line">
              <span className="line__inner">طراحیِ خوب دیده می‌شود؛</span>
            </span>
            <span className="line">
              <span className="line__inner">
                طراحیِ <em className="about__accent">درست</em>، به‌یاد می‌ماند.
              </span>
            </span>
          </h2>
        </header>

        <div className="about__grid">
          <div className="about__copy">
            <p className="about__lead" data-reveal>
              <strong>نکست‌وبیو</strong> یک استودیوی مستقل طراحی و توسعهٔ دیجیتال است؛ جایی که استراتژی،
              طراحی، کدنویسی و حرکت پشت یک میز می‌نشینند.
            </p>
            <div className="about__body" data-reveal>
              <p>
                به‌جای تحویل یک قالب آماده، مسئلهٔ کسب‌وکار شما را می‌شنویم و تجربه‌ای می‌سازیم که دقیقاً برای
                همان مسئله طراحی شده باشد؛ از معماری محتوا و رابط کاربری تا صحنه‌های سه‌بعدی، انیمیشن‌های
                اسکرول‌محور و اتوماسیون فرآیندهای پشت صحنه.
              </p>
              <p>
                نتیجه سایتی است که هم مخاطب را تحت‌تأثیر قرار می‌دهد و هم مسیر روشنی از کنجکاوی تا گفت‌وگو و
                سفارش پیش روی او می‌گذارد؛ سایتی که شبیه برند شماست، نه شبیه قالب بعدی.
              </p>
            </div>

            <blockquote className="about__note" data-reveal>
              <span aria-hidden="true">«</span>
              هر پروژه اول با یک سؤال شروع می‌شود: چه چیزی این برند را واقعاً متفاوت می‌کند؟
            </blockquote>

            <div className="about__stack" data-reveal>
              <span className="about__stack-label">ابزارهای ما</span>
              <ul>
                {STACK.map((tool) => (
                  <li key={tool} dir="ltr">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about__visual" data-reveal>
            <div className="orbital" aria-hidden="true">
              <div className="orbital__grid" />
              <div className="orbital__ring orbital__ring--1">
                <i />
              </div>
              <div className="orbital__ring orbital__ring--2">
                <i />
              </div>
              <div className="orbital__ring orbital__ring--3">
                <i />
              </div>
              <div className="orbital__core">
                <span className="orbital__core-mark" dir="ltr">
                  N/
                </span>
                <em dir="ltr">Nextwebio</em>
              </div>
              <span className="orbital__label orbital__label--a" dir="ltr">
                Web
              </span>
              <span className="orbital__label orbital__label--b" dir="ltr">
                Product
              </span>
              <span className="orbital__label orbital__label--c" dir="ltr">
                3D
              </span>
              <span className="orbital__label orbital__label--d" dir="ltr">
                Automation
              </span>
            </div>
            <div className="about__visual-cap">
              <span dir="ltr">Strategy → Design → Code → Motion</span>
              <span>یک تیم کوچک، وسواس بزرگ</span>
            </div>
          </div>
        </div>

        <div className="principles" data-reveal-stagger>
          {PRINCIPLES.map((principle) => (
            <article className="principle" key={principle.index} data-reveal-item>
              <span className="principle__idx" dir="ltr">
                {principle.index}
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
