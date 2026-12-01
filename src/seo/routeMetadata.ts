import { BLOG_ARTICLES } from '../data/blog';
import { CLINIC_PHOTOS } from '../data/clinicPhotos';
import { HOMEPAGE_FAQS } from '../data/faqs';
import { TREATMENTS } from '../data/treatments';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImagePath: string;
  noindex?: boolean;
  found: boolean;
  structuredData: Record<string, unknown>;
}

const CLINIC_NAME = 'Dr. Archana Sharma – Naraina Dental Centre';
const DOCTOR_NAME = 'Dr. Archana Sharma';
const PHONE = '+91-9811759289';
const EMAIL = 'drarchanasharma24@gmail.com';
const PRIMARY_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'A-17 B2, Shindi Colony, Naraina Vihar, Naraina',
  addressLocality: 'New Delhi',
  addressRegion: 'Delhi',
  postalCode: '110028',
  addressCountry: 'IN',
};
const SECOND_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'WZ-435 A, Naraina',
  addressLocality: 'New Delhi',
  addressRegion: 'Delhi',
  postalCode: '110028',
  addressCountry: 'IN',
};
const PRIMARY_MAPS_URL =
  'https://www.google.com/maps/dir//Shri+Institute+Of+Information+Technology,+A+17+Basement+Naraina+vihar+main+road,+Goswami+Girdhari+Lal+Marg,+Block+A,+Naraina+Vihar,+Naraina,+New+Delhi,+Delhi+110028/@28.6316204,77.1382926,14z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x390d033009543713:0x2d8e5262b562d5a0!2m2!1d77.1359465!2d28.6266978?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D';

function buildDentistEntity(siteDomain: string) {
  return {
    '@type': ['Dentist', 'LocalBusiness'],
    '@id': `${siteDomain}/#dentist`,
    name: CLINIC_NAME,
    url: `${siteDomain}/`,
    image: `${siteDomain}${CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc}`,
    telephone: PHONE,
    email: EMAIL,
    medicalSpecialty: 'Dentistry',
    description:
      'Dental clinic established in 2001 and led by Dr. Archana Sharma (B.D.S., Dental Surgeon, DCI Reg. No. A 317, 25+ years experience) serving Naraina Vihar and Naraina, New Delhi.',
    foundingDate: '2001',
    address: PRIMARY_ADDRESS,
    hasMap: PRIMARY_MAPS_URL,
    department: [
      {
        '@type': 'Dentist',
        name: 'Naraina Dental Center — Dr. Archana Sharma (Branch 2)',
        telephone: PHONE,
        address: SECOND_ADDRESS,
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '14:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '16:00',
        closes: '20:00',
      },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Naraina Vihar, New Delhi' },
      { '@type': 'Place', name: 'Naraina, New Delhi' },
    ],
    availableService: TREATMENTS.map((item) => ({
      '@type': 'MedicalProcedure',
      name: item.name,
      url: `${siteDomain}/dental-treatments/${item.slug}/`,
    })),
  };
}

function buildDoctorEntity(siteDomain: string) {
  return {
    '@type': 'Person',
    '@id': `${siteDomain}/#doctor`,
    name: DOCTOR_NAME,
    honorificSuffix: 'B.D.S.',
    jobTitle: 'Dental Surgeon (DCI Certified, Reg. No. A 317)',
    description:
      'Dr. Archana Sharma (B.D.S., DCI Reg. No. A 317) is a Dental Surgeon established since 2001 with over 25 years of clinical experience at Naraina Dental Centre in Naraina Vihar and Naraina, New Delhi.',
    image: `${siteDomain}${CLINIC_PHOTOS.doctorExcellencePortrait.jpgSrc}`,
    worksFor: { '@id': `${siteDomain}/#dentist` },
  };
}

