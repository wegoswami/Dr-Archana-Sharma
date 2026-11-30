import { ClinicConfig } from '../types/clinic';

/**
 * Centralized clinic WhatsApp number configuration.
 * Verified clinic WhatsApp number: +91 9811759289 (overrideable via VITE_CLINIC_WHATSAPP_NUMBER).
 */
export const CLINIC_WHATSAPP_NUMBER: string =
  (import.meta.env.VITE_CLINIC_WHATSAPP_NUMBER as string | undefined)?.trim() || '919811759289';

export const WHATSAPP_PREFILLED_MESSAGE =
  'Hello, I would like to enquire about an appointment with Dr. Archana Sharma at Naraina Dental Centre.';

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const digits = CLINIC_WHATSAPP_NUMBER.replace(/[^\d]/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(customMessage || WHATSAPP_PREFILLED_MESSAGE);
  return `https://wa.me/${digits}?text=${text}`;
}

export function formatAppointmentWhatsAppMessage(data: {
  fullName: string;
  phone: string;
  email?: string;
  branch: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}): string {
  return [
    'Hello Dr. Archana Sharma – Naraina Dental Centre,',
    'I would like to request a dental appointment:',
    '',
    `Patient Name: ${data.fullName.trim()}`,
    `Phone: ${data.phone.trim()}`,
    ...(data.email?.trim() ? [`Email: ${data.email.trim()}`] : []),
    `Branch: ${data.branch.trim()}`,
    `Treatment: ${data.treatment.trim()}`,
    `Preferred Date: ${data.preferredDate}`,
    `Preferred Time: ${data.preferredTime}`,
    ...(data.message?.trim() ? [`Notes: ${data.message.trim()}`] : []),
  ].join('\n');
}

export function formatContactWhatsAppMessage(data: {
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
}): string {
  return [
    'Hello Dr. Archana Sharma – Naraina Dental Centre,',
    'I have a clinic enquiry:',
    '',
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    ...(data.email?.trim() ? [`Email: ${data.email.trim()}`] : []),
    ...(data.subject?.trim() ? [`Subject: ${data.subject.trim()}`] : []),
    `Message: ${data.message.trim()}`,
  ].join('\n');
}

const SUPPLIED_GOOGLE_MAPS_URL =
  'https://www.google.com/local/place/fid/0x390d032bf1b7e9bf:0x796609a713876b1a/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3DNlPYGDDZTPCnnTwp1yZf5w%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D186.75658%26pitch%3D0%26thumbfov%3D100&ik=CAISFk5sUFlHRERaVFBDbm5Ud3AxeVpmNXc%3D&vp=Da_BOkMVAAAAAA';

export const CLINIC_CONFIG: ClinicConfig = {
  clinicName: 'Dr. Archana Sharma – Naraina Dental Centre',
  shortBrandName: 'Dr. Archana Sharma',
  doctorName: 'Dr. Archana Sharma',
  businessCategory: 'Dental Clinic / Dental Surgeon',
  domain: 'https://drarchanasharma.in',
  branches: [
    {
      id: 'primary-naraina-vihar',
      label: 'Primary Branch',
      name: 'Dr. Archana Sharma – Naraina Dental Centre',
      address: 'A-17 B2, Shindi Colony, Naraina Vihar, Naraina, New Delhi, Delhi – 110028, India',
      locality: 'Naraina Vihar',
      phone: '+91-9811759289',
      googleMapsUrl: SUPPLIED_GOOGLE_MAPS_URL,
      googleMapsEmbedUrl: '',
    },
    {
      id: 'second-naraina',
      label: 'Second Branch',
      name: 'Dr. Archana Sharma – Naraina Dental Centre (Branch 2)',
      address: 'WZ-435 A, Naraina, New Delhi, Delhi – 110028, India',
      locality: 'Naraina',
      phone: '+91-9811759289',
      googleMapsUrl: '', // Branch-specific Google Maps link pending confirmation
      googleMapsEmbedUrl: '',
    },
  ],
  location: {
    locality: 'Naraina Vihar',
    city: 'New Delhi',
    state: 'Delhi',
    country: 'India',
    fullAddress:
      'A-17 B2, Shindi Colony, Naraina Vihar, Naraina, New Delhi, Delhi – 110028, India',
    addressStatus: 'verified',
  },
  contact: {
    phone: '+91-9811759289',
    phoneHref: 'tel:+919811759289',
    whatsappNumber: CLINIC_WHATSAPP_NUMBER,
    whatsappPrefilledMessage: WHATSAPP_PREFILLED_MESSAGE,
    email: 'drarchanasharma24@gmail.com',
    timings: 'Monday to Saturday: 9:30 AM – 8:00 PM',
    sundayStatus: 'Sunday: Closed',
  },
  maps: {
    googleMapsUrl: SUPPLIED_GOOGLE_MAPS_URL,
    googleMapsEmbedUrl: '',
    googleBusinessProfileUrl: SUPPLIED_GOOGLE_MAPS_URL,
  },
  doctorProfile: {
    photoUrl: '/src/assets/clinic/dr_archana_sharma_25_years_excellence_portrait.jpg',
    photoIsPlaceholder: false,
    profession: 'Dental Surgeon',
    experience: '25+ Years',
    introduction:
      'Dr. Archana Sharma is a Dental Surgeon with over 25 years of experience serving patients at Naraina Dental Centre in Naraina Vihar and Naraina, New Delhi.',
    biography:
      'Professional biography pending clinic confirmation (editable in clinic configuration or Admin). Over 25 years of clinical dental experience serving families in Naraina Vihar and nearby New Delhi communities.',
    qualifications: 'Qualifications pending clinic verification (editable in clinic configuration).',
    registrationNumber: 'Dental Council registration details pending clinic verification.',
    specialization: 'Specialization details pending clinic verification (editable).',
    awardsAndCertifications:
      'Awards and certifications pending clinic verification (editable).',
    areasOfInterest: [
      'Preventive & General Dentistry',
      'Restorative Dental Care',
      'Patient-Centered Oral Health Education',
    ],
  },
  reviewsSummary: {
    documentReportedRating: 4.9,
    documentReportedCount: 62,
    sourceDocument: 'Dr_Archana_Sharma_Naraina_Dental_Reviews.pdf',
    verifiedAgainstLiveGoogle: false,
    lastVerifiedNote:
      'Document-reported figures (4.9 stars, 62 reviews) from clinic records — verify against live Google Business Profile and upload review PDF text before publishing individual testimonials.',
  },
  analytics: {
    ga4MeasurementId: (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || '',
    gtmId: (import.meta.env.VITE_GTM_ID as string | undefined)?.trim() || 'GTM-N56RF3BR',
    gscVerification: (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim() || '',
  },
};

export const HERO_VISUAL_PATH = '/src/assets/clinic/dr_archana_sharma_clinic_cabin_consultation.jpg';
export const HERO_VISUAL_WEBP = '/src/assets/clinic/dr_archana_sharma_clinic_cabin_consultation.webp';
