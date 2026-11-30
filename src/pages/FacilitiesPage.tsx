import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Info, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { CLINIC_PHOTOS } from '../data/clinicPhotos';
import { GALLERY_ITEMS } from '../data/gallery';
import { BranchCards } from '../components/BranchCards';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { LightboxModal } from '../components/LightboxModal';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { trackEvent } from '../utils/analytics';

const OPERATORY_ROOMS = [
  CLINIC_PHOTOS.cabinConsultation,
  CLINIC_PHOTOS.clinicReceptionCabin,
  CLINIC_PHOTOS.clinicOrangeOperatory,
  CLINIC_PHOTOS.treatmentChair3,
  CLINIC_PHOTOS.operatoryChair1,
  CLINIC_PHOTOS.operatoryTeal2,
  CLINIC_PHOTOS.operatoryChair4,
];

const FACILITY_PILLARS = [
  {
    title: 'Dedicated Consultation & Operatory Spaces',
    description:
      'Private consultation seating integrated with dental chairs and clinical cabinetry for focused patient evaluations.',
  },
  {
    title: 'Illuminated Dental Chairs & Delivery Units',
    description:
      'Modern dental chairs equipped with overhead LED clinical lamps, spittoon assemblies, and accessible instrument trays.',
  },
  {
    title: 'Patient Viewing & Diagnostic Support',
    description:
      'Wall-mounted clinical monitors and radiograph viewing equipment to help explain observations clearly to patients.',
  },
  {
    title: 'Privacy Partitioning & Organized Storage',
    description:
      'Frosted glass bay partitions and clean enclosed clinical cabinetry supporting calm, orderly treatment environments.',
  },
];

