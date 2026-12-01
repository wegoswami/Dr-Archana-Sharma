import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Clock,
  Expand,
  ExternalLink,
  FileText,
  HeartHandshake,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { CLINIC_PHOTOS } from '../data/clinicPhotos';
import { HOMEPAGE_FAQS } from '../data/faqs';
import { GALLERY_ITEMS } from '../data/gallery';
import { TREATMENTS } from '../data/treatments';
import { BranchCards } from '../components/BranchCards';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { LightboxModal } from '../components/LightboxModal';
import { RevealSection } from '../components/RevealSection';
import { SeoHead } from '../components/SeoHead';
import { TreatmentIcon } from '../components/TreatmentIcon';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { trackEvent } from '../utils/analytics';

const TRUST_PILLARS = [
  {
    value: 'Estd. 2001 · 25+ Yrs',
    label: 'Clinical Experience',
    detail: 'Serving Naraina families since 2001',
    icon: Award,
  },
  {
    value: 'Dr. Archana Sharma',
    label: 'B.D.S. · Dental Surgeon',
    detail: 'Reg. No. A 317 (DCI Certified)',
    icon: Stethoscope,
  },
  {
    value: 'Patient-Focused',
    label: 'Transparent Care',
    detail: 'Clear guidance & comfort-first approach',
    icon: HeartHandshake,
  },
  {
    value: 'Naraina, Delhi',
    label: 'Two Clinic Branches',
    detail: 'Naraina Vihar (A-17 B2) & WZ-435 A, Naraina',
    icon: MapPin,
  },
];

const WHY_CHOOSE_CARDS = [
  {
    title: 'Over 25 Years of Clinical Experience',
    description:
      'Dental care guided by Dr. Archana Sharma’s extensive experience serving patients across Naraina Vihar and nearby New Delhi neighbourhoods.',
    icon: Award,
  },
  {
    title: 'Patient-Focused Consultations',
    description:
      'Every appointment focuses on listening carefully to symptoms, explaining clinical options calmly, and prioritizing patient comfort.',
    icon: HeartHandshake,
  },
  {
    title: 'Equipped Dental Operatories',
    description:
      'Clean clinical operatories featuring ergonomic patient chairs, overhead clinical lighting, delivery units, and diagnostic viewing support.',
    icon: ShieldCheck,
  },
  {
    title: 'Two Accessible Naraina Locations',
    description:
      'Visit our Primary Branch in Shindi Colony (Naraina Vihar) or our Second Branch at WZ-435 A, Naraina.',
    icon: Building2,
  },
  {
    title: 'Clear Educational Treatment Guides',
    description:
      'Straightforward explanations of common dental procedures without exaggerated medical claims or hidden pressure.',
    icon: FileText,
  },
  {
    title: 'Morning & Evening Clinic Hours (Mon–Sat)',
    description:
      'Open Monday through Saturday from 10:00 AM to 2:00 PM and 4:00 PM to 8:00 PM (Sunday closed at both branches) with phone, WhatsApp, and online enquiry booking.',
    icon: Clock,
  },
];

