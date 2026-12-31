import Link from 'next/link';
import { ARCHIVE_PROJECTS, type Project } from '@/lib/projects';
import { pad2, paletteVars } from '@/lib/utils';
import SectionLink from './SectionLink';

const colA = ARCHIVE_PROJECTS.filter((_, i) => i % 2 === 0);
const colB = ARCHIVE_PROJECTS.filter((_, i) => i % 2 === 1);

function ArchiveCard({ project }: { project: Project }) {
  const isLight = project.palette.mode === 'light';
  const isTradex = project.slug === 'tradex';

  return (
    <article
      className={`arch-card ${isLight ? 'is-light' : 'is-dark'} ${isTradex ? 'arch-card--duo' : ''}`}
      style={paletteVars(project.palette)}
      data-reveal-item
    >
      <div className="arch-card__top">
        <span className="arch-card__idx" dir="ltr">
          {pad2(project.index)}
        </span>
        <span className="arch-card__cat">{project.shortCategory}</span>
      </div>

      {isTradex ? (
        <div className="arch-card__duo">
          {project.images.slice(0, 2).map((image) => (
            <div className="arch-card__phone" key={image.src}>
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      ) : (
        <div
          className="arch-card__media"
          style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}
        >
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
      )}

      <div className="arch-card__body">
        <div className="arch-card__names">
          <h3>{project.title}</h3>
          <span dir="ltr">{project.titleEn}</span>
        </div>
        <p>{project.cardLine}</p>
      </div>

      <div className="arch-card__foot">
        <ul aria-label="دامنهٔ کار">
          {project.scope.slice(0, 2).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link
          href={`/works/${project.slug}/`}
          className="arch-card__cta"
          data-cursor="بازکردن"
          aria-label={`مطالعهٔ موردی ${project.title}`}
        >
          <span>مطالعهٔ موردی</span>
          <i aria-hidden="true">←</i>
        </Link>
      </div>
    </article>
  );
}

export default function Archive() {
  return (
    <section className="archive" id="archive" aria-labelledby="archive-title">
      <div className="container">
        <header className="archive__head">
          <div className="archive__head-main">
            <div className="sec-tag sec-tag--ink" data-reveal>
              <span className="sec-tag__idx" dir="ltr">
                ۰۳
              </span>
              <span className="sec-tag__line" aria-hidden="true" />
              <span>آرشیو کاوش‌ها</span>
              <em dir="ltr">More Worlds</em>
            </div>
            <h2 className="archive__title" id="archive-title" data-lines>
              <span className="line">
                <span className="line__inner">شش جهان دیگر،</span>
              </span>
              <span className="line">
                <span className="line__inner">
                  در یک <em>آرشیو</em>.
                </span>
              </span>
            </h2>
          </div>
          <p className="archive__lead" data-reveal>
            از بسته‌بندی نان و قهوه تا داشبورد معاملاتی و رندر صنعتی؛ هر پروژه مسئلهٔ خودش را داشته و زبان
            بصری خودش را. این‌ها را کنار هم ببینید تا وسعت کار و دقت جزئیات را حس کنید.
          </p>
        </header>

        <div className="archive__grid">
          <div className="archive__col" data-reveal-stagger>
            {colA.map((project) => (
              <ArchiveCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="archive__col archive__col--b" data-reveal-stagger>
            {colB.map((project) => (
              <ArchiveCard key={project.slug} project={project} />
            ))}

            <aside className="arch-cta" data-reveal-item aria-label="پروژهٔ بعدی">
              <span className="arch-cta__kicker" dir="ltr">
                YOUR PROJECT <i>✦</i> 13
              </span>
              <h3>
                پروژهٔ بعدی می‌تواند
                <br />
                <em>همین‌جا</em> باشد.
              </h3>
              <p>ایده‌تان را بفرستید؛ با هم تصمیم می‌گیریم بهترین نسخهٔ آن چه شکلی است.</p>
              <SectionLink id="contact" className="btn btn--lime" data-cursor="شروع گفت‌وگو">
                <span>شروع گفت‌وگو</span>
                <i aria-hidden="true">←</i>
              </SectionLink>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
