export type VerificationStatus = 'verified' | 'pending_confirmation' | 'placeholder';

export interface ClinicBranch {
  id: string;
  label: string;
  name: string;
  address: string;
  locality: string;
  phone: string;
  established?: string;
  registrationNumber?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
}

export interface ClinicConfig {
  clinicName: string;
  shortBrandName: string;
  doctorName: string;
  businessCategory: string;
  domain: string;
  branches: ClinicBranch[];
  location: {
    locality: string;
    city: string;
    state: string;
    country: string;
    fullAddress: string;
    addressStatus: VerificationStatus;
  };
  contact: {
    phone: string;
    phoneHref: string;
    whatsappNumber: string;
    whatsappPrefilledMessage: string;
    email: string;
    timings: string;
    sundayStatus: string;
  };
  maps: {
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
    googleBusinessProfileUrl: string;
  };
  doctorProfile: {
    photoUrl: string;
    photoIsPlaceholder: boolean;
    profession: string;
    experience: string;
    established: string;
    introduction: string;
    biography: string;
    qualifications: string;
    registrationNumber: string;
    specialization: string;
    awardsAndCertifications: string;
    areasOfInterest: string[];
  };
  reviewsSummary: {
    documentReportedRating: number;
    documentReportedCount: number;
    sourceDocument: string;
    verifiedAgainstLiveGoogle: boolean;
    lastVerifiedNote: string;
  };
  analytics: {
    ga4MeasurementId: string;
    gtmId: string;
    gscVerification: string;
  };
}

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface DentalTreatment {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  iconKey: string;
  publishedByClinic: boolean;
  introduction: string;
  whatItInvolves: string;
  commonReasons: string[];
  processOverview: {
    step: string;
    detail: string;
  }[];
  faqs: TreatmentFAQ[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export type BlogCategory =
  | 'Dental Care Tips'
  | 'Oral Hygiene'
  | 'Preventive Dentistry'
  | "Children's Dental Care"
  | 'Common Dental Problems'
  | 'Dental Treatment Guides';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  seoTitle: string;
  metaDescription: string;
  author: string;
  publishedDate: string;
  isDraft: boolean;
  readTime: string;
  excerpt: string;
  featuredImage: string;
  featuredImageWebp?: string;
  featuredImageWidth?: number;
  featuredImageHeight?: number;
  featuredImageFit?: 'cover' | 'contain';
  featuredImageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  faqs: TreatmentFAQ[];
  relatedSlugs: string[];
}

export type GalleryCategory =
  | 'Exterior & Signage'
  | 'Reception & Waiting'
  | 'Consultation & Cabin'
  | 'Treatment Rooms'
  | 'Doctor Portrait'
  | 'Clinic Philosophy & Team'
  | 'Services Overview';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  branch?: 'Primary Branch (Naraina Vihar)' | 'Second Branch (WZ-435 A, Naraina)' | 'Clinic Identity & Education';
  imageUrl?: string;
  webpUrl?: string;
  width?: number;
  height?: number;
  fitMode?: 'cover' | 'contain';
  aspectClass?: string;
  alt: string;
  caption: string;
  isPlaceholder: boolean;
}

export interface PatientReview {
  id: string;
  patientName: string;
  visitDate: string;
  treatmentName: string;
  rating?: number;
  comment: string;
  source: string;
  verifiedByClinic: boolean;
}

export type AppointmentStatus = 'Pending' | 'Contacted' | 'Confirmed' | 'Cancelled';

export interface AppointmentEnquiry {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  branch: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  consentGiven: boolean;
  status: AppointmentStatus;
  createdAt: string;
}
