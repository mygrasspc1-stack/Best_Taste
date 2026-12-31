import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/lib/projects';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

const UPDATED = new Date('2026-12-31T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...PROJECTS.map((project) => ({
      url: `${SITE.url}/works/${project.slug}/`,
      lastModified: UPDATED,
      changeFrequency: 'yearly' as const,
      priority: project.featured ? 0.8 : 0.6,
    })),
  ];
}
