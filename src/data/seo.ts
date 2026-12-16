import type { Lang } from './content';

/** Uzbek is the default language and lives at the root URL; the others get a path prefix. */
export const DEFAULT_LANG: Lang = 'uz';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://nexvult.uz').replace(/\/+$/, '');

/** Route path for a language: uz -> '/', ru -> '/ru', en -> '/en'. */
export function langPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}`;
}

/** Absolute URL for a language's page (no trailing slash except the root). */
export function langUrl(lang: Lang): string {
  return lang === DEFAULT_LANG ? `${SITE_URL}/` : `${SITE_URL}/${lang}`;
}

/**
 * Date the page content last changed meaningfully (YYYY-MM-DD). Used for sitemap lastModified and
 * WebPage.dateModified, so a rebuild alone does not tell crawlers the page changed. Bump it when
 * copy, services or FAQ change.
 */
export const CONTENT_UPDATED = '2026-12-16';

/** Working hours as shown in the Contact section (Mon–Sat, 9:00–19:00), for structured data. */
export const OPENING_HOURS = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '09:00',
  closes: '19:00',
};

/** BCP 47 tags used in hreflang / inLanguage. */
export const HREFLANG: Record<Lang, string> = { uz: 'uz', ru: 'ru', en: 'en' };

export const OG_LOCALE: Record<Lang, string> = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' };

export interface SeoCopy {
  /** <title>, ≤ 60 characters */
  title: string;
  /** meta description, ≤ 155 characters */
  description: string;
  /** Short description for the organisation in structured data */
  orgDescription: string;
  ogAlt: string;
  /** Text on the generated Open Graph image */
  ogLine1: string;
  ogLine2: string;
  ogAccent: string;
  keywords: string[];
  areaServed: string;
  locality: string;
  catalogName: string;
}

export const SEO_COPY: Record<Lang, SeoCopy> = {
  uz: {
    title: 'Veb-sayt, mobil ilova va CRM yaratish — Toshkent | NEXVULT',
    description:
      'NEXVULT — Toshkentdagi IT studiya: biznes uchun veb-saytlar, mobil ilovalar va maxsus CRM tizimlarini ishlab chiqamiz. Loyihangiz haqida ariza qoldiring.',
    orgDescription:
      'Toshkentdagi IT studiya: veb-saytlar, mobil ilovalar, CRM/ERP tizimlari, UI/UX dizayn, onlayn do‘konlar va maxsus dasturlar.',
    ogAlt: 'NEXVULT — veb-saytlar, mobil ilovalar va CRM tizimlari, Toshkent',
    ogLine1: 'Veb-saytlar, mobil ilovalar',
    ogLine2: 'va',
    ogAccent: 'CRM tizimlari',
    keywords: [
      'veb-sayt yaratish',
      'sayt yaratish Toshkent',
      'mobil ilova yaratish',
      'CRM tizimi',
      'IT studiya',
      'dasturlash',
      'onlayn do‘kon yaratish',
      'UI/UX dizayn',
    ],
    areaServed: 'O‘zbekiston',
    locality: 'Toshkent',
    catalogName: 'NEXVULT xizmatlari',
  },
  ru: {
    title: 'Разработка сайтов, приложений и CRM в Ташкенте | NEXVULT',
    description:
      'NEXVULT — IT-студия в Ташкенте: разрабатываем сайты, мобильные приложения и CRM-системы для бизнеса в Узбекистане. Оставьте заявку на ваш проект.',
    orgDescription:
      'IT-студия в Ташкенте: сайты, мобильные приложения, CRM/ERP-системы, UI/UX-дизайн, интернет-магазины и индивидуальное ПО.',
    ogAlt: 'NEXVULT — разработка сайтов, мобильных приложений и CRM в Ташкенте',
    ogLine1: 'Сайты, мобильные приложения',
    ogLine2: 'и',
    ogAccent: 'CRM-системы',
    keywords: [
      'разработка сайтов Ташкент',
      'создание сайта Узбекистан',
      'разработка мобильных приложений',
      'CRM-система',
      'IT-студия Ташкент',
      'интернет-магазин под ключ',
      'UI/UX дизайн',
    ],
    areaServed: 'Узбекистан',
    locality: 'Ташкент',
    catalogName: 'Услуги NEXVULT',
  },
  en: {
    title: 'Web, Mobile App & CRM Development in Tashkent | NEXVULT',
    description:
      'NEXVULT is a Tashkent IT studio building websites, mobile apps and custom CRM systems for businesses in Uzbekistan. Tell us about your project.',
    orgDescription:
      'IT studio in Tashkent: websites, mobile apps, CRM/ERP systems, UI/UX design, online stores and custom software.',
    ogAlt: 'NEXVULT — web, mobile app and CRM development in Tashkent',
    ogLine1: 'Websites, mobile apps',
    ogLine2: 'and',
    ogAccent: 'CRM systems',
    keywords: [
      'web development Tashkent',
      'website development Uzbekistan',
      'mobile app development',
      'custom CRM development',
      'IT studio Tashkent',
      'ecommerce development',
      'UI/UX design',
    ],
    areaServed: 'Uzbekistan',
    locality: 'Tashkent',
    catalogName: 'NEXVULT services',
  },
};
