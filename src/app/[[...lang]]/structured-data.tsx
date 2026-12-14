import { LANGS, SITE_CONTACT, SITE_COPY, type Lang } from '@/data/content';
import { CONTACT_EXTRA } from '@/data/contact';
import { FAQ_COPY } from '@/data/faq';
import { HREFLANG, langUrl, SEO_COPY, SITE_URL } from '@/data/seo';

/**
 * Server-rendered schema.org graph for one language page:
 * ProfessionalService (+ OfferCatalog of services), WebSite, WebPage and FAQPage.
 * Contact details / sameAs come only from SITE_CONTACT / CONTACT_EXTRA and are omitted while empty.
 */
export function StructuredData({ lang }: { lang: Lang }) {
  const seo = SEO_COPY[lang];
  const copy = SITE_COPY[lang];
  const faq = FAQ_COPY[lang];
  const pageUrl = langUrl(lang);
  const inLanguage = HREFLANG[lang];

  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  const sameAs = [SITE_CONTACT.telegram, SITE_CONTACT.instagram, SITE_CONTACT.github, SITE_CONTACT.linkedin]
    .map((s) => s.trim())
    .filter((s) => /^https?:\/\//.test(s));
  const email = SITE_CONTACT.email.trim();
  const phone = CONTACT_EXTRA.phone.trim();
  const street = CONTACT_EXTRA.address.trim();

  const organization = {
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: 'NEXVULT',
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.svg` },
    image: `${SITE_URL}/og/${lang}`,
    description: seo.orgDescription,
    address: {
      '@type': 'PostalAddress',
      ...(street ? { streetAddress: street } : {}),
      addressLocality: seo.locality,
      addressCountry: 'UZ',
    },
    areaServed: { '@type': 'Country', name: seo.areaServed },
    knowsLanguage: LANGS.map((l) => HREFLANG[l]),
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: seo.catalogName,
      itemListElement: copy.servicesSection.items.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.shortDesc,
          provider: { '@id': orgId },
          areaServed: { '@type': 'Country', name: seo.areaServed },
        },
      })),
    },
  };

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${SITE_URL}/`,
    name: 'NEXVULT',
    inLanguage: LANGS.map((l) => HREFLANG[l]),
    publisher: { '@id': orgId },
  };

  const webpage = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: seo.title,
    description: seo.description,
    inLanguage,
    isPartOf: { '@id': websiteId },
    about: { '@id': orgId },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}/og/${lang}` },
  };

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage,
    isPartOf: { '@id': `${pageUrl}#webpage` },
    mainEntity: faq.items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };

  const graph = { '@context': 'https://schema.org', '@graph': [organization, website, webpage, faqPage] };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}
