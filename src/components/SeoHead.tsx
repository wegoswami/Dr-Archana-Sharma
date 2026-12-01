import { useEffect } from 'react';
import { CLINIC_CONFIG } from '../config/clinic';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  articleSchema?: {
    headline: string;
    description: string;
    author: string;
    image?: string;
    url: string;
  };
  faqSchema?: { question: string; answer: string }[];
  includeDentistSchema?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  noindex = false,
  ogType = 'website',
  breadcrumbs,
  articleSchema,
  faqSchema,
  includeDentistSchema = false,
}: SeoHeadProps) {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${CLINIC_CONFIG.domain}${normalizedPath}`;

    const ogImage = `${CLINIC_CONFIG.domain}${
      articleSchema?.image || '/src/assets/clinic/branch1_naraina_vihar_glass_entrance_reception.jpg'
    }`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:site_name', CLINIC_CONFIG.clinicName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    if (CLINIC_CONFIG.analytics.gscVerification) {
      upsertMeta('name', 'google-site-verification', CLINIC_CONFIG.analytics.gscVerification);
    }

    let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    // Structured data built strictly from verified clinic details (zero fabricated ratings/reviews)
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        '@id': `${CLINIC_CONFIG.domain}/#website`,
        url: `${CLINIC_CONFIG.domain}/`,
        name: CLINIC_CONFIG.clinicName,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${CLINIC_CONFIG.domain}/#website` },
      },
    ];

    if (includeDentistSchema) {
      const dentistNode: Record<string, unknown> = {
        '@type': ['Dentist', 'LocalBusiness'],
        '@id': `${CLINIC_CONFIG.domain}/#dentist`,
        name: CLINIC_CONFIG.clinicName,
        url: `${CLINIC_CONFIG.domain}/`,
        telephone: CLINIC_CONFIG.contact.phone,
        email: CLINIC_CONFIG.contact.email,
        medicalSpecialty: 'Dentistry',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'A-17 B2, Shindi Colony, Naraina Vihar, Naraina',
          addressLocality: 'New Delhi',
          addressRegion: 'Delhi',
          postalCode: '110028',
          addressCountry: 'IN',
        },
        department: [
          {
            '@type': 'Dentist',
            name: CLINIC_CONFIG.branches[1].name,
            telephone: CLINIC_CONFIG.contact.phone,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'WZ-435 A, Naraina',
              addressLocality: 'New Delhi',
              addressRegion: 'Delhi',
              postalCode: '110028',
              addressCountry: 'IN',
            },
          },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '10:00',
            closes: '14:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '16:00',
            closes: '20:00',
          },
        ],
        areaServed: [
          { '@type': 'Place', name: 'Naraina Vihar, New Delhi' },
          { '@type': 'Place', name: 'Naraina, New Delhi' },
        ],
      };

      if (CLINIC_CONFIG.branches[0].googleMapsUrl) {
        dentistNode.hasMap = CLINIC_CONFIG.branches[0].googleMapsUrl;
      }

      graph.push(dentistNode);
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${CLINIC_CONFIG.domain}${item.path}`,
        })),
      });
    }

    if (articleSchema) {
      graph.push({
        '@type': 'Article',
        headline: articleSchema.headline,
        description: articleSchema.description,
        author: {
          '@type': 'Person',
          name: articleSchema.author,
        },
        mainEntityOfPage: articleSchema.url,
        ...(articleSchema.image ? { image: `${CLINIC_CONFIG.domain}${articleSchema.image}` } : {}),
      });
    }

    if (faqSchema && faqSchema.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqSchema.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    const scriptId = 'clinic-structured-data';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [
    title,
    description,
    canonicalPath,
    noindex,
    ogType,
    breadcrumbs,
    articleSchema,
    faqSchema,
    includeDentistSchema,
  ]);

  return null;
}
