import { BlogArticle, BlogCategory } from '../types/clinic';
import { CLINIC_PHOTOS } from './clinicPhotos';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Dental Care Tips',
  'Oral Hygiene',
  'Preventive Dentistry',
  "Children's Dental Care",
  'Common Dental Problems',
  'Dental Treatment Guides',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'importance-of-regular-dental-checkups',
    slug: 'importance-of-regular-dental-checkups',
    title: 'Importance of Regular Dental Checkups',
    category: 'Preventive Dentistry',
    seoTitle: 'Importance of Regular Dental Checkups | Dr. Archana Sharma, Naraina Vihar',
    metaDescription:
      'Learn why routine dental examinations help detect early tooth decay, support gum health, and simplify long-term oral care.',
    author: 'Dr. Archana Sharma (Editorial Draft)',
    publishedDate: 'Draft — Pending Clinic Review',
    isDraft: true,
    readTime: '4 min read',
    excerpt:
      'Routine dental examinations help spot small changes in enamel and gums before they develop into uncomfortable emergencies.',
    featuredImage: CLINIC_PHOTOS.cabinConsultation.jpgSrc,
    featuredImageWebp: CLINIC_PHOTOS.cabinConsultation.webpSrc,
    featuredImageWidth: CLINIC_PHOTOS.cabinConsultation.width,
    featuredImageHeight: CLINIC_PHOTOS.cabinConsultation.height,
    featuredImageFit: CLINIC_PHOTOS.cabinConsultation.fitMode,
    featuredImageAlt: CLINIC_PHOTOS.cabinConsultation.alt,
    sections: [
      {
        heading: 'Early Detection Saves Natural Tooth Structure',
        paragraphs: [
          'Many common dental issues, including early enamel demineralisation and mild gum inflammation, develop gradually without noticeable pain. Waiting until a tooth hurts often means a concern has already reached deeper tooth layers.',
          'During a routine dental checkup, a dentist examines tooth surfaces, existing fillings, and gum margins systematically so small changes can be addressed early.',
        ],
      },
      {
        heading: 'Supporting Gum Health and Oral Comfort',
        paragraphs: [
          'Even thorough daily brushing can miss tight spaces between teeth or behind molars where plaque mineralises into tartar. Checkups allow timely professional cleaning recommendations and tailored oral hygiene guidance.',
        ],
      },
      {
        heading: 'What to Expect at a Checkup Visit',
        paragraphs: [
          'A preventive visit typically begins with discussing your medical history and any sensitivity, followed by a visual examination and clear guidance on maintaining healthy teeth at home.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I visit a dentist even if my teeth do not hurt?',
        answer:
          'Yes. Routine checkups are designed to identify early concerns while they are still comfortable and straightforward to manage.',
      },
      {
        question: 'How long does a standard dental checkup usually take?',
        answer:
          'A routine consultation often takes around 20 to 30 minutes, depending on whether additional imaging or cleaning is planned.',
      },
    ],
    relatedSlugs: ['how-to-maintain-good-oral-hygiene', 'why-professional-dental-cleaning-matters'],
  },
  {
    id: 'how-to-maintain-good-oral-hygiene',
    slug: 'how-to-maintain-good-oral-hygiene',
    title: 'How to Maintain Good Oral Hygiene',
    category: 'Oral Hygiene',
    seoTitle: 'How to Maintain Good Oral Hygiene | Dr. Archana Sharma',
    metaDescription:
      'Practical daily brushing, flossing, and dietary habits to protect tooth enamel and keep gums healthy.',
    author: 'Dr. Archana Sharma (Editorial Draft)',
    publishedDate: 'Draft — Pending Clinic Review',
    isDraft: true,
    readTime: '5 min read',
    excerpt:
      'Consistent daily brushing technique, interdental cleaning, and mindful snacking form the foundation of healthy teeth and gums.',
    featuredImage: CLINIC_PHOTOS.carePhilosophy.jpgSrc,
    featuredImageWebp: CLINIC_PHOTOS.carePhilosophy.webpSrc,
    featuredImageWidth: CLINIC_PHOTOS.carePhilosophy.width,
    featuredImageHeight: CLINIC_PHOTOS.carePhilosophy.height,
    featuredImageFit: CLINIC_PHOTOS.carePhilosophy.fitMode,
    featuredImageAlt: CLINIC_PHOTOS.carePhilosophy.alt,
    sections: [
      {
        heading: 'Gentle, Thorough Brushing Twice a Day',
        paragraphs: [
          'Using a soft-bristled toothbrush angled gently towards the gumline helps clear plaque without wearing away enamel or irritating gums. Two full minutes morning and night allows every tooth surface to be cleaned calmly.',
        ],
      },
      {
        heading: 'Do Not Forget Between the Teeth',
        paragraphs: [
          'Toothbrush bristles cannot reach the tight contact areas between neighbouring teeth. Daily dental floss or appropriately sized interdental brushes remove trapped food particles and plaque biofilm from these zones.',
        ],
      },
      {
        heading: 'Everyday Habits That Protect Enamel',
        paragraphs: [
          'Rinsing with plain water after sugary or acidic snacks, staying hydrated, and replacing worn toothbrushes every three months all support steady oral health.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a hard-bristled toothbrush better for removing stains?',
        answer:
          'No. Soft bristles paired with gentle technique clean effectively while protecting tooth enamel and gum tissue from abrasion.',
      },
      {
        question: 'When should a toothbrush be replaced?',
        answer:
          'Replace your toothbrush roughly every 3 months, or sooner if the bristles begin to fray outward.',
      },
    ],
    relatedSlugs: ['importance-of-regular-dental-checkups', 'why-professional-dental-cleaning-matters'],
  },
  {
    id: 'common-causes-of-tooth-pain',
    slug: 'common-causes-of-tooth-pain',
    title: 'Common Causes of Tooth Pain',
    category: 'Common Dental Problems',
    seoTitle: 'Common Causes of Tooth Pain | Dr. Archana Sharma, New Delhi',
    metaDescription:
      'Explore why toothache or sensitivity happens—from cavities and cracked enamel to gum irritation—and when to book a dental checkup.',
    author: 'Dr. Archana Sharma (Editorial Draft)',
    publishedDate: 'Draft — Pending Clinic Review',
    isDraft: true,
    readTime: '4 min read',
    excerpt:
      'Understanding why teeth become sensitive or painful helps you describe your symptoms clearly during a dental examination.',
    featuredImage: CLINIC_PHOTOS.treatmentChair3.jpgSrc,
    featuredImageWebp: CLINIC_PHOTOS.treatmentChair3.webpSrc,
    featuredImageWidth: CLINIC_PHOTOS.treatmentChair3.width,
    featuredImageHeight: CLINIC_PHOTOS.treatmentChair3.height,
    featuredImageFit: CLINIC_PHOTOS.treatmentChair3.fitMode,
    featuredImageAlt: CLINIC_PHOTOS.treatmentChair3.alt,
    sections: [
      {
        heading: 'Tooth Decay and Exposed Dentine',
        paragraphs: [
          'When tooth decay penetrates the outer enamel layer into the underlying dentine, cold drinks or sweet foods can trigger sharp, brief sensitivity. Addressing cavities early helps keep treatment conservative.',
        ],
      },
      {
        heading: 'Cracked Enamel, Worn Fillings, or Clenching',
        paragraphs: [
          'Hairline tooth fractures, ageing fillings, or unconscious nighttime teeth grinding can cause discomfort when biting down.',
        ],
      },
      {
        heading: 'Gum Inflammation or Erupting Wisdom Teeth',
        paragraphs: [
          'Sometimes pain felt near a tooth originates in irritated gum pockets or partially erupted wisdom teeth trapping food debris. An in-person dental assessment identifies the exact source.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can tooth pain go away on its own?',
        answer:
          'Temporary sensitivity from minor irritation may settle, but persistent toothache or swelling should always be evaluated by a dentist rather than ignored.',
      },
    ],
    relatedSlugs: ['what-to-know-before-a-root-canal-treatment', 'importance-of-regular-dental-checkups'],
  },
  {
    id: 'what-to-know-before-a-root-canal-treatment',
    slug: 'what-to-know-before-a-root-canal-treatment',
    title: 'What to Know Before a Root Canal Treatment',
    category: 'Dental Treatment Guides',
    seoTitle: 'What to Know Before a Root Canal Treatment | Dr. Archana Sharma',
    metaDescription:
      'A clear, calm overview of why root canal treatment is recommended, what happens during the visit, and how teeth are restored afterwards.',
    author: 'Dr. Archana Sharma (Editorial Draft)',
    publishedDate: 'Draft — Pending Clinic Review',
    isDraft: true,
    readTime: '5 min read',
    excerpt:
      'Root canal care is designed to relieve deep pulp inflammation and preserve your natural tooth rather than extracting it.',
    featuredImage: CLINIC_PHOTOS.operatoryChair1.jpgSrc,
    featuredImageWebp: CLINIC_PHOTOS.operatoryChair1.webpSrc,
    featuredImageWidth: CLINIC_PHOTOS.operatoryChair1.width,
    featuredImageHeight: CLINIC_PHOTOS.operatoryChair1.height,
    featuredImageFit: CLINIC_PHOTOS.operatoryChair1.fitMode,
    featuredImageAlt: CLINIC_PHOTOS.operatoryChair1.alt,
    sections: [
      {
        heading: 'Why Root Canal Care Is Suggested',
        paragraphs: [
          'Inside every tooth lies soft pulp tissue containing nerves and blood vessels. When deep decay, trauma, or cracks allow bacteria to inflame this space, cleaning and sealing the canal system helps retain the tooth.',
        ],
      },
      {
        heading: 'Comfort During the Procedure',
        paragraphs: [
          'Modern endodontic procedures use local anaesthesia so the tooth and surrounding area remain numb. Most patients find the experience comparable to having a routine filling placed.',
        ],
      },
      {
        heading: 'Restoring Strength Afterwards',
        paragraphs: [
          'After the canals are cleaned and sealed, your dentist may discuss a protective crown, particularly on back chewing teeth, to guard against future fractures.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I eat normally before my appointment?',
        answer:
          'Having a light meal beforehand is usually helpful, unless your dentist gives specific instructions otherwise.',
      },
    ],
    relatedSlugs: ['common-causes-of-tooth-pain', 'importance-of-regular-dental-checkups'],
  },
  {
    id: 'daily-dental-care-tips-for-children',
    slug: 'daily-dental-care-tips-for-children',
    title: 'Daily Dental Care Tips for Children',
    category: "Children's Dental Care",
    seoTitle: "Daily Dental Care Tips for Children | Dr. Archana Sharma",
    metaDescription:
      'Helpful habits for parents to build strong brushing routines, protect baby teeth, and make dental visits calm for kids.',
    author: 'Dr. Archana Sharma (Editorial Draft)',
    publishedDate: 'Draft — Pending Clinic Review',
    isDraft: true,
    readTime: '4 min read',
    excerpt:
      'Helping children build gentle brushing habits early sets up lifelong comfort with oral care and dental visits.',
    featuredImage: CLINIC_PHOTOS.operatoryTeal2.jpgSrc,
    featuredImageWebp: CLINIC_PHOTOS.operatoryTeal2.webpSrc,
    featuredImageWidth: CLINIC_PHOTOS.operatoryTeal2.width,
    featuredImageHeight: CLINIC_PHOTOS.operatoryTeal2.height,
    featuredImageFit: CLINIC_PHOTOS.operatoryTeal2.fitMode,
    featuredImageAlt: CLINIC_PHOTOS.operatoryTeal2.alt,
    sections: [
      {
        heading: 'Start Brushing Gently With Supervision',
        paragraphs: [
          'Parents should supervise or assist brushing until a child has the coordination to clean every tooth thoroughly, typically around seven or eight years of age. Use an age-appropriate amount of toothpaste as guided by a dentist.',
        ],
      },
      {
        heading: 'Balanced Snacks and Water',
        paragraphs: [
          'Frequent sticky snacks and sweetened drinks expose young enamel to prolonged acid attacks. Encouraging plain water after meals and keeping treats with main meals helps protect growing teeth.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When should a child have their first dental checkup?',
        answer:
          'Early checkups once primary teeth begin erupting help monitor growth and let children get comfortable with the dental environment.',
      },
    ],
    relatedSlugs: ['how-to-maintain-good-oral-hygiene', 'importance-of-regular-dental-checkups'],
  },
  {
    id: 'why-professional-dental-cleaning-matters',
    slug: 'why-professional-dental-cleaning-matters',
    title: 'Why Professional Dental Cleaning Matters',
    category: 'Dental Care Tips',
    seoTitle: 'Why Professional Dental Cleaning Matters | Dr. Archana Sharma',
    metaDescription:
      'Discover how professional scaling removes hardened tartar, supports gum health, and complements daily brushing at home.',
    author: 'Dr. Archana Sharma (Editorial Draft)',
    publishedDate: 'Draft — Pending Clinic Review',
    isDraft: true,
    readTime: '4 min read',
    excerpt:
      'Even diligent brushing leaves small pockets of plaque that harden into tartar—here is how professional scaling helps.',
    featuredImage: CLINIC_PHOTOS.servicesBanner.jpgSrc,
    featuredImageWebp: CLINIC_PHOTOS.servicesBanner.webpSrc,
    featuredImageWidth: CLINIC_PHOTOS.servicesBanner.width,
    featuredImageHeight: CLINIC_PHOTOS.servicesBanner.height,
    featuredImageFit: CLINIC_PHOTOS.servicesBanner.fitMode,
    featuredImageAlt: CLINIC_PHOTOS.servicesBanner.alt,
    sections: [
      {
        heading: 'Plaque vs. Tartar (Calculus)',
        paragraphs: [
          'Soft plaque forms continuously on teeth and can be brushed away daily. However, once plaque minerals harden into tartar along the gumline, a regular toothbrush can no longer remove it.',
        ],
      },
      {
        heading: 'Protecting Gums and Supporting Bone',
        paragraphs: [
          'Tartar traps bacteria close to the gums, contributing to redness, bleeding, and gradual gum recession. Periodic ultrasonic scaling clears these deposits gently and smoothly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does professional cleaning help with bad breath?',
        answer:
          'Removing trapped plaque, calculus, and surface debris around the gumline eliminates common sources of persistent oral odour.',
      },
    ],
    relatedSlugs: ['how-to-maintain-good-oral-hygiene', 'importance-of-regular-dental-checkups'],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
