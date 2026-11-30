import { DentalTreatment } from '../types/clinic';

export const TREATMENTS: DentalTreatment[] = [
  {
    id: 'general-dentistry',
    slug: 'general-dentistry',
    name: 'General Dentistry',
    shortDescription:
      'Routine dental examinations, oral health assessments, and preventive guidance tailored to everyday dental care.',
    iconKey: 'Stethoscope',
    publishedByClinic: false,
    introduction:
      'General dentistry focuses on routine oral health checkups, early identification of common dental concerns, and guidance on maintaining healthy teeth and gums over time.',
    whatItInvolves:
      'A typical general dentistry visit includes a visual examination of the teeth, gums, and oral tissues, discussion of any sensitivity or discomfort, and recommendations for appropriate preventive or restorative care based on clinical findings.',
    commonReasons: [
      'Routine six-monthly or annual dental checkups',
      'New tooth sensitivity to hot, cold, or sweet foods',
      'Visible spots, chipping, or wear on tooth surfaces',
      'Questions about daily brushing and flossing habits',
    ],
    processOverview: [
      {
        step: '01. Oral Health Discussion',
        detail: 'Review of dental history, current medications, and any symptoms you have noticed.',
      },
      {
        step: '02. Clinical Examination',
        detail: 'Careful visual inspection of teeth, existing restorations, gums, and bite alignment.',
      },
      {
        step: '03. Care Guidance',
        detail: 'Clear explanation of findings and discussion of suitable next steps or follow-up visits.',
      },
    ],
    faqs: [
      {
        question: 'How often should a routine dental checkup be scheduled?',
        answer:
          'Many dental professionals suggest regular checkups every six months, though the ideal interval depends on individual oral health needs confirmed during an examination.',
      },
      {
        question: 'Does a general dental checkup always require X-rays?',
        answer:
          'Not always. Diagnostic imaging is advised only when clinically helpful to evaluate areas beneath the enamel or gums.',
      },
    ],
    relatedSlugs: ['dental-cleaning', 'root-canal-treatment', 'gum-treatment'],
    seoTitle: 'General Dentistry in Naraina Vihar, New Delhi | Dr. Archana Sharma',
    seoDescription:
      'Learn about routine oral examinations and general dentistry consultations with Dr. Archana Sharma in Naraina Vihar, New Delhi.',
  },
  {
    id: 'root-canal-treatment',
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    shortDescription:
      'Educational overview of endodontic care designed to address deep tooth decay or pulp inflammation and preserve natural teeth.',
    iconKey: 'ShieldCheck',
    publishedByClinic: false,
    introduction:
      'Root canal treatment (endodontic therapy) is a restorative dental procedure intended to treat infection or inflammation inside the soft pulp tissue of a tooth while retaining the natural tooth structure.',
    whatItInvolves:
      'During root canal care, the affected pulp space is carefully accessed, cleaned, disinfected, and sealed with a biocompatible filling material after diagnostic evaluation.',
    commonReasons: [
      'Persistent or throbbing toothache, especially when chewing',
      'Lingering sensitivity to hot or cold temperatures',
      'Deep dental decay or a fractured tooth exposing inner layers',
      'Swelling or tenderness in the gum adjacent to a specific tooth',
    ],
    processOverview: [
      {
        step: '01. Clinical & Radiographic Evaluation',
        detail: 'Assessment of the tooth and surrounding bone to confirm whether endodontic care is appropriate.',
      },
      {
        step: '02. Cleaning & Shaping',
        detail: 'Under local anaesthesia for comfort, inflamed tissue is removed and the root canals are cleaned.',
      },
      {
        step: '03. Sealing & Follow-Up Restoration',
        detail: 'The canals are sealed and a protective filling or crown may be discussed to restore strength.',
      },
    ],
    faqs: [
      {
        question: 'Is a root canal consultation painful?',
        answer:
          'Clinical root canal procedures are typically performed using local anaesthesia to keep the area numb and comfortable.',
      },
      {
        question: 'How many visits does root canal treatment take?',
        answer:
          'Depending on the tooth anatomy and condition, treatment may be completed in one or more appointments as advised after examination.',
      },
    ],
    relatedSlugs: ['dental-crowns-bridges', 'general-dentistry', 'tooth-extraction'],
    seoTitle: 'Root Canal Treatment Information | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Understand what root canal treatment involves, common symptoms, and how to enquire about endodontic care in Naraina Vihar, New Delhi.',
  },
  {
    id: 'dental-implants',
    slug: 'dental-implants',
    name: 'Dental Implants',
    shortDescription:
      'Overview of biocompatible titanium or ceramic tooth-root replacements explored for single or multiple missing teeth.',
    iconKey: 'Layers',
    publishedByClinic: false,
    introduction:
      'Dental implants are medical-grade posts placed into the jawbone to serve as artificial roots supporting replacement crowns, bridges, or dentures where natural teeth are missing.',
    whatItInvolves:
      'Evaluating suitability for dental implants requires a thorough oral exam, medical history review, and bone imaging before discussing staged placement and prosthetic restoration.',
    commonReasons: [
      'Replacement of a single missing tooth without altering neighbouring teeth',
      'Support for bridges when multiple teeth are absent',
      'Improving stability for removable dentures',
      'Long-term restorative planning following tooth extraction',
    ],
    processOverview: [
      {
        step: '01. Diagnostic Assessment',
        detail: 'Evaluation of gum health, jawbone volume, and overall medical suitability.',
      },
      {
        step: '02. Implant Placement Planning',
        detail: 'Discussion of surgical steps, healing timelines, and restorative options.',
      },
      {
        step: '03. Crown Restoration',
        detail: 'Once healed and integrated, a custom prosthetic tooth is fitted onto the implant.',
      },
    ],
    faqs: [
      {
        question: 'Is everyone a candidate for dental implants?',
        answer:
          'Suitability depends on factors such as bone support, gum health, and systemic medical conditions, which are assessed during a clinical consultation.',
      },
      {
        question: 'How long does the implant process usually take?',
        answer:
          'Healing and integration timelines vary from person to person and are explained during treatment planning.',
      },
    ],
    relatedSlugs: ['dental-crowns-bridges', 'tooth-extraction', 'general-dentistry'],
    seoTitle: 'Dental Implants Overview | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Explore educational information on dental implants, evaluation steps, and appointment enquiries in Naraina Vihar, New Delhi.',
  },
  {
    id: 'teeth-whitening',
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    shortDescription:
      'Educational information on supervised stain removal and tooth shade brightening after an oral health check.',
    iconKey: 'Sun',
    publishedByClinic: false,
    introduction:
      'Teeth whitening includes professionally supervised cosmetic procedures aimed at lightening surface stains and intrinsic tooth discolouration safely.',
    whatItInvolves:
      'Before any whitening option is considered, a dentist checks for cavities, gum inflammation, or existing fillings/crowns, as whitening agents only act on natural tooth enamel.',
    commonReasons: [
      'Surface staining from tea, coffee, or dietary pigments',
      'Age-related gradual yellowing of tooth enamel',
      'Preparing for special occasions after a routine dental checkup',
      'Seeking safe alternatives to abrasive home remedies',
    ],
    processOverview: [
      {
        step: '01. Pre-Whitening Oral Check',
        detail: 'Assessment of enamel condition, gum health, and existing restorations.',
      },
      {
        step: '02. Stain Cleaning',
        detail: 'Professional scaling or polishing may be advised beforehand for even results.',
      },
      {
        step: '03. Supervised Brightening',
        detail: 'Discussion of suitable in-clinic or dentist-guided whitening protocols and aftercare.',
      },
    ],
    faqs: [
      {
        question: 'Does teeth whitening change the colour of crowns or fillings?',
        answer:
          'No. Whitening gels affect natural tooth structure only and do not lighten dental crowns, veneers, or tooth-coloured fillings.',
      },
      {
        question: 'Can teeth feel sensitive after whitening?',
        answer:
          'Temporary mild sensitivity can occur in some individuals and is discussed prior to treatment.',
      },
    ],
    relatedSlugs: ['dental-cleaning', 'general-dentistry', 'dental-crowns-bridges'],
    seoTitle: 'Teeth Whitening Information | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Learn what to expect from professionally supervised teeth whitening assessments in Naraina Vihar, New Delhi.',
  },
  {
    id: 'dental-cleaning',
    slug: 'dental-cleaning',
    name: 'Dental Cleaning and Scaling',
    shortDescription:
      'Preventive removal of hardened plaque (tartar) and surface stains to support healthy gums and fresh breath.',
    iconKey: 'Droplets',
    publishedByClinic: false,
    introduction:
      'Professional dental cleaning and scaling remove plaque biofilm and hardened calculus (tartar) from areas that regular brushing and flossing cannot reach.',
    whatItInvolves:
      'Using ultrasonic scalers and fine hand instruments, hardened deposits are gently dislodged from tooth surfaces and along the gumline, followed by polishing.',
    commonReasons: [
      'Routine preventive maintenance alongside regular checkups',
      'Visible tartar buildup behind lower front teeth or along gums',
      'Mild gum bleeding during brushing',
      'Persistent bad breath linked to plaque accumulation',
    ],
    processOverview: [
      {
        step: '01. Gum & Plaque Inspection',
        detail: 'Evaluation of gum health and identification of tartar buildup areas.',
      },
      {
        step: '02. Ultrasonic Scaling',
        detail: 'Gentle removal of calculus deposits above and around the gumline.',
      },
      {
        step: '03. Polishing & Hygiene Advice',
        detail: 'Smoothing of tooth surfaces and tailored brushing/interdental care tips.',
      },
    ],
    faqs: [
      {
        question: 'Does scaling weaken or scratch tooth enamel?',
        answer:
          'When performed properly with clinical instruments, scaling removes hardened deposits without damaging intact enamel.',
      },
      {
        question: 'Why do gums sometimes bleed slightly during cleaning?',
        answer:
          'Inflamed gums affected by plaque buildup can bleed lightly when disturbed; keeping gums clean helps reduce inflammation over time.',
      },
    ],
    relatedSlugs: ['gum-treatment', 'general-dentistry', 'teeth-whitening'],
    seoTitle: 'Dental Cleaning & Scaling | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Information on preventive dental cleaning, ultrasonic scaling, and oral hygiene checkups in Naraina Vihar, New Delhi.',
  },
  {
    id: 'braces',
    slug: 'braces',
    name: 'Braces and Orthodontics',
    shortDescription:
      'Guidance on evaluating crowded teeth, spacing, and bite alignment through fixed braces or clear aligner options.',
    iconKey: 'AlignCenter',
    publishedByClinic: false,
    introduction:
      'Orthodontic care addresses the alignment of teeth and jaws to support balanced biting function, easier oral hygiene, and harmonious dental aesthetics.',
    whatItInvolves:
      'An orthodontic evaluation reviews tooth spacing, crowding, bite relationships, and jaw growth using clinical exams, dental models, and X-rays when needed.',
    commonReasons: [
      'Crowded, overlapping, or rotated teeth',
      'Noticeable gaps between teeth',
      'Overbite, underbite, or crossbite concerns',
      'Orthodontic screening for children, teenagers, or adults',
    ],
    processOverview: [
      {
        step: '01. Alignment Assessment',
        detail: 'Detailed examination of tooth positions, facial balance, and bite contacts.',
      },
      {
        step: '02. Appliance Discussion',
        detail: 'Reviewing suitable options such as metal braces, ceramic braces, or clear aligners.',
      },
      {
        step: '03. Periodic Adjustments & Retention',
        detail: 'Regular monitoring visits followed by retainers to help maintain alignment.',
      },
    ],
    faqs: [
      {
        question: 'Can adults also enquire about braces or aligners?',
        answer:
          'Yes, orthodontic options can be explored at many ages provided teeth and supporting gums are healthy.',
      },
      {
        question: 'Are retainers needed after orthodontic treatment?',
        answer:
          'Yes, retainers are generally recommended after active tooth movement to help keep teeth in their new positions.',
      },
    ],
    relatedSlugs: ['childrens-dentistry', 'general-dentistry', 'dental-cleaning'],
    seoTitle: 'Braces & Orthodontics Overview | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Learn about orthodontic consultations, braces, and bite alignment evaluations in Naraina Vihar, New Delhi.',
  },
  {
    id: 'dental-crowns-bridges',
    slug: 'dental-crowns-bridges',
    name: 'Dental Crowns and Bridges',
    shortDescription:
      'Restorative caps and fixed bridges used to protect weakened teeth or span gaps left by missing teeth.',
    iconKey: 'Crown',
    publishedByClinic: false,
    introduction:
      'Dental crowns and bridges are custom-fabricated fixed restorations designed to reinforce damaged teeth or replace one or more missing teeth.',
    whatItInvolves:
      'A crown covers a compromised tooth like a protective cap, whereas a bridge uses adjacent teeth or implants as supports to replace a missing tooth space.',
    commonReasons: [
      'Protecting a tooth following root canal treatment',
      'Restoring a severely fractured or heavily filled tooth',
      'Replacing one or two missing teeth with a fixed prosthesis',
      'Improving chewing comfort when a tooth structure is worn',
    ],
    processOverview: [
      {
        step: '01. Tooth Evaluation & Preparation',
        detail: 'Assessing tooth structure and preparing the surface to receive a custom restoration.',
      },
      {
        step: '02. Impressions / Digital Scan',
        detail: 'Capturing accurate measurements and selecting a natural shade match.',
      },
      {
        step: '03. Fitting & Bite Check',
        detail: 'Checking comfort, margins, and bite balance before securing the final restoration.',
      },
    ],
    faqs: [
      {
        question: 'What materials are commonly used for dental crowns?',
        answer:
          'Materials vary depending on tooth location and clinical needs and may include all-ceramic, zirconia, or porcelain-fused-to-metal options.',
      },
      {
        question: 'How should crowns and bridges be cleaned daily?',
        answer:
          'Regular brushing, flossing around margins, and using interdental brushes or floss threaders under bridges help protect supporting teeth.',
      },
    ],
    relatedSlugs: ['root-canal-treatment', 'dental-implants', 'general-dentistry'],
    seoTitle: 'Dental Crowns & Bridges | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Educational guide to dental crowns and fixed bridges for damaged or missing teeth in Naraina Vihar, New Delhi.',
  },
  {
    id: 'tooth-extraction',
    slug: 'tooth-extraction',
    name: 'Tooth Extraction',
    shortDescription:
      'Careful evaluation and gentle removal of non-restorable, severely decayed, or impacted teeth when clinically necessary.',
    iconKey: 'Activity',
    publishedByClinic: false,
    introduction:
      'Tooth extraction is considered when a tooth cannot be predictably restored due to extensive decay, severe periodontal loss, fracture, or problematic impaction such as wisdom teeth.',
    whatItInvolves:
      'Before recommending removal, a dentist evaluates X-rays and medical history to explore whether the tooth can be saved or if extraction is the safest option.',
    commonReasons: [
      'Impacted or partially erupted wisdom teeth causing discomfort',
      'Teeth fractured below the gumline or beyond restoration',
      'Severe mobility caused by advanced gum disease',
      'Space creation when specifically advised in orthodontic plans',
    ],
    processOverview: [
      {
        step: '01. Clinical & X-Ray Review',
        detail: 'Evaluating root shape, surrounding bone, and medical history.',
      },
      {
        step: '02. Comfortable Removal',
        detail: 'Using effective local anaesthesia to gently loosen and remove the tooth.',
      },
      {
        step: '03. Recovery Instructions',
        detail: 'Clear post-visit guidance on gauze pressure, soft foods, and oral hygiene.',
      },
    ],
    faqs: [
      {
        question: 'When is a tooth extraction recommended instead of a filling or root canal?',
        answer:
          'Extraction is generally advised only when remaining tooth structure or bone support is insufficient for a lasting restoration.',
      },
      {
        question: 'Can a missing extracted tooth be replaced later?',
        answer:
          'Yes, replacement options such as implants, bridges, or partial dentures can be discussed depending on which tooth was removed.',
      },
    ],
    relatedSlugs: ['dental-implants', 'dental-crowns-bridges', 'root-canal-treatment'],
    seoTitle: 'Tooth Extraction Information | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Understand when tooth extraction may be advised and how to enquire about consultations in Naraina Vihar, New Delhi.',
  },
  {
    id: 'childrens-dentistry',
    slug: 'childrens-dentistry',
    name: "Children's Dentistry",
    shortDescription:
      'Calm, age-appropriate oral checkups, cavity prevention, and habit guidance for growing smiles.',
    iconKey: 'Smile',
    publishedByClinic: false,
    introduction:
      "Children's dentistry focuses on helping young patients feel comfortable at the dental clinic while monitoring developing baby and permanent teeth.",
    whatItInvolves:
      'Visits centre on gentle examinations, cavity prevention, fluoride or sealant discussions where appropriate, and practical brushing tips for parents and children.',
    commonReasons: [
      'First dental checkup and routine growth monitoring',
      'Checking baby teeth for early decay or sensitivity',
      'Guidance on thumb-sucking, mouth-breathing, or brushing habits',
      'Monitoring the eruption of permanent teeth and spacing',
    ],
    processOverview: [
      {
        step: '01. Friendly Introduction',
        detail: 'Unrushed welcome so children feel safe and curious rather than anxious.',
      },
      {
        step: '02. Gentle Tooth & Gum Check',
        detail: 'Assessing tooth eruption, enamel health, and bite development.',
      },
      {
        step: '03. Parent & Child Guidance',
        detail: 'Practical advice on brushing supervision, diet habits, and follow-up visits.',
      },
    ],
    faqs: [
      {
        question: 'Why do baby teeth need checkups if they eventually fall out?',
        answer:
          'Healthy primary teeth help children chew comfortably, speak clearly, and hold proper space for permanent teeth underneath.',
      },
      {
        question: 'How can parents prepare a child for their first visit?',
        answer:
          'Speaking positively about meeting the dentist to count teeth helps keep the first appointment calm and reassuring.',
      },
    ],
    relatedSlugs: ['general-dentistry', 'braces', 'dental-cleaning'],
    seoTitle: "Children's Dentistry in Naraina Vihar | Dr. Archana Sharma",
    seoDescription:
      "Explore gentle children's dental checkups, cavity prevention guidance, and appointment enquiries in Naraina Vihar, New Delhi.",
  },
  {
    id: 'gum-treatment',
    slug: 'gum-treatment',
    name: 'Gum Treatment',
    shortDescription:
      'Periodontal evaluation and supportive care for bleeding gums, inflammation, and gum recession.',
    iconKey: 'HeartPulse',
    publishedByClinic: false,
    introduction:
      'Gum care (periodontal care) focuses on maintaining the health of the gums and supporting bone that hold your teeth securely in place.',
    whatItInvolves:
      'Assessment involves measuring gum pocket depths, checking for bleeding or tartar below the gumline, and planning deep cleaning or supportive maintenance.',
    commonReasons: [
      'Red, swollen, or tender gums',
      'Bleeding noticed while brushing or flossing',
      'Gums pulling back or teeth appearing longer',
      'Persistent bad breath or mild tooth looseness',
    ],
    processOverview: [
      {
        step: '01. Periodontal Assessment',
        detail: 'Measuring gum attachment levels and identifying localized inflammation.',
      },
      {
        step: '02. Deep Cleaning Guidance',
        detail: 'Thorough scaling or root planing discussions when deposits sit beneath the gumline.',
      },
      {
        step: '03. Supportive Maintenance',
        detail: 'Consistent home hygiene routines and scheduled follow-ups to monitor gum stability.',
      },
    ],
    faqs: [
      {
        question: 'Can early gum inflammation improve with proper care?',
        answer:
          'Early gingivitis often responds well to professional cleaning combined with consistent daily brushing and interdental cleaning.',
      },
      {
        question: 'Why is treating gum bleeding important even without pain?',
        answer:
          'Gum disease often progresses quietly with little pain early on, so timely evaluation helps protect supporting bone.',
      },
    ],
    relatedSlugs: ['dental-cleaning', 'general-dentistry', 'tooth-extraction'],
    seoTitle: 'Gum Care & Periodontal Information | Dr. Archana Sharma, Naraina Vihar',
    seoDescription:
      'Learn about gum health assessments, bleeding gum care, and periodontal enquiries in Naraina Vihar, New Delhi.',
  },
];

export function getTreatmentBySlug(slug: string): DentalTreatment | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}
