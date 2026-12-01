import { GalleryCategory } from '../types/clinic';

export type PhotoBranchAttribution =
  | 'Primary Branch (Naraina Vihar)'
  | 'Second Branch (WZ-435 A, Naraina)'
  | 'Clinic Identity & Education';

export interface ClinicPhotoAsset {
  id: string;
  order: number;
  title: string;
  category: GalleryCategory;
  branch: PhotoBranchAttribution;
  webpSrc?: string;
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
  // === PRIMARY BRANCH (A-17 B2, Shindi Colony, Naraina Vihar, New Delhi – 110028) ===
  branch1ExteriorSignage: {
    id: 'branch1-exterior-signage',
    order: 1,
    title: 'Main Exterior Branding Board — Dr. Archana Sharma',
    category: 'Exterior & Signage',
    branch: 'Primary Branch (Naraina Vihar)',
    jpgSrc: '/src/assets/clinic/branch1_naraina_vihar_exterior_signage.jpg',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
    fitMode: 'cover',
    alt: 'Main exterior signboard for Dr. Archana Sharma Dental Clinic highlighting Estd. 2001, Expert Care for a Healthy Smile, and +91 9811759289',
    caption:
      'Main clinic signboard highlighting establishment heritage (Estd. 2001) and direct contact details.',
    branchNote: 'Primary Branch · A-17 B2, Naraina Vihar',
  },
  branch1GlassEntrance: {
    id: 'branch1-glass-entrance',
    order: 2,
    title: 'Main Glass Entrance & Reception View',
    category: 'Reception & Waiting',
    branch: 'Primary Branch (Naraina Vihar)',
    jpgSrc: '/src/assets/clinic/branch1_naraina_vihar_glass_entrance_reception.jpg',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
    fitMode: 'cover',
    alt: 'Welcoming glass entrance featuring Dr. Archana Sharma Dental Surgeon branding, recessed lighting, and bright waiting area visibility',
    caption:
      'Welcoming glass entrance featuring clinic branding, warm decor, and clear interior visibility.',
    branchNote: 'Primary Branch · A-17 B2, Naraina Vihar',
  },
  branch1WaitingLounge: {
    id: 'branch1-waiting-lounge',
    order: 3,
    title: 'Main Waiting Sofa & Ambient Lighting',
    category: 'Reception & Waiting',
    branch: 'Primary Branch (Naraina Vihar)',
    jpgSrc: '/src/assets/clinic/branch1_naraina_vihar_waiting_lounge_sofa.jpg',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
    fitMode: 'cover',
    alt: 'Modern patient waiting lounge with white cushioned sofa, floor lamp, side table, and calm wall artwork at Naraina Vihar clinic',
    caption:
      'Comfortable, calm, and neatly arranged patient waiting lounge in Naraina Vihar.',
    branchNote: 'Primary Branch · A-17 B2, Naraina Vihar',
  },
  branch1VisitorChair: {
    id: 'branch1-visitor-chair',
    order: 4,
    title: 'Visitor Accent Chair & Entrance Corner',
    category: 'Reception & Waiting',
    branch: 'Primary Branch (Naraina Vihar)',
    jpgSrc: '/src/assets/clinic/branch1_naraina_vihar_visitor_accent_chair.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    fitMode: 'cover',
    alt: 'Upholstered visitor accent chair beside indoor greenery and patient waiting sofa at Dr. Archana Sharma Dental Clinic',
    caption:
      'Additional visitor seating and welcoming entrance corner for accompanying family members.',
    branchNote: 'Primary Branch · A-17 B2, Naraina Vihar',
  },
  branch1ConsultationCabin: {
    id: 'branch1-consultation-cabin',
    order: 5,
    title: 'Consultation Desk & Patient Discussion Area',
    category: 'Consultation & Cabin',
    branch: 'Primary Branch (Naraina Vihar)',
    jpgSrc: '/src/assets/clinic/branch1_naraina_vihar_consultation_cabin.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    fitMode: 'cover',
    alt: 'Private doctor consultation cabin with white desk, tooth anatomy chart, 25 Years of Excellence framed portrait, and patient seating',
    caption:
      'Dedicated consultation desk equipped with tooth anatomy charts and professional credentials.',
    branchNote: 'Primary Branch · A-17 B2, Naraina Vihar',
  },
  branch1TreatmentOperatory: {
    id: 'branch1-treatment-operatory',
    order: 6,
    title: 'Clinical Treatment Chair & Dental Operatory',
    category: 'Treatment Rooms',
    branch: 'Primary Branch (Naraina Vihar)',
    jpgSrc: '/src/assets/clinic/branch1_naraina_vihar_treatment_operatory.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    fitMode: 'cover',
    alt: 'Modern dental operatory room in Naraina Vihar featuring beige treatment chair, LED lamp, wall-mounted X-ray unit, and SteriCab sterilization cabinet',
    caption:
      'Modern dental chair setup with wall-mounted diagnostic X-ray unit and sterilization cabinet.',
    branchNote: 'Primary Branch · A-17 B2, Naraina Vihar',
  },

