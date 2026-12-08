/** schema.org JSON-LD builders. Read by Google, Bing and AI assistants. */
import { business, districts, SITE_URL, type Faq } from './site';

const abs = (path: string) => new URL(path, SITE_URL).href;
export const BUSINESS_ID = abs('/#isletme');

export function localBusiness() {
  const a = business.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: business.name,
    description: `${business.region} genelinde cam balkon, ısıcam, duşakabin, cam korkuluk ve cam balkon tamiri hizmeti veren cam firması.`,
    url: abs('/'),
    telephone: business.phones[0].tel,
    image: abs('/og.jpg'),
    priceRange: '₺₺',
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.district,
      addressRegion: a.city,
      ...(a.postalCode ? { postalCode: a.postalCode } : {}),
      addressCountry: a.country,
    },
    ...(business.geo
      ? { geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng } }
      : {}),
    hasMap: business.mapsUrl,
    openingHoursSpecification: business.hours.spec.map((s) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: s.days.map((d) => `https://schema.org/${dayName[d]}`),
      opens: s.opens,
      closes: s.closes,
    })),
    areaServed: districts.map((d) => ({
      '@type': 'AdministrativeArea',
      name: `${d}, İstanbul`,
    })),
    knowsLanguage: 'tr',
    ...(business.sameAs.length ? { sameAs: business.sameAs } : {}),
  };
}

const dayName: Record<string, string> = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
};

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Ana sayfa', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqPage(list: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: list.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function service(name: string, description: string, path: string, types?: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: abs(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: districts.map((d) => ({ '@type': 'AdministrativeArea', name: `${d}, İstanbul` })),
    ...(types?.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name,
            itemListElement: types.map((t) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t } })),
          },
        }
      : {}),
  };
}
