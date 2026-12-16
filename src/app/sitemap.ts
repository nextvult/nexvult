import type { MetadataRoute } from 'next';
import { LANGS } from '@/data/content';
import { CONTENT_UPDATED, HREFLANG, langUrl, SITE_URL } from '@/data/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((l) => [HREFLANG[l], langUrl(l)]));
  languages['x-default'] = `${SITE_URL}/`;
  return LANGS.map((lang) => ({
    url: langUrl(lang),
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly',
    priority: lang === 'uz' ? 1 : 0.9,
    alternates: { languages },
  }));
}
