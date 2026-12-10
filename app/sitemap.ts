import type { MetadataRoute } from 'next';
import { allPaths } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().map(({ path, priority }: { path: string; priority: number }) => ({
    url: SITE_URL + path,
    changeFrequency: path === '/' ? 'weekly' : 'yearly',
    priority
  }));
}