const FACILITY_PREVIEW_PHOTOS = [
  CLINIC_PHOTOS.branch1ExteriorSignage,
  CLINIC_PHOTOS.branch1WaitingLounge,
  CLINIC_PHOTOS.branch1ConsultationCabin,
  CLINIC_PHOTOS.branch1TreatmentOperatory,
  CLINIC_PHOTOS.branch2ConsultationDesk,
  CLINIC_PHOTOS.branch2OperatoryChair,
];

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openPhotoById = (photoId: string) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === photoId);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  return (
    <>
      <SeoHead
        title="Dr. Archana Sharma | Dentist in Naraina Vihar, New Delhi"
        description="Visit Dr. Archana Sharma – Naraina Dental Centre (25+ years experience) in Naraina Vihar & Naraina, New Delhi for trusted family dental care. Book today."
        canonicalPath="/"
        includeDentistSchema
        faqSchema={HOMEPAGE_FAQS}
      />

      {/* A & B. Split-Screen Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FC] via-[#F8FBFE] to-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Hero Left */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#21A6A1]">
                <span className="h-2 w-2 rounded-full bg-[#21A6A1]" aria-hidden="true" />
                <span>Naraina Dental Centre · New Delhi</span>
              </p>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#123B63] leading-[1.1]">
                Your Smile Deserves Expert Care
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#667085] max-w-[52ch]">
                Experience compassionate dental care with{' '}
                <strong className="font-semibold text-[#123B63]">Dr. Archana Sharma</strong>, backed
                by over{' '}
                <strong className="font-semibold text-[#123B63]">
                  25 years of professional experience
                </strong>
                .
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  to="/appointment/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#2477B8] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </Link>
                <WhatsAppButton label="Chat on WhatsApp" source="hero" className="min-h-[48px]" />
              </div>

              <div className="mt-8 pt-6 border-t border-[#123B63]/10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#667085]">
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('phone_click', { source: 'hero' })}
                  className="inline-flex items-center gap-2 font-semibold text-[#123B63] hover:text-[#2477B8] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.phone}</span>
                </a>
                <span aria-hidden="true" className="text-[#123B63]/20">
                  |
                </span>
                <span>{CLINIC_CONFIG.contact.timings}</span>
                <span aria-hidden="true" className="text-[#123B63]/20">
                  |
                </span>
                <span>{CLINIC_CONFIG.contact.sundayStatus}</span>
              </div>
            </div>

            {/* Hero Right: Authentic Clinic Photography */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-[#123B63]/10 bg-white clinic-hero-shadow">
                  <div className="aspect-video w-full overflow-hidden bg-[#F4F8FC]">
                    <ClinicImage
                      src={CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc}
                      webpSrc={CLINIC_PHOTOS.branch1GlassEntrance.webpSrc}
                      alt={CLINIC_PHOTOS.branch1GlassEntrance.alt}
                      width={CLINIC_PHOTOS.branch1GlassEntrance.width}
                      height={CLINIC_PHOTOS.branch1GlassEntrance.height}
                      fit="cover"
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="px-6 py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#123B63]/10">
                    <div>
                      <p className="text-xs font-semibold text-[#21A6A1]">
                        {CLINIC_PHOTOS.branch1GlassEntrance.branchNote}
                      </p>
                      <p className="text-sm font-medium text-[#123B63]">
                        {CLINIC_PHOTOS.branch1GlassEntrance.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => openPhotoById(CLINIC_PHOTOS.branch1GlassEntrance.id)}
                        className="text-xs font-semibold text-[#2477B8] hover:underline whitespace-nowrap"
                      >
                        Enlarge Photo
                      </button>
                      {CLINIC_CONFIG.maps.googleBusinessProfileUrl && (
                        <a
                          href={CLINIC_CONFIG.maps.googleBusinessProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#123B63] hover:text-[#2477B8] whitespace-nowrap"
                        >
                          <span>360° Map View</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Trust Bar Section */}
      <section aria-label="Clinic Trust Highlights" className="bg-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.value}
                  className="flex items-start gap-4 rounded-2xl border border-[#123B63]/10 bg-[#F4F8FC]/60 p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#123B63]/10 text-[#21A6A1] shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-[#123B63]">{item.value}</p>
                    <p className="text-xs font-semibold text-[#2477B8]">{item.label}</p>
                    <p className="mt-1 text-xs text-[#667085]">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. About Dr. Archana Sharma Section */}
      <section className="bg-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <RevealSection className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md space-y-4">
                <div className="overflow-hidden rounded-3xl border border-[#123B63]/10 bg-white p-3 clinic-card-shadow">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white">
                    <ClinicImage
                      src={CLINIC_PHOTOS.doctorExcellencePortrait.jpgSrc}
                      webpSrc={CLINIC_PHOTOS.doctorExcellencePortrait.webpSrc}
                      alt={CLINIC_PHOTOS.doctorExcellencePortrait.alt}
                      width={CLINIC_PHOTOS.doctorExcellencePortrait.width}
                      height={CLINIC_PHOTOS.doctorExcellencePortrait.height}
                      fit="contain"
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 420px"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                About the Doctor
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
                Dr. Archana Sharma ({CLINIC_CONFIG.doctorProfile.qualifications})
              </h2>
              <p className="mt-2 text-base font-medium text-[#2477B8]">
                {CLINIC_CONFIG.doctorProfile.profession} · Reg. No.{' '}
                {CLINIC_CONFIG.doctorProfile.registrationNumber} · Estd.{' '}
                {CLINIC_CONFIG.doctorProfile.established}
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#243447]">
                {CLINIC_CONFIG.doctorProfile.introduction}
              </p>

              <dl className="mt-7 divide-y divide-[#123B63]/10 rounded-2xl border border-[#123B63]/10 bg-[#F4F8FC]/60 px-6">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-sm font-semibold text-[#123B63]">Profession</dt>
                  <dd className="sm:col-span-2 text-sm font-medium text-[#243447]">
                    {CLINIC_CONFIG.doctorProfile.profession} ({CLINIC_CONFIG.doctorProfile.experience})
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-sm font-semibold text-[#123B63]">Qualifications</dt>
                  <dd className="sm:col-span-2 text-sm text-[#667085]">
                    {CLINIC_CONFIG.doctorProfile.qualifications}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-sm font-semibold text-[#123B63]">Registration</dt>
                  <dd className="sm:col-span-2 text-sm text-[#667085]">
                    {CLINIC_CONFIG.doctorProfile.registrationNumber}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-sm font-semibold text-[#123B63]">Specialization</dt>
                  <dd className="sm:col-span-2 text-sm text-[#667085]">
                    {CLINIC_CONFIG.doctorProfile.specialization}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#123B63] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[44px]"
                >
                  <span>Explore Doctor Profile</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/facilities/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2477B8] hover:text-[#123B63]"
                >
                  <span>Tour Our Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* E. Dental Treatments Section (All 10 Categories) */}
      <section className="bg-[#F4F8FC] border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                  Dental Care Directory
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
                  Comprehensive Dental Treatments
                </h2>
                <p className="mt-3 text-base text-[#667085]">
                  Explore clear educational overviews across 10 core dental care categories.
                  Unpublished services await final clinic confirmation before being listed as active
                  offerings.
                </p>
              </div>
              <Link
                to="/dental-treatments/"
                className="inline-flex items-center gap-2 rounded-full border border-[#123B63]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#123B63] hover:border-[#2477B8] hover:text-[#2477B8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View All Treatments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TREATMENTS.map((treatment, idx) => (
                <article
                  key={treatment.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#123B63]/10 bg-white p-6 sm:p-7 clinic-card-shadow hover:border-[#2477B8]/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F8FC] text-[#2477B8] group-hover:bg-[#123B63] group-hover:text-white transition-colors">
                        <TreatmentIcon iconKey={treatment.iconKey} className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-[#667085] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#123B63]">
                      {treatment.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                      {treatment.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#123B63]/8 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#667085]">
                      {treatment.publishedByClinic
                        ? 'Confirmed by Clinic'
                        : 'Pending Clinic Confirmation'}
                    </span>
                    <Link
                      to={`/dental-treatments/${treatment.slug}/`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2477B8] group-hover:text-[#123B63] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* F. Clinic Philosophy & Why Choose Us */}
      <section className="bg-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <RevealSection>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center mb-14">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
                  Why Choose Naraina Dental Centre
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
                  Calm, Transparent Care Rooted in Experience
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#243447]">
                  Led by Dr. Archana Sharma across Naraina Vihar and Naraina, our clinic prioritizes
                  gentle consultations, attentive patient communication, and practical oral health
                  guidance for children, adults, and senior family members.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="grid grid-cols-2 gap-4 max-w-md lg:ml-auto">
                  <div className="overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white p-2 clinic-card-shadow">
                    <div className="aspect-square w-full">
                      <ClinicImage
                        src={CLINIC_PHOTOS.carePhilosophy.jpgSrc}
                        webpSrc={CLINIC_PHOTOS.carePhilosophy.webpSrc}
                        alt={CLINIC_PHOTOS.carePhilosophy.alt}
                        width={CLINIC_PHOTOS.carePhilosophy.width}
                        height={CLINIC_PHOTOS.carePhilosophy.height}
                        fit="contain"
                        loading="lazy"
                        sizes="220px"
                      />
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white p-2 clinic-card-shadow">
                    <div className="aspect-square w-full">
                      <ClinicImage
                        src={CLINIC_PHOTOS.dentalAwarenessAppleTip.jpgSrc}
                        webpSrc={CLINIC_PHOTOS.dentalAwarenessAppleTip.webpSrc}
                        alt={CLINIC_PHOTOS.dentalAwarenessAppleTip.alt}
                        width={CLINIC_PHOTOS.dentalAwarenessAppleTip.width}
                        height={CLINIC_PHOTOS.dentalAwarenessAppleTip.height}
                        fit="contain"
                        loading="lazy"
                        sizes="220px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#123B63]/10 bg-[#F4F8FC]/60 p-6 sm:p-7"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#123B63]/10 text-[#21A6A1] shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#123B63]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#667085]">{card.description}</p>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* G. Clinic Locations (Two Branches + Exact Google Maps Photosphere Link) */}
      <section className="bg-[#F4F8FC] border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <RevealSection>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                Clinic Locations
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
                Two Branches Serving Naraina, New Delhi
              </h2>
              <p className="mt-3 text-base text-[#667085]">
                Call directly or open Google Maps directions for our verified Primary Branch
                location.
              </p>
            </div>
            <BranchCards />
            {CLINIC_CONFIG.maps.googleBusinessProfileUrl && (
              <div className="mt-6 rounded-2xl border border-[#123B63]/10 bg-white px-6 py-4 clinic-card-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#243447]">
                  <strong className="font-semibold text-[#123B63]">
                    Verified 360° Clinic Photosphere:
                  </strong>{' '}
                  Explore Primary Branch clinic imagery directly on Google Maps.
                </p>
                <a
                  href={CLINIC_CONFIG.maps.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  <span>Open Google Maps Clinic View</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </RevealSection>
        </div>
      </section>

      {/* H. Our Clinic Operatories & Authentic Photo Gallery */}
      <section className="bg-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <RevealSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                  Our Clinic &amp; Facilities
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
                  Inside Naraina Dental Centre
                </h2>
                <p className="mt-2.5 text-base text-[#667085]">
                  Authentic photographs of our treatment rooms, reception desk, and dental equipment.
                  Click any photo to view enlarged.
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <Link
                  to="/facilities/"
                  className="text-sm font-semibold text-[#123B63] hover:text-[#2477B8] whitespace-nowrap"
                >
                  Our Clinic Page
                </Link>
                <span aria-hidden="true" className="text-[#123B63]/20">
                  ·
                </span>
                <Link
                  to="/gallery/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2477B8] hover:text-[#123B63] whitespace-nowrap"
                >
                  <span>Full Gallery ({GALLERY_ITEMS.length})</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FACILITY_PREVIEW_PHOTOS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoById(photo.id)}
                  className="group flex flex-col text-left overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow hover:border-[#2477B8]/40 transition-all"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F8FC]">
                    <ClinicImage
                      src={photo.jpgSrc}
                      webpSrc={photo.webpSrc}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      fit="cover"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="group-hover:scale-[1.02] transition-transform duration-200"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#123B63]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <p className="text-xs font-semibold text-[#21A6A1]">{photo.category}</p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#123B63]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#667085]">{photo.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* I. Patient Testimonials (Authentic Record Summary + Pending Source PDF) */}
      <section className="bg-[#F4F8FC] border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
                  Patient Feedback
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
                  Patient Reviews &amp; Trust Record
                </h2>
              </div>
              <Link
                to="/reviews/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2477B8] hover:text-[#123B63] whitespace-nowrap shrink-0"
              >
                <span>View Verification Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 rounded-3xl border border-[#123B63]/10 bg-white p-7 sm:p-8 clinic-card-shadow">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                  Clinic Rating Record
                </p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-mono text-5xl font-bold text-[#123B63] tabular-nums">
                    {CLINIC_CONFIG.reviewsSummary.documentReportedRating}
                  </span>
                  <span className="text-sm text-[#667085] tabular-nums">
                    / 5 · {CLINIC_CONFIG.reviewsSummary.documentReportedCount} reviews recorded
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-1 text-amber-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#667085]">
                  {CLINIC_CONFIG.reviewsSummary.lastVerifiedNote}
                </p>
              </div>

              <div className="lg:col-span-7 rounded-3xl border border-[#123B63]/10 bg-white p-7 sm:p-8 clinic-card-shadow flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F4F8FC] border border-[#123B63]/10 text-[#21A6A1]">
                    <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#123B63]">
                      Authentic Patient Trust &amp; Verified Clinic Listing
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                      Naraina Dental Centre maintains complete transparency and never publishes
                      unverified or synthetic testimonials. You can check our verified Google Maps
                      clinic profile for directions and 360° interior photos, or contact our team
                      directly to schedule a consultation.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-[#123B63]/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={CLINIC_CONFIG.maps.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2477B8] hover:underline"
                  >
                    <span>View Verified Google Clinic Listing</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    to="/reviews/"
                    className="inline-flex items-center justify-center rounded-full border border-[#123B63]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#123B63] hover:bg-[#123B63] hover:text-white transition-colors min-h-[44px]"
                  >
                    Patient Reviews Page
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* J. FAQ Section */}
      <section className="bg-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                Patient Questions
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
                Frequently Asked Questions
              </h2>
            </div>
            <FaqAccordion items={HOMEPAGE_FAQS} idPrefix="home-faq" />
          </RevealSection>
        </div>
      </section>

      {/* K. Appointment CTA Section */}
      <section className="bg-[#0D2B49] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="rounded-3xl bg-[#123B63] border border-white/10 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#21A6A1] mb-3">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Naraina Dental Centre · Naraina Vihar &amp; Naraina</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                Schedule Your Dental Consultation Today
              </h2>
              <p className="mt-3 text-base text-white/80 leading-relaxed">
                Submit an online appointment enquiry, call {CLINIC_CONFIG.contact.phone}, or chat on
                WhatsApp Monday through Saturday (10:00 AM – 2:00 PM &amp; 4:00 PM – 8:00 PM).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
              <Link
                to="/appointment/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <WhatsAppButton
                label="Chat on WhatsApp"
                variant="primary"
                source="bottom_cta"
                className="min-h-[48px]"
              />
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
