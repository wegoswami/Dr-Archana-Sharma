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
  'https://www.google.com/local/place/fid/0x390d032bf1b7e9bf:0x796609a713876b1a/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3DNlPYGDDZTPCnnTwp1yZf5w%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D186.75658%26pitch%3D0%26thumbfov%3D100&ik=CAISFk5sUFlHRERaVFBDbm5Ud3AxeVpmNXc%3D&vp=Da_BOkMVAAAAAA';

function buildDentistEntity(siteDomain: string) {
  return {
    '@type': ['Dentist', 'LocalBusiness'],
    '@id': `${siteDomain}/#dentist`,
    name: CLINIC_NAME,
    url: `${siteDomain}/`,
    image: `${siteDomain}${CLINIC_PHOTOS.cabinConsultation.jpgSrc}`,
    telephone: PHONE,
    email: EMAIL,
    medicalSpecialty: 'Dentistry',
    description:
      'Dental clinic led by Dr. Archana Sharma (Dental Surgeon with 25+ years of experience) serving patients across Naraina Vihar and Naraina, New Delhi.',
    address: PRIMARY_ADDRESS,
    hasMap: PRIMARY_MAPS_URL,
    department: [
      {
        '@type': 'Dentist',
        name: 'Dr. Archana Sharma – Naraina Dental Centre (Branch 2)',
        telephone: PHONE,
        address: SECOND_ADDRESS,
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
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
    jobTitle: 'Dental Surgeon',
    description:
      'Dental Surgeon with over 25 years of clinical experience serving patients at Naraina Dental Centre in Naraina Vihar and Naraina, New Delhi.',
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
    const title = 'Dr. Archana Sharma – Naraina Dental Centre | Dentist in Naraina Vihar, New Delhi';
    const description =
      'Experience compassionate dental care with Dr. Archana Sharma (Dental Surgeon, 25+ years experience) at Naraina Dental Centre in Naraina Vihar & Naraina, New Delhi.';
    return {
      title,
      description,
      canonicalPath: '/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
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
    const title = 'About Dr. Archana Sharma (Dental Surgeon, 25+ Years) | Naraina Dental Centre';
    const description =
      'Meet Dr. Archana Sharma, Dental Surgeon with 25+ years of experience at Naraina Dental Centre across Naraina Vihar and Naraina, New Delhi.';
    return {
      title,
      description,
      canonicalPath: '/about/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.doctorExcellencePortrait.jpgSrc,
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
    const title = 'Dental Treatments & Procedures | Dr. Archana Sharma, Naraina Vihar';
    const description =
      'Explore 10 dental treatments at Dr. Archana Sharma – Naraina Dental Centre including root canal, dental implants, teeth whitening, braces, crowns, and cleaning.';
    return {
      title,
      description,
      canonicalPath: '/dental-treatments/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.clinicOrangeOperatory.jpgSrc,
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
        ogImagePath: CLINIC_PHOTOS.clinicOrangeOperatory.jpgSrc,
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
    const title = 'Clinic Facilities & Operatories | Naraina Dental Centre, New Delhi';
    const description =
      'Tour the real clinical operatories, consultation cabin, dental chairs, and reception at Dr. Archana Sharma – Naraina Dental Centre in Naraina Vihar, New Delhi.';
    return {
      title,
      description,
      canonicalPath: '/facilities/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.treatmentChair3.jpgSrc,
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
    const title = 'Clinic Photo Gallery | Dr. Archana Sharma – Naraina Dental Centre';
    const description =
      'View genuine interior photographs of Dr. Archana Sharma – Naraina Dental Centre operatories, consultation cabin, and reception in Naraina, New Delhi.';
    return {
      title,
      description,
      canonicalPath: '/gallery/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.clinicReceptionCabin.jpgSrc,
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
    const title = 'Patient Reviews & Feedback | Dr. Archana Sharma – Naraina Dental Centre';
    const description =
      'View Google rating summary (4.9 stars across 62 clinic-documented reviews) and verified Google Business Profile links for Dr. Archana Sharma in Naraina Vihar.';
    return {
      title,
      description,
      canonicalPath: '/reviews/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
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
    const title = 'Oral Health Education & Dental Care Blog | Dr. Archana Sharma';
    const description =
      'Educational dental health guides on routine checkups, oral hygiene, toothache causes, root canal care, and children’s dental care from Naraina Dental Centre.';
    return {
      title,
      description,
      canonicalPath: '/blog/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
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
    const title = 'Book Dental Appointment | Dr. Archana Sharma – Naraina Dental Centre';
    const description =
      'Request an appointment with Dr. Archana Sharma at Naraina Dental Centre (Naraina Vihar & Naraina, New Delhi). Call +91-9811759289 or send your enquiry on WhatsApp.';
    return {
      title,
      description,
      canonicalPath: '/appointment/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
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
    const title = 'Contact Dr. Archana Sharma – Naraina Dental Centre | Naraina Vihar, New Delhi';
    const description =
      'Contact Dr. Archana Sharma – Naraina Dental Centre across two Naraina branches. Call +91-9811759289, WhatsApp, or email drarchanasharma24@gmail.com. Open Mon–Sat 9:30 AM – 8:00 PM.';
    return {
      title,
      description,
      canonicalPath: '/contact/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.clinicReceptionCabin.jpgSrc,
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
    const title = 'Privacy Policy | Dr. Archana Sharma – Naraina Dental Centre';
    const description =
      'Privacy notice explaining how appointment and contact enquiry details are handled at Dr. Archana Sharma – Naraina Dental Centre.';
    return {
      title,
      description,
      canonicalPath: '/privacy-policy/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
      structuredData: buildGraph('/privacy-policy/', title, description, [], [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy/' },
      ]),
    };
  }

  if (path === '/terms-and-conditions/') {
    const title = 'Terms & Conditions | Dr. Archana Sharma – Naraina Dental Centre';
    const description =
      'Website terms of use and educational dental content disclaimer for Dr. Archana Sharma – Naraina Dental Centre.';
    return {
      title,
      description,
      canonicalPath: '/terms-and-conditions/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
      structuredData: buildGraph('/terms-and-conditions/', title, description, [], [
        { name: 'Home', path: '/' },
        { name: 'Terms & Conditions', path: '/terms-and-conditions/' },
      ]),
    };
  }

  if (path === '/admin/') {
    const title = 'Clinic Admin Portal | Dr. Archana Sharma – Naraina Dental Centre';
    const description = 'Private clinic administration portal.';
    return {
      title,
      description,
      canonicalPath: '/admin/',
      ogType: 'website',
      ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
      noindex: true,
      structuredData: buildGraph('/admin/', title, description),
    };
  }

  // Fallback
  const fallbackTitle = 'Dr. Archana Sharma – Naraina Dental Centre | Naraina Vihar, New Delhi';
  const fallbackDescription =
    'Expert dental care by Dr. Archana Sharma (Dental Surgeon, 25+ years experience) at Naraina Dental Centre across Naraina Vihar & Naraina, New Delhi.';
  return {
    title: fallbackTitle,
    description: fallbackDescription,
    canonicalPath: path,
    ogType: 'website',
    ogImagePath: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
    structuredData: buildGraph(path, fallbackTitle, fallbackDescription, [], undefined, true),
  };
}