  // === SECOND BRANCH (WZ-435 A, Naraina, New Delhi – 110028) ===
  doctorExcellencePortrait: {
    id: 'doctor-excellence-portrait',
    order: 7,
    title: 'Dr. Archana Sharma – 25 Years of Excellence Display Board',
    category: 'Doctor Portrait',
    branch: 'Second Branch (WZ-435 A, Naraina)',
    webpSrc: '/src/assets/clinic/dr_archana_sharma_25_years_excellence_portrait.webp',
    jpgSrc: '/src/assets/clinic/dr_archana_sharma_25_years_excellence_portrait.jpg',
    width: 1024,
    height: 1280,
    aspectClass: 'aspect-[4/5]',
    fitMode: 'contain',
    alt: 'Official 25 Years of Excellence portrait display board featuring Dr. Archana Sharma at Naraina Dental Center, WZ-435 A, Naraina',
    caption:
      'Dr. Archana Sharma 25 Years of Excellence clinic display featured on the Naraina Dental Center board.',
    branchNote: 'Second Branch · WZ-435 A, Naraina',
  },
  branch2ReceptionWaiting: {
    id: 'branch2-reception-waiting',
    order: 8,
    title: 'Reception & Patient Waiting Area — WZ-435 A',
    category: 'Reception & Waiting',
    branch: 'Second Branch (WZ-435 A, Naraina)',
    jpgSrc: '/src/assets/clinic/branch2_wz435a_reception_waiting.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    fitMode: 'cover',
    alt: 'Reception desk with patient registration records, seating bench, and Healthy Smiles Matter oral health chart at WZ-435 A Naraina branch',
    caption:
      'Reception desk with patient registration area, cushioned waiting bench, and oral health awareness chart.',
    branchNote: 'Second Branch · WZ-435 A, Naraina',
  },
  branch2ConsultationDesk: {
    id: 'branch2-consultation-desk',
    order: 9,
    title: "Doctor's Consultation Desk — WZ-435 A",
    category: 'Consultation & Cabin',
    branch: 'Second Branch (WZ-435 A, Naraina)',
    jpgSrc: '/src/assets/clinic/branch2_wz435a_consultation_desk.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    fitMode: 'cover',
    alt: 'Private consultation desk with dental study models, clinical reference books, and assessment tools at WZ-435 A Naraina Dental Center',
    caption:
      'Private consultation desk equipped with dental study models, reference books, and patient assessment tools.',
    branchNote: 'Second Branch · WZ-435 A, Naraina',
  },
  branch2OperatoryChair: {
    id: 'branch2-operatory-chair',
    order: 10,
    title: 'Dental Treatment & Operatory Room — WZ-435 A',
    category: 'Treatment Rooms',
    branch: 'Second Branch (WZ-435 A, Naraina)',
    jpgSrc: '/src/assets/clinic/branch2_wz435a_dental_chair_operatory.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    fitMode: 'cover',
    alt: 'Complete navy dental chair unit with overhead clinical light, wall-mounted X-ray machine, instrument tray, and suction unit at WZ-435 A Naraina',
    caption:
      'Complete dental chair unit with overhead light, diagnostic X-ray machine, and accessible instrument tray.',
    branchNote: 'Second Branch · WZ-435 A, Naraina',
  },
  branch2SuctionUnit: {
    id: 'branch2-suction-unit',
    order: 11,
    title: 'Operatory Suction Apparatus & Instrument Tray — WZ-435 A',
    category: 'Treatment Rooms',
    branch: 'Second Branch (WZ-435 A, Naraina)',
    jpgSrc: '/src/assets/clinic/branch2_wz435a_operatory_suction_unit.jpg',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
    fitMode: 'cover',
    alt: 'Close-up of dental operatory spittoon bowl, twin-jar suction/vacuum apparatus, ultrasonic scaler, and sterile instrument tray at WZ-435 A',
    caption:
      'Clinical operatory station showing dual-jar suction/vacuum apparatus, spittoon unit, and dental instrument tray.',
    branchNote: 'Second Branch · WZ-435 A, Naraina',
  },
  branch2WallArt: {
    id: 'branch2-wall-art',
    order: 12,
    title: 'Clinic Wall Art & Smile Awareness Decor — WZ-435 A',
    category: 'Clinic Philosophy & Team',
    branch: 'Second Branch (WZ-435 A, Naraina)',
    jpgSrc: '/src/assets/clinic/branch2_wz435a_clinic_wall_art.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    fitMode: 'cover',
    alt: 'Framed dental-themed wall artwork reading Keep Your Smile Healthy inside WZ-435 A Naraina Dental Center',
    caption:
      'Framed dental-themed artwork promoting healthy smiles inside the WZ-435 A clinic.',
    branchNote: 'Second Branch · WZ-435 A, Naraina',
  },