function normalizePath(rawUrlPath: string): string {
  const clean = rawUrlPath.split('?')[0].split('#')[0] || '/';
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function resolveRouteSeo(rawPath: string, siteDomain: string): RouteSeoMeta {
  const domain = siteDomain.replace(/\/+$/, '');
  const path = normalizePath(rawPath);

  const buildGraph = (
    canonicalPath: string,
    title: string,
    description: string,
    extraNodes: Record<string, unknown>[] = [],
    breadcrumbs?: Array<{ name: string; path: string }>,
    includeClinicEntities = false,
  ): Record<string, unknown> => {
    const canonicalUrl = `${domain}${canonicalPath}`;
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        '@id': `${domain}/#website`,
        url: `${domain}/`,
        name: CLINIC_NAME,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${domain}/#website` },
      },
    ];

    if (includeClinicEntities) {
      graph.push(buildDentistEntity(domain), buildDoctorEntity(domain));
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${domain}${b.path}`,
        })),
      });
    }

    graph.push(...extraNodes);

    return {
      '@context': 'https://schema.org',
      '@graph': graph,
    };
  };

  if (path === '/') {
    const title = 'Dr. Archana Sharma | Dentist in Naraina Vihar, New Delhi';
    const description =
      'Visit Dr. Archana Sharma – Naraina Dental Centre (25+ years experience) in Naraina Vihar & Naraina, New Delhi for trusted family dental care. Book today.';
    return {
      title,
      description,
      canonicalPath: '/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/',
        title,
        description,
        [
          {
            '@type': 'FAQPage',
            mainEntity: HOMEPAGE_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
        undefined,
        true,
      ),
    };
  }

  if (path === '/about/') {
    const title = 'About Dr. Archana Sharma | Dental Surgeon, Naraina Vihar';
    const description =
      'Meet Dr. Archana Sharma, Dental Surgeon with 25+ years of clinical experience at Naraina Dental Centre across two accessible branches in Naraina, New Delhi.';
    return {
      title,
      description,
      canonicalPath: '/about/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.doctorExcellencePortrait.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/about/',
        title,
        description,
        [],
        [
          { name: 'Home', path: '/' },
          { name: 'About Doctor', path: '/about/' },
        ],
        true,
      ),
    };
  }

  if (path === '/dental-treatments/') {
    const title = 'Dental Treatments in Naraina Vihar | Dr. Archana Sharma';
    const description =
      "Explore 10 dental treatments at Naraina Dental Centre: root canal, implants, teeth whitening, braces, crowns, scaling, extractions & children's dental care.";
    return {
      title,
      description,
      canonicalPath: '/dental-treatments/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1TreatmentOperatory.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/dental-treatments/',
        title,
        description,
        [
          {
            '@type': 'ItemList',
            name: 'Dental Treatments at Naraina Dental Centre',
            itemListElement: TREATMENTS.map((t, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: t.name,
              url: `${domain}/dental-treatments/${t.slug}/`,
            })),
          },
        ],
        [
          { name: 'Home', path: '/' },
          { name: 'Dental Treatments', path: '/dental-treatments/' },
        ],
        true,
      ),
    };
  }

  if (path.startsWith('/dental-treatments/')) {
    const slug = path.replace('/dental-treatments/', '').replace(/\/+$/, '');
    const treatment = TREATMENTS.find((t) => t.slug === slug);
    if (treatment) {
      return {
        title: treatment.seoTitle,
        description: treatment.seoDescription,
        canonicalPath: `/dental-treatments/${treatment.slug}/`,
        ogType: 'website',
        ogImagePath: CLINIC_PHOTOS.branch1TreatmentOperatory.jpgSrc,
        found: true,
        structuredData: buildGraph(
          `/dental-treatments/${treatment.slug}/`,
          treatment.seoTitle,
          treatment.seoDescription,
          [
            {
              '@type': 'MedicalProcedure',
              name: treatment.name,
              description: treatment.introduction,
              procedureType: 'Dental Procedure',
              provider: { '@id': `${domain}/#dentist` },
            },
            {
              '@type': 'FAQPage',
              mainEntity: treatment.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ],
          [
            { name: 'Home', path: '/' },
            { name: 'Treatments', path: '/dental-treatments/' },
            { name: treatment.name, path: `/dental-treatments/${treatment.slug}/` },
          ],
          true,
        ),
      };
    }
  }

  if (path === '/facilities/') {
    const title = 'Dental Clinic Facilities in Naraina | Naraina Dental Centre';
    const description =
      'Tour the authentic dental operatories, consultation cabin, and clinical chairs at Dr. Archana Sharma – Naraina Dental Centre in Naraina Vihar, New Delhi.';
    return {
      title,
      description,
      canonicalPath: '/facilities/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.treatmentChair3.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/facilities/',
        title,
        description,
        [],
        [
          { name: 'Home', path: '/' },
          { name: 'Facilities', path: '/facilities/' },
        ],
        true,
      ),
    };
  }

  if (path === '/gallery/') {
    const title = 'Clinic Photo Gallery | Dr. Archana Sharma, Naraina Vihar';
    const description =
      'Browse genuine photographs of Dr. Archana Sharma – Naraina Dental Centre operatories, consultation room, and clinic spaces in Naraina Vihar, New Delhi.';
    return {
      title,
      description,
      canonicalPath: '/gallery/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1WaitingLounge.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/gallery/',
        title,
        description,
        [],
        [
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery/' },
        ],
      ),
    };
  }

  if (path === '/reviews/') {
    const title = 'Patient Reviews | Dr. Archana Sharma Naraina Dental Centre';
    const description =
      'Check patient rating summary (4.9 stars, 62 clinic-recorded reviews) and verified Google location details for Dr. Archana Sharma in Naraina Vihar, Delhi.';
    return {
      title,
      description,
      canonicalPath: '/reviews/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/reviews/',
        title,
        description,
        [],
        [
          { name: 'Home', path: '/' },
          { name: 'Patient Reviews', path: '/reviews/' },
        ],
        true,
      ),
    };
  }

  if (path === '/blog/') {
    const title = 'Dental Care Tips & Oral Health Blog | Dr. Archana Sharma';
    const description =
      'Read practical oral hygiene guides, root canal preparation tips, and children dental care articles by Dr. Archana Sharma at Naraina Dental Centre, Delhi.';
    return {
      title,
      description,
      canonicalPath: '/blog/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/blog/',
        title,
        description,
        [],
        [
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog/' },
        ],
      ),
    };
  }

  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '').replace(/\/+$/, '');
    const article = BLOG_ARTICLES.find((b) => b.slug === slug);
    if (article) {
      return {
        title: article.seoTitle,
        description: article.metaDescription,
        canonicalPath: `/blog/${article.slug}/`,
        ogType: 'article',
        ogImagePath: article.featuredImage,
        found: true,
        structuredData: buildGraph(
          `/blog/${article.slug}/`,
          article.seoTitle,
          article.metaDescription,
          [
            {
              '@type': 'Article',
              headline: article.title,
              description: article.metaDescription,
              author: { '@type': 'Person', name: DOCTOR_NAME },
              publisher: { '@id': `${domain}/#dentist` },
              image: `${domain}${article.featuredImage}`,
              mainEntityOfPage: `${domain}/blog/${article.slug}/`,
            },
            ...(article.faqs.length > 0
              ? [
                  {
                    '@type': 'FAQPage',
                    mainEntity: article.faqs.map((f) => ({
                      '@type': 'Question',
                      name: f.question,
                      acceptedAnswer: { '@type': 'Answer', text: f.answer },
                    })),
                  },
                ]
              : []),
          ],
          [
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog/' },
            { name: article.title, path: `/blog/${article.slug}/` },
          ],
        ),
      };
    }
  }

  if (path === '/appointment/') {
    const title = 'Book Dental Appointment | Dr. Archana Sharma, Naraina';
    const description =
      'Book a dental consultation with Dr. Archana Sharma in Naraina Vihar or Naraina, New Delhi. Call +91-9811759289 or send your appointment via WhatsApp.';
    return {
      title,
      description,
      canonicalPath: '/appointment/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1ConsultationCabin.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/appointment/',
        title,
        description,
        [],
        [
          { name: 'Home', path: '/' },
          { name: 'Book Appointment', path: '/appointment/' },
        ],
        true,
      ),
    };
  }

  if (path === '/contact/') {
    const title = 'Contact Naraina Dental Centre | Dr. Archana Sharma, Delhi';
    const description =
      'Contact Dr. Archana Sharma across Naraina Vihar (A-17 B2) & Naraina (WZ-435 A). Open Mon–Sat 10 AM–2 PM & 4–8 PM (Sun Closed). Call +91-9811759289.';
    return {
      title,
      description,
      canonicalPath: '/contact/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc,
      found: true,
      structuredData: buildGraph(
        '/contact/',
        title,
        description,
        [],
        [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact/' },
        ],
        true,
      ),
    };
  }

  if (path === '/privacy-policy/') {
    const title = 'Privacy Policy | Dr. Archana Sharma – Naraina Dental';
    const description =
      'Read the privacy policy for Dr. Archana Sharma – Naraina Dental Centre explaining how patient appointment enquiries and contact details are handled safely.';
    return {
      title,
      description,
      canonicalPath: '/privacy-policy/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc,
      found: true,
      structuredData: buildGraph('/privacy-policy/', title, description, [], [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy/' },
      ]),
    };
  }

  if (path === '/terms-and-conditions/') {
    const title = 'Terms & Conditions | Dr. Archana Sharma – Naraina Dental';
    const description =
      'Review the website terms of use, educational dental content disclaimer, and appointment enquiry guidelines for Dr. Archana Sharma – Naraina Dental Centre.';
    return {
      title,
      description,
      canonicalPath: '/terms-and-conditions/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc,
      found: true,
      structuredData: buildGraph('/terms-and-conditions/', title, description, [], [
        { name: 'Home', path: '/' },
        { name: 'Terms & Conditions', path: '/terms-and-conditions/' },
      ]),
    };
  }

  // Unknown route -> 404 + noindex
  const notFoundTitle = 'Page Not Found (404) | Dr. Archana Sharma Dental Centre';
  const notFoundDescription =
    'The page you requested could not be found on Dr. Archana Sharma – Naraina Dental Centre. Visit our homepage, dental treatments, or appointment page.';
  return {
    title: notFoundTitle,
    description: notFoundDescription,
    canonicalPath: path,
    ogType: 'website',
    ogImagePath: CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc,
    noindex: true,
    found: false,
    structuredData: buildGraph(path, notFoundTitle, notFoundDescription),
  };
}