export function FacilitiesPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our Clinic', path: '/facilities/' },
  ];

  const openPhotoInLightbox = (photoId: string) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === photoId);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  return (
    <>
      <SeoHead
        title="Our Clinic & Facilities | Dr. Archana Sharma – Naraina Dental Centre"
        description="Explore the actual clinical environment, dental operatories, consultation cabin, and treatment room equipment at Dr. Archana Sharma – Naraina Dental Centre in New Delhi."
        canonicalPath="/facilities/"
        breadcrumbs={breadcrumbs}
      />

      <div className="bg-gradient-to-b from-[#F4F8FC] to-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                Our Clinic · Facilities &amp; Environment
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B63] leading-tight">
                Clinic Facilities &amp; Dental Operatory Spaces
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#243447]">
                Take a transparent look inside{' '}
                <strong className="font-semibold text-[#123B63]">
                  Dr. Archana Sharma – Naraina Dental Centre
                </strong>
                . Every photograph on this page comes directly from clinic records so patients know
                what to expect before visiting.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/appointment/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[44px]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
                <WhatsAppButton label="Chat on WhatsApp" source="facilities_hero" />
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('phone_click', { source: 'facilities_hero' })}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#123B63]/20 bg-white px-5 py-3 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] tabular-nums min-h-[44px]"
                >
                  <Phone className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => openPhotoInLightbox(CLINIC_PHOTOS.clinicOrangeOperatory.id)}
                className="group block w-full text-left overflow-hidden rounded-3xl border border-[#123B63]/10 bg-white clinic-hero-shadow hover:border-[#2477B8]/40 transition-all"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#F4F8FC]">
                  <ClinicImage
                    src={CLINIC_PHOTOS.clinicOrangeOperatory.jpgSrc}
                    webpSrc={CLINIC_PHOTOS.clinicOrangeOperatory.webpSrc}
                    alt={CLINIC_PHOTOS.clinicOrangeOperatory.alt}
                    width={CLINIC_PHOTOS.clinicOrangeOperatory.width}
                    height={CLINIC_PHOTOS.clinicOrangeOperatory.height}
                    fit="cover"
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="group-hover:scale-[1.01] transition-transform duration-200"
                  />
                </div>
                <div className="bg-white px-5 py-4 border-t border-[#123B63]/10">
                  <p className="text-xs font-semibold text-[#21A6A1]">
                    {CLINIC_PHOTOS.clinicOrangeOperatory.branchNote}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#123B63]">
                    {CLINIC_PHOTOS.clinicOrangeOperatory.title}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Branch Attribution Note */}
        <div className="rounded-2xl border border-[#2477B8]/25 bg-[#F4F8FC] p-5 text-xs sm:text-sm text-[#243447] flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2477B8]" aria-hidden="true" />
          <p>
            <strong>Authenticity &amp; Branch Note:</strong> All photographs shown here are genuine
            clinic visuals supplied by Naraina Dental Centre. Please confirm branch-specific room
            details with the clinic desk when booking at Naraina Vihar (A-17 B2) or Naraina
            (WZ-435 A).
          </p>
        </div>

        {/* Facility Highlights */}
        <section>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
              Clinical Environment
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
              Inside Our Treatment Rooms
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITY_PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#123B63]/10 bg-white p-6 clinic-card-shadow"
              >
                <CheckCircle2 className="h-5 w-5 text-[#21A6A1]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-bold text-[#123B63]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Actual Operatory & Room Photographs */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                Genuine Clinic Photographs
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                Operatories, Reception &amp; Consultation Spaces
              </h2>
              <p className="mt-2 text-sm text-[#667085]">
                Click any photograph to enlarge it in full resolution without cropping.
              </p>
            </div>
            <Link
              to="/gallery/"
              className="text-sm font-semibold text-[#2477B8] hover:text-[#123B63] whitespace-nowrap shrink-0"
            >
              View Full Clinic Gallery ({GALLERY_ITEMS.length}) &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OPERATORY_ROOMS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openPhotoInLightbox(photo.id)}
                className="group flex flex-col text-left overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow hover:border-[#2477B8]/40 transition-all"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F8FC]">
                  <ClinicImage
                    src={photo.jpgSrc}
                    webpSrc={photo.webpSrc}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    fit={photo.fitMode}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs font-semibold text-[#21A6A1]">{photo.category}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#123B63]">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Clinic Philosophy & Services Visuals */}
        <section className="rounded-3xl border border-[#123B63]/10 bg-[#F4F8FC] p-6 sm:p-10">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
              Clinic Milestone &amp; Patient Education
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
              Patient-First Philosophy &amp; Overview Graphics
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              CLINIC_PHOTOS.carePhilosophy,
              CLINIC_PHOTOS.dentalAwarenessAppleTip,
              CLINIC_PHOTOS.clinicTeamPoster,
              CLINIC_PHOTOS.servicesBanner,
              CLINIC_PHOTOS.clinicBrandLogo,
            ].map((asset) => (
              <button
                key={asset.id}
                type="button"
                onClick={() => openPhotoInLightbox(asset.id)}
                className="group flex flex-col text-left overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow hover:border-[#2477B8]/40 transition-all"
              >
                <div className="aspect-[4/3] w-full bg-white p-3">
                  <ClinicImage
                    src={asset.jpgSrc}
                    webpSrc={asset.webpSrc}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    fit="contain"
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5 border-t border-[#123B63]/8">
                  <p className="text-xs font-semibold text-[#21A6A1]">{asset.branchNote}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#123B63]">
                    {asset.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">{asset.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Both Clinic Branches */}
        <section>
          <div className="max-w-2xl mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">Visit Us</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
              Two Clinic Locations in Naraina
            </h2>
          </div>
          <BranchCards />
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-[#123B63] p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#21A6A1] mb-2">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Mon–Sat: 9:30 AM – 8:00 PM · Sunday Closed</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Schedule a Visit to Naraina Dental Centre
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/80 max-w-xl">
              Submit an online appointment request or reach the clinic directly on{' '}
              {CLINIC_CONFIG.contact.phone}.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/appointment/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] min-h-[44px]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
            <WhatsAppButton label="Chat on WhatsApp" variant="primary" source="facilities_bottom" />
          </div>
        </section>
      </div>

      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
