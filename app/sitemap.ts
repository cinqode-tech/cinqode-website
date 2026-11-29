import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { services } from '@/lib/services-data';
import { caseStudies } from '@/lib/work-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page('', 1, 'weekly'),
    page('/services', 0.9, 'weekly'),
    ...services.map((service) => page(`/services/${service.slug}`, 0.8)),
    page('/work', 0.7),
    // Sample case studies stay out of search until they are replaced with real projects.
    ...caseStudies.filter((study) => !study.sample).map((study) => page(`/work/${study.slug}`, 0.7)),
    page('/about', 0.6),
    page('/contact', 0.6),
  ];
}
