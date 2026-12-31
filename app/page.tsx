import About from '@/components/About';
import Archive from '@/components/Archive';
import Contact from '@/components/Contact';
import Faq from '@/components/Faq';
import Hero from '@/components/Hero';
import JsonLd from '@/components/JsonLd';
import Process from '@/components/Process';
import Services from '@/components/Services';
import Ticker from '@/components/Ticker';
import WorksGallery from '@/components/WorksGallery';
import { PROJECTS } from '@/lib/projects';
import { FAQS, SERVICES, SITE } from '@/lib/site';

const orgId = `${SITE.url}/#organization`;
const websiteId = `${SITE.url}/#website`;

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': orgId,
      name: SITE.name,
      alternateName: [SITE.nameEn, 'Nextwebio Studio'],
      url: `${SITE.url}/`,
      description: SITE.description,
      image: `${SITE.url}${SITE.ogImage}`,
      logo: `${SITE.url}/icon.svg`,
      telephone: SITE.phoneIntl,
      areaServed: { '@type': 'Country', name: 'Iran' },
      knowsLanguage: ['fa-IR', 'en-US'],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: SITE.phoneIntl,
          contactType: 'sales',
          availableLanguage: ['fa', 'en'],
          url: SITE.whatsapp,
        },
      ],
      makesOffer: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          provider: { '@id': orgId },
          areaServed: { '@type': 'Country', name: 'Iran' },
        },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE.url}/`,
      name: SITE.name,
      alternateName: SITE.nameEn,
      inLanguage: 'fa-IR',
      description: SITE.description,
      publisher: { '@id': orgId },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE.url}/#webpage`,
      url: `${SITE.url}/`,
      name: SITE.title,
      description: SITE.description,
      inLanguage: 'fa-IR',
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId },
      primaryImageOfPage: `${SITE.url}${SITE.ogImage}`,
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      isPartOf: { '@id': websiteId },
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE.url}/#works`,
      name: 'نمونه‌کارهای نکست‌وبیو',
      numberOfItems: PROJECTS.length,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: PROJECTS.map((project, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE.url}/works/${project.slug}/`,
        name: `${project.title} — ${project.category}`,
        description: project.summary,
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph} />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <WorksGallery />
        <Archive />
        <Services />
        <Process />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
