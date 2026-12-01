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

const PRIMARY_DIRECTIONS_URL =
  'https://www.google.com/maps/dir//Shri+Institute+Of+Information+Technology,+A+17+Basement+Naraina+vihar+main+road,+Goswami+Girdhari+Lal+Marg,+Block+A,+Naraina+Vihar,+Naraina,+New+Delhi,+Delhi+110028/@28.6316204,77.1382926,14z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x390d033009543713:0x2d8e5262b562d5a0!2m2!1d77.1359465!2d28.6266978?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D';

export const CLINIC_CONFIG: ClinicConfig = {
  clinicName: 'Dr. Archana Sharma – Naraina Dental Centre',
  shortBrandName: 'Dr. Archana Sharma',
  doctorName: 'Dr. Archana Sharma',
  businessCategory: 'Dental Clinic / Dental Surgeon',
  domain: 'https://drarchanasharma.in',
  branches: [
    {
      id: 'primary-naraina-vihar',
      label: 'Primary Branch · Naraina Vihar',
      name: 'Dr. Archana Sharma – Naraina Dental Centre',
      address: 'A-17 B2, Shindi Colony, Naraina Vihar, Naraina, New Delhi, Delhi – 110028, India',
      locality: 'Naraina Vihar',
      phone: '+91-9811759289',
      established: 'Estd. 2001',
      registrationNumber: 'Reg. No. A 317 (DCI Certified)',
      imageUrl: '/src/assets/clinic/branch1_naraina_vihar_glass_entrance_reception.jpg',
      imageAlt: 'Glass entrance and modern reception lounge at Dr. Archana Sharma Dental Clinic in Naraina Vihar, New Delhi',
      imageFit: 'cover',
      googleMapsUrl: PRIMARY_DIRECTIONS_URL,
      googleMapsEmbedUrl: '',
    },
    {
      id: 'second-naraina',
      label: 'Second Branch · Naraina',
      name: 'Naraina Dental Center — Dr. Archana Sharma (Branch 2)',
      address: 'WZ-435 A, Naraina, New Delhi, Delhi – 110028, India',
      locality: 'Naraina',
      phone: '+91-9811759289',
      established: 'Estd. 2001',
      registrationNumber: 'Reg. No. A 317 (DCI Certified)',
      imageUrl: '/src/assets/clinic/dr_archana_sharma_25_years_excellence_portrait.jpg',
      imageAlt: 'Dr. Archana Sharma 25 Years of Excellence clinic display poster at Naraina Dental Center, WZ-435 A, Naraina',
      imageFit: 'contain',
      googleMapsUrl: '', // Second branch Google Maps link will be added once provided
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
    timings: 'Monday to Saturday: 10:00 AM – 2:00 PM & 4:00 PM – 8:00 PM',
    sundayStatus: 'Sunday: Closed (Both Branches)',
  },
  maps: {
    googleMapsUrl: PRIMARY_DIRECTIONS_URL,
    googleMapsEmbedUrl: '',
    googleBusinessProfileUrl: SUPPLIED_GOOGLE_MAPS_URL,
  },
  doctorProfile: {
    photoUrl: '/src/assets/clinic/dr_archana_sharma_25_years_excellence_portrait.jpg',
    photoIsPlaceholder: false,
    profession: 'Dental Surgeon',
    experience: '25+ Years',
    established: '2001',
    introduction:
      'Dr. Archana Sharma (B.D.S.) is a Dental Surgeon with over 25 years of clinical experience (established 2001), serving patients at Naraina Dental Centre across two branches in Naraina Vihar and Naraina, New Delhi.',
    biography:
      'Established in 2001, Dr. Archana Sharma (B.D.S., DCI Reg. No. A 317) brings over 25 years of clinical dental experience serving individuals and families across Naraina Vihar (A-17 B2, Shindi Colony) and Naraina (WZ-435 A), New Delhi with patient-focused dental care.',
    qualifications: 'B.D.S.',
    registrationNumber: 'A 317 (DCI Certified)',
    specialization: 'General, Preventive & Restorative Dentistry (Estd. 2001 · 25+ Years Experience).',
    awardsAndCertifications:
      'DCI Certified Dental Surgeon (Reg. No. A 317) · 25 Years of Excellence milestone.',
    areasOfInterest: [
      'Preventive & General Dentistry',
      'Restorative Dental Care',
      'Patient-Centered Oral Health Education',
    ],
  },
  reviewsSummary: {
    documentReportedRating: 4.9,
    documentReportedCount: 62,
    sourceDocument: 'Clinic Google Rating Summary',
    verifiedAgainstLiveGoogle: false,
    lastVerifiedNote:
      'Document-reported rating summary (4.9 stars across 62 patient reviews) from clinic records. Visit our verified Google Maps listing for live directions and clinic updates.',
  },
  analytics: {
    ga4MeasurementId: (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || '',
    gtmId: (import.meta.env.VITE_GTM_ID as string | undefined)?.trim() || 'GTM-N56RF3BR',
    gscVerification: (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim() || '',
  },
};

export const HERO_VISUAL_PATH = '/src/assets/clinic/branch1_naraina_vihar_glass_entrance_reception.jpg';
export const HERO_VISUAL_WEBP = '/src/assets/clinic/branch1_naraina_vihar_glass_entrance_reception.jpg';
