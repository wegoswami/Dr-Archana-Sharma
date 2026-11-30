export interface ClinicPhotoAsset {
  id: string;
  order: number;
  title: string;
  category:
    | 'Consultation & Cabin'
    | 'Doctor Portrait'
    | 'Treatment Rooms'
    | 'Clinic Philosophy & Team'
    | 'Services Overview';
  webpSrc: string;
  jpgSrc: string;
  width: number;
  height: number;
  aspectClass: string;
  fitMode: 'cover' | 'contain';
  alt: string;
  caption: string;
  branchNote: string;
}

export const CLINIC_PHOTOS: Record<string, ClinicPhotoAsset> = {
  cabinConsultation: {
    id: 'cabin-consultation',
    order: 1,
    title: 'Dr. Archana Sharma Consultation Cabin & Operatory',
    category: 'Consultation & Cabin',
    webpSrc: '/src/assets/clinic/dr_archana_sharma_clinic_cabin_consultation.webp',
    jpgSrc: '/src/assets/clinic/dr_archana_sharma_clinic_cabin_consultation.jpg',
    width: 960,
    height: 540,
    aspectClass: 'aspect-video',
    fitMode: 'cover',
    alt: 'Dr. Archana Sharma seated at her consultation desk beside a dental operatory chair and clinical cabinetry at Naraina Dental Centre',
    caption:
      'Dr. Archana Sharma in her clinical consultation cabin alongside the dental chair and sterilization cabinetry.',
    branchNote: 'Naraina Dental Centre – Actual Clinic Photograph',
  },
  clinicReceptionCabin: {
    id: 'clinic-reception-cabin',
    order: 2,
    title: 'Clinic Treatment Room & Reception Desk with Dr. Archana Sharma',
    category: 'Consultation & Cabin',
    webpSrc: '/src/assets/clinic/clinic_treatment_room_reception_desk.webp',
    jpgSrc: '/src/assets/clinic/clinic_treatment_room_reception_desk.jpg',
    width: 680,
    height: 382,
    aspectClass: 'aspect-video',
    fitMode: 'cover',
    alt: 'Dr. Archana Sharma seated at the reception and consultation desk next to the dental operatory chair and visitor seating at Naraina Dental Centre',
    caption:
      'Clinic treatment room and reception desk with Dr. Archana Sharma ready to welcome patients.',
    branchNote: 'Naraina Dental Centre – Actual Clinic Photograph',
  },
  clinicOrangeOperatory: {
    id: 'clinic-orange-operatory',
    order: 3,
    title: 'Clinic Treatment Room & Full Dental Equipment Setup',
    category: 'Treatment Rooms',
    webpSrc: '/src/assets/clinic/clinic_orange_operatory_equipment.webp',
    jpgSrc: '/src/assets/clinic/clinic_orange_operatory_equipment.jpg',
    width: 680,
    height: 343,
    aspectClass: 'aspect-video',
    fitMode: 'cover',
    alt: 'Wide interior view of Naraina Dental Centre treatment room showing dental chair, delivery unit, compressor, cabinetry, and consultation desk',
    caption:
      'Clinic treatment room and dental equipment view showing the operatory chair, delivery unit, and consultation desk.',
    branchNote: 'Naraina Dental Centre – Actual Operatory Photograph',
  },
  doctorExcellencePortrait: {
    id: 'doctor-excellence-portrait',
    order: 4,
    title: 'Dr. Archana Sharma – 25 Years of Excellence',
    category: 'Doctor Portrait',
    webpSrc: '/src/assets/clinic/dr_archana_sharma_25_years_excellence_portrait.webp',
    jpgSrc: '/src/assets/clinic/dr_archana_sharma_25_years_excellence_portrait.jpg',
    width: 1024,
    height: 1280,
    aspectClass: 'aspect-[4/5]',
    fitMode: 'contain',
    alt: 'Official 25 Years of Excellence portrait greeting card featuring Dr. Archana Sharma of Naraina Dental Centre',
    caption:
      'Dr. Archana Sharma celebrating 25 years of dental care at Naraina Dental Centre.',
    branchNote: 'Naraina Dental Centre – Verified Doctor Portrait Card',
  },
  treatmentChair3: {
    id: 'treatment-chair-3',
    order: 5,
    title: 'Modern Dental Treatment Room & Patient Monitor',
    category: 'Treatment Rooms',
    webpSrc: '/src/assets/clinic/clinic_treatment_room_chair_3.webp',
    jpgSrc: '/src/assets/clinic/clinic_treatment_room_chair_3.jpg',
    width: 360,
    height: 360,
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    alt: 'Clean dental treatment room featuring a modern dental chair, overhead clinical lamp, delivery unit, and wall-mounted monitor at Naraina Dental Centre',
    caption:
      'Sunlit treatment operatory equipped with a modern dental chair, LED overhead lamp, and patient monitor.',
    branchNote: 'Naraina Dental Centre – Actual Operatory Photograph',
  },
  operatoryChair1: {
    id: 'operatory-chair-1',
    order: 6,
    title: 'Dental Operatory Suite & Diagnostic Viewer',
    category: 'Treatment Rooms',
    webpSrc: '/src/assets/clinic/clinic_operatory_chair_unit_1.webp',
    jpgSrc: '/src/assets/clinic/clinic_operatory_chair_unit_1.jpg',
    width: 360,
    height: 360,
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    alt: 'Ergonomic dental chair, clinician stool, overhead lamp, and radiograph viewer inside Naraina Dental Centre',
    caption:
      'Dental operatory suite with ergonomic patient chair, clinician seating, and radiograph viewing station.',
    branchNote: 'Naraina Dental Centre – Actual Operatory Photograph',
  },
  operatoryTeal2: {
    id: 'operatory-teal-2',
    order: 7,
    title: 'Teal-Accented Clinical Operatory Bay',
    category: 'Treatment Rooms',
    webpSrc: '/src/assets/clinic/clinic_operatory_teal_interior_2.webp',
    jpgSrc: '/src/assets/clinic/clinic_operatory_teal_interior_2.jpg',
    width: 250,
    height: 250,
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    alt: 'Clinical dental operatory room with frosted glass partition, teal cabinetry, and dental unit at Naraina Dental Centre',
    caption:
      'Clean clinical bay featuring privacy frosted glass partitioning and coordinated teal storage cabinetry.',
    branchNote: 'Naraina Dental Centre – Actual Operatory Photograph',
  },
  operatoryChair4: {
    id: 'operatory-chair-4',
    order: 8,
    title: 'Dental Chair & Instrument Delivery Unit View',
    category: 'Treatment Rooms',
    webpSrc: '/src/assets/clinic/clinic_operatory_chair_unit_4.webp',
    jpgSrc: '/src/assets/clinic/clinic_operatory_chair_unit_4.jpg',
    width: 360,
    height: 360,
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    alt: 'Dental chair unit with instrument tray, spittoon assembly, and clinical counter at Naraina Dental Centre',
    caption:
      'Patient chair and clinical instrument tray setup prepared for dental consultations and procedures.',
    branchNote: 'Naraina Dental Centre – Actual Operatory Photograph',
  },
  servicesBanner: {
    id: 'services-banner',
    order: 9,
    title: 'Naraina Dental Centre Services Directory Graphic',
    category: 'Services Overview',
    webpSrc: '/src/assets/clinic/naraina_dental_centre_services_banner.webp',
    jpgSrc: '/src/assets/clinic/naraina_dental_centre_services_banner.jpg',
    width: 399,
    height: 501,
    aspectClass: 'aspect-[4/5]',
    fitMode: 'contain',
    alt: 'Naraina Dental Centre clinic services card listing Tooth Extraction, Dental Implant, Braces, Tooth Filling, Denture Installation, and Single Sitting RCT at A-17 Naraina Vihar',
    caption:
      'Clinic services overview card highlighting A-17 Naraina Vihar location and core dental treatments.',
    branchNote: 'A-17 Naraina Vihar, New Delhi',
  },
  carePhilosophy: {
    id: 'care-philosophy',
    order: 10,
    title: 'Naraina Dental Centre Care Philosophy',
    category: 'Clinic Philosophy & Team',
    webpSrc: '/src/assets/clinic/naraina_dental_centre_care_philosophy.webp',
    jpgSrc: '/src/assets/clinic/naraina_dental_centre_care_philosophy.jpg',
    width: 1440,
    height: 1440,
    aspectClass: 'aspect-square',
    fitMode: 'contain',
    alt: 'Clinic philosophy card reading Healing begins with small steps, but leads to a better you by Dr. Archana Sharma, Dental Surgeon, Naraina Dental Center',
    caption:
      'Patient care philosophy card shared by Dr. Archana Sharma at Naraina Dental Centre.',
    branchNote: 'Naraina Dental Centre – Clinic Graphic',
  },
  clinicTeamPoster: {
    id: 'clinic-team-poster',
    order: 11,
    title: 'Dr. Archana Sharma Clinic – 25 Years Experience',
    category: 'Clinic Philosophy & Team',
    webpSrc: '/src/assets/clinic/naraina_dental_clinic_team_poster.webp',
    jpgSrc: '/src/assets/clinic/naraina_dental_clinic_team_poster.jpg',
    width: 1440,
    height: 1440,
    aspectClass: 'aspect-square',
    fitMode: 'contain',
    alt: 'Dr. Archana Sharma Clinic visual marking 25 years experience in Naraina Vihar and welcoming dental staff',
    caption:
      'Clinic milestone visual highlighting 25 years of experience in Naraina Vihar.',
    branchNote: 'Naraina Vihar, New Delhi',
  },
  dentalAwarenessAppleTip: {
    id: 'dental-awareness-apple-tip',
    order: 12,
    title: 'Dental Awareness Graphic – Natural Tooth Care Tip',
    category: 'Clinic Philosophy & Team',
    webpSrc: '/src/assets/clinic/naraina_dental_awareness_apple_tip.webp',
    jpgSrc: '/src/assets/clinic/naraina_dental_awareness_apple_tip.jpg',
    width: 510,
    height: 510,
    aspectClass: 'aspect-square',
    fitMode: 'contain',
    alt: 'Naraina Dental Center awareness graphic asking Why do they say an apple a day keeps the doctor away, noting apples act as a natural exfoliate for teeth',
    caption:
      'Patient oral health awareness graphic from Naraina Dental Centre.',
    branchNote: 'Naraina Dental Centre – Patient Education Graphic',
  },
  clinicBrandLogo: {
    id: 'clinic-brand-logo',
    order: 13,
    title: 'Naraina Dental Center Official Logo',
    category: 'Clinic Philosophy & Team',
    webpSrc: '/src/assets/clinic/naraina_dental_center_logo.webp',
    jpgSrc: '/src/assets/clinic/naraina_dental_center_logo.jpg',
    width: 400,
    height: 400,
    aspectClass: 'aspect-square',
    fitMode: 'contain',
    alt: 'Official Naraina Dental Center logo featuring classic serif typography and a tooth icon on deep clinical blue',
    caption:
      'Official brand emblem of Dr. Archana Sharma – Naraina Dental Centre.',
    branchNote: 'Naraina Dental Centre – Official Identity',
  },
};

export const ALL_CLINIC_PHOTOS: ClinicPhotoAsset[] = [
  CLINIC_PHOTOS.cabinConsultation,
  CLINIC_PHOTOS.clinicReceptionCabin,
  CLINIC_PHOTOS.clinicOrangeOperatory,
  CLINIC_PHOTOS.doctorExcellencePortrait,
  CLINIC_PHOTOS.treatmentChair3,
  CLINIC_PHOTOS.operatoryChair1,
  CLINIC_PHOTOS.operatoryTeal2,
  CLINIC_PHOTOS.operatoryChair4,
  CLINIC_PHOTOS.servicesBanner,
  CLINIC_PHOTOS.carePhilosophy,
  CLINIC_PHOTOS.clinicTeamPoster,
  CLINIC_PHOTOS.dentalAwarenessAppleTip,
  CLINIC_PHOTOS.clinicBrandLogo,
];

export const ALL_9_CLINIC_PHOTOS: ClinicPhotoAsset[] = ALL_CLINIC_PHOTOS;