  // === MODERN OPERATORY VIEWS & CLINIC IDENTITY ===
  treatmentChair3: {
    id: 'treatment-chair-3',
    order: 13,
    title: 'Modern Dental Treatment Room & Patient Monitor',
    category: 'Treatment Rooms',
    branch: 'Primary Branch (Naraina Vihar)',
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
    order: 14,
    title: 'Dental Operatory Suite & Diagnostic Viewer',
    category: 'Treatment Rooms',
    branch: 'Primary Branch (Naraina Vihar)',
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
  carePhilosophy: {
    id: 'care-philosophy',
    order: 15,
    title: 'Naraina Dental Centre Care Philosophy',
    category: 'Clinic Philosophy & Team',
    branch: 'Clinic Identity & Education',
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
  dentalAwarenessAppleTip: {
    id: 'dental-awareness-apple-tip',
    order: 16,
    title: 'Dental Awareness Graphic – Natural Tooth Care Tip',
    category: 'Clinic Philosophy & Team',
    branch: 'Clinic Identity & Education',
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
    order: 17,
    title: 'Naraina Dental Center Official Logo',
    category: 'Clinic Philosophy & Team',
    branch: 'Clinic Identity & Education',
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

export const PRIMARY_BRANCH_PHOTOS: ClinicPhotoAsset[] = [
  CLINIC_PHOTOS.branch1ExteriorSignage,
  CLINIC_PHOTOS.branch1GlassEntrance,
  CLINIC_PHOTOS.branch1WaitingLounge,
  CLINIC_PHOTOS.branch1VisitorChair,
  CLINIC_PHOTOS.branch1ConsultationCabin,
  CLINIC_PHOTOS.branch1TreatmentOperatory,
];

export const SECOND_BRANCH_PHOTOS: ClinicPhotoAsset[] = [
  CLINIC_PHOTOS.doctorExcellencePortrait,
  CLINIC_PHOTOS.branch2ReceptionWaiting,
  CLINIC_PHOTOS.branch2ConsultationDesk,
  CLINIC_PHOTOS.branch2OperatoryChair,
  CLINIC_PHOTOS.branch2SuctionUnit,
  CLINIC_PHOTOS.branch2WallArt,
];

export const ALL_CLINIC_PHOTOS: ClinicPhotoAsset[] = [
  ...PRIMARY_BRANCH_PHOTOS,
  ...SECOND_BRANCH_PHOTOS,
  CLINIC_PHOTOS.treatmentChair3,
  CLINIC_PHOTOS.operatoryChair1,
  CLINIC_PHOTOS.carePhilosophy,
  CLINIC_PHOTOS.dentalAwarenessAppleTip,
  CLINIC_PHOTOS.clinicBrandLogo,
];

export const ALL_9_CLINIC_PHOTOS: ClinicPhotoAsset[] = ALL_CLINIC_PHOTOS;
