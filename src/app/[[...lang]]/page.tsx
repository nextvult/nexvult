import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import App from '@/App';
import { LANGS, type Lang } from '@/data/content';
import { HREFLANG, langPath, OG_LOCALE, SEO_COPY } from '@/data/seo';
import { resolveLang } from './lang';
import { StructuredData } from './structured-data';

const OG_SIZE = { width: 1200, height: 630 };

export async function generateMetadata({ params }: PageProps<'/[[...lang]]'>): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  if (!lang) return {};
  const seo = SEO_COPY[lang];
  const path = langPath(lang);
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((l) => [HREFLANG[l], langPath(l)]));
  languages['x-default'] = '/';
  const image = { url: `/og/${lang}`, ...OG_SIZE, alt: seo.ogAlt, type: 'image/png' };

  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: path, languages },
    openGraph: {
      type: 'website',
      url: path,
      siteName: 'NEXVULT',
      title: seo.title,
      description: seo.description,
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}

export default async function HomePage({ params }: PageProps<'/[[...lang]]'>) {
  const lang: Lang | null = resolveLang((await params).lang);
  if (!lang) notFound();
  return (
    <>
      <StructuredData lang={lang} />
      <App lang={lang} />
    </>
  );
}
