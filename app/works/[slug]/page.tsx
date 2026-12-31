import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import SectionLink from '@/components/SectionLink';
import { PROJECTS, getAdjacentProjects, getProject } from '@/lib/projects';
import { SITE, WHATSAPP_PREFILL } from '@/lib/site';
import { pad2, paletteVars } from '@/lib/utils';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'پروژه پیدا نشد' };

  const path = `/works/${project.slug}/`;
  return {
    title: project.metaTitle,
    description: project.metaDescription,
    keywords: project.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      locale: SITE.locale,
      url: path,
      siteName: SITE.name,
      title: project.metaTitle,
      description: project.metaDescription,
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.metaTitle,
      description: project.metaDescription,
      images: [project.cover.src],
    },
  };
}

function figureLayout(count: number, index: number, width: number, height: number) {
  const ratio = width / height;
  const shape = ratio < 0.82 ? 'is-portrait' : ratio < 1.08 ? 'is-square' : 'is-landscape';
  const position = count === 1 ? 'single' : count === 2 ? 'half' : index === 0 ? 'wide' : 'half';
  return `${shape} fig--${position}`;
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.slug);
  const url = `${SITE.url}/works/${project.slug}/`;
  const total = PROJECTS.length;
  const count = project.images.length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        name: `${project.title} (${project.titleEn})`,
        url,
        description: project.summary,
        abstract: project.intro,
        genre: project.category,
        keywords: project.keywords.join('، '),
        inLanguage: 'fa-IR',
        image: project.images.map((image) => `${SITE.url}${image.src}`),
        creator: { '@type': 'Organization', name: SITE.name, url: `${SITE.url}/` },
        isPartOf: { '@id': `${SITE.url}/#works` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'خانه', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'نمونه‌کارها', item: `${SITE.url}/#works` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main id="main" className="case" style={paletteVars(project.palette)}>
        <div className="case__glow" aria-hidden="true" />

        <article>
          <header className="case-hero container">
            <nav className="crumbs" aria-label="مسیر صفحه">
              <Link href="/">خانه</Link>
              <i aria-hidden="true">/</i>
              <Link href="/#works">نمونه‌کارها</Link>
              <i aria-hidden="true">/</i>
              <span aria-current="page">{project.title}</span>
            </nav>

            <div className="case-hero__top">
              <span className="case-hero__num" dir="ltr">
                <b>{pad2(project.index)}</b> / {pad2(total)}
              </span>
              <span className="case-hero__cat">{project.category}</span>
            </div>

            <h1 className="case-hero__title">{project.title}</h1>
            <p className="case-hero__en" dir="ltr">
              {project.titleEn}
            </p>
            <p className="case-hero__summary">{project.summary}</p>

            <ul className="case-hero__scope" aria-label="دامنهٔ کار">
              {project.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </header>

          <figure className="case-cover">
            <div className="case-cover__bleed" aria-hidden="true">
              <img src={project.cover.src} alt="" loading="eager" decoding="async" draggable={false} />
            </div>
            <div className="case-cover__frame">
              <img
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                draggable={false}
              />
            </div>
            <figcaption className="case-cover__meta container">
              <span>{project.cover.caption || `${project.title} — نمای اصلی پروژه`}</span>
              <span dir="ltr">FIG. {pad2(project.index)} — {project.titleEn}</span>
            </figcaption>
          </figure>

          <section className="case-body container" aria-label="دربارهٔ پروژه">
            <p className="case-intro" data-reveal>
              {project.intro}
            </p>

            <div className="case-cols">
              <div className="case-block" data-reveal>
                <span className="case-block__idx" dir="ltr">
                  01
                </span>
                <h2>چالش</h2>
                <p>{project.challenge}</p>
              </div>
              <div className="case-block" data-reveal>
                <span className="case-block__idx" dir="ltr">
                  02
                </span>
                <h2>رویکرد</h2>
                <ol className="case-approach">
                  {project.approach.map((step, i) => (
                    <li key={step}>
                      <span dir="ltr">{pad2(i + 1)}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="case-facts" data-reveal aria-label="مشخصات خلاصه">
              <dl>
                <div>
                  <dt>دسته‌بندی</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>شمارهٔ پرونده</dt>
                  <dd>
                    <span dir="ltr">
                      {pad2(project.index)} / {pad2(total)}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>دامنهٔ کار</dt>
                  <dd>{project.scope.join('، ')}</dd>
                </div>
                <div>
                  <dt>خروجی‌ها</dt>
                  <dd>{project.deliverables.join('، ')}</dd>
                </div>
              </dl>
            </aside>
          </section>

          <section className="case-gallery container" aria-labelledby="case-gallery-title">
            <header className="case-sec-head" data-reveal>
              <div className="sec-tag sec-tag--light">
                <span className="sec-tag__idx" dir="ltr">
                  03
                </span>
                <span className="sec-tag__line" aria-hidden="true" />
                <span>نگاه به جزئیات</span>
                <em dir="ltr">Visuals</em>
              </div>
              <h2 id="case-gallery-title">تصاویر پروژه</h2>
            </header>

            <div className="case-gallery__grid" data-count={count}>
              {project.images.map((image, i) => (
                <figure
                  className={`case-fig ${figureLayout(count, i, image.width, image.height)}`}
                  key={image.src}
                  data-reveal
                >
                  <div className="case-fig__frame">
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
                  <figcaption>
                    <span className="case-fig__num" dir="ltr">
                      {pad2(project.index)}.{i + 1}
                    </span>
                    <span>{image.caption || image.alt}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="case-notes" data-reveal>
              <span className="case-notes__label">
                <i aria-hidden="true">✦</i>
                یادداشت بصری
              </span>
              <p>{project.visualNotes}</p>
            </div>
          </section>

          <section className="case-value container" aria-label="ارزش پروژه">
            <span className="case-value__mark" aria-hidden="true">
              ”
            </span>
            <p data-reveal>{project.value}</p>
          </section>

          <section className="case-specs container" aria-labelledby="case-specs-title">
            <header className="case-sec-head" data-reveal>
              <div className="sec-tag sec-tag--light">
                <span className="sec-tag__idx" dir="ltr">
                  04
                </span>
                <span className="sec-tag__line" aria-hidden="true" />
                <span>در یک نگاه</span>
                <em dir="ltr">Specs</em>
              </div>
              <h2 id="case-specs-title">مشخصات پروژه</h2>
            </header>

            <div className="case-specs__grid" data-reveal-stagger>
              <div className="case-specs__col" data-reveal-item>
                <h3>دامنهٔ کار</h3>
                <ul className="case-tags">
                  {project.scope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="case-specs__col" data-reveal-item>
                <h3>تحویل‌دادنی‌ها</h3>
                <ul className="case-deliver">
                  {project.deliverables.map((item) => (
                    <li key={item}>
                      <i aria-hidden="true">✦</i>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="case-specs__col" data-reveal-item>
                <h3>پالت بصری</h3>
                <ul className="case-palette">
                  {[project.palette.bg, project.palette.accent, project.palette.accent2, project.palette.fg].map(
                    (color) => (
                      <li key={color}>
                        <i style={{ background: color }} aria-hidden="true" />
                        <span dir="ltr">{color.toUpperCase()}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </section>

          <nav className="case-nav container" aria-label="پروژهٔ قبلی و بعدی">
            <Link
              href={`/works/${prev.slug}/`}
              className="case-nav__card"
              style={paletteVars(prev.palette)}
              data-cursor="پروژهٔ قبلی"
            >
              <span className="case-nav__dir">
                <i aria-hidden="true">→</i> پروژهٔ قبلی
              </span>
              <strong>{prev.title}</strong>
              <em dir="ltr">{prev.titleEn}</em>
            </Link>
            <Link
              href={`/works/${next.slug}/`}
              className="case-nav__card case-nav__card--next"
              style={paletteVars(next.palette)}
              data-cursor="پروژهٔ بعدی"
            >
              <span className="case-nav__dir">
                پروژهٔ بعدی <i aria-hidden="true">←</i>
              </span>
              <strong>{next.title}</strong>
              <em dir="ltr">{next.titleEn}</em>
            </Link>
          </nav>
        </article>

        <section className="case-cta" aria-labelledby="case-cta-title">
          <div className="container case-cta__inner">
            <div data-reveal>
              <span className="sec-tag sec-tag--ink">
                <span className="sec-tag__idx" dir="ltr">
                  05
                </span>
                <span className="sec-tag__line" aria-hidden="true" />
                <span>پروژهٔ شما</span>
                <em dir="ltr">Next</em>
              </span>
              <h2 id="case-cta-title">
                پروژه‌ای شبیه این در ذهن دارید؟
                <br />
                <em>شروعش با یک پیام است.</em>
              </h2>
            </div>
            <div className="case-cta__actions" data-reveal>
              <p>
                دربارهٔ هدف، مخاطب و زمان‌بندی‌تان بگویید؛ در نخستین گفت‌وگو مسیر پیشنهادی و قدم‌های بعدی را
                روشن می‌کنیم.
              </p>
              <div className="case-cta__btns">
                <SectionLink id="contact" className="btn btn--ink" data-cursor="شروع گفت‌وگو">
                  <span>شروع گفت‌وگو</span>
                  <i aria-hidden="true">←</i>
                </SectionLink>
                <a
                  className="btn btn--outline-ink"
                  href={`${SITE.whatsapp}?text=${WHATSAPP_PREFILL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>واتساپ</span>
                  <i aria-hidden="true">←</i>
                </a>
              </div>
              <Link href="/#works" className="case-cta__back">
                <i aria-hidden="true">→</i>
                بازگشت به همهٔ نمونه‌کارها
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
