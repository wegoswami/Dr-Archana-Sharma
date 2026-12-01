import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Info, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import {
  CLINIC_PHOTOS,
  PRIMARY_BRANCH_PHOTOS,
  SECOND_BRANCH_PHOTOS,
} from '../data/clinicPhotos';
import { GALLERY_ITEMS } from '../data/gallery';
import { BranchCards } from '../components/BranchCards';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { LightboxModal } from '../components/LightboxModal';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { trackEvent } from '../utils/analytics';

const ADDITIONAL_OPERATORY_PHOTOS = [
  CLINIC_PHOTOS.treatmentChair3,
  CLINIC_PHOTOS.operatoryChair1,
  CLINIC_PHOTOS.carePhilosophy,
  CLINIC_PHOTOS.dentalAwarenessAppleTip,
];

const FACILITY_PILLARS = [
  {
    title: 'Dedicated Consultation & Waiting Lounges',
    description:
      'Welcoming patient waiting areas and private consultation desks equipped with dental anatomy charts and study models.',
  },
  {
    title: 'Modern Dental Chairs & X-Ray Units',
    description:
      'Clinical operatories outfitted with ergonomic dental chairs, overhead LED illumination, and wall-mounted diagnostic X-ray support.',
  },
  {
    title: 'Sterilization & Clinical Suction Systems',
    description:
      'Equipped with dedicated sterilization cabinets (SteriCab), twin-jar vacuum suction units, and organized instrument trays.',
  },
  {
    title: 'Two Accessible Naraina Locations (Estd. 2001)',
    description:
      'Consistent clinical standards across our Naraina Vihar (A-17 B2, Shindi Colony) and Naraina (WZ-435 A) centres.',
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
        title="Dental Clinic Facilities in Naraina | Naraina Dental Centre"
        description="Tour the authentic dental operatories, consultation cabins, and waiting lounges across both Naraina Vihar and WZ-435 A Naraina branches."
        canonicalPath="/facilities/"
        breadcrumbs={breadcrumbs}
      />

      <div className="bg-gradient-to-b from-[#F4F8FC] to-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                Our Clinic · Estd. 2001 · Both Naraina Branches
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B63] leading-tight">
                Clinic Facilities &amp; Dental Operatory Spaces
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#243447]">
                Take a transparent look inside both{' '}
                <strong className="font-semibold text-[#123B63]">
                  Dr. Archana Sharma – Naraina Dental Centre
                </strong>{' '}
                locations in Naraina Vihar (A-17 B2) and Naraina (WZ-435 A). Every photograph shown
                is an authentic clinic view.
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
                onClick={() => openPhotoInLightbox(CLINIC_PHOTOS.branch1GlassEntrance.id)}
                className="group block w-full text-left overflow-hidden rounded-3xl border border-[#123B63]/10 bg-white clinic-hero-shadow hover:border-[#2477B8]/40 transition-all"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F8FC]">
                  <ClinicImage
                    src={CLINIC_PHOTOS.branch1GlassEntrance.jpgSrc}
                    alt={CLINIC_PHOTOS.branch1GlassEntrance.alt}
                    width={CLINIC_PHOTOS.branch1GlassEntrance.width}
                    height={CLINIC_PHOTOS.branch1GlassEntrance.height}
                    fit="cover"
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="group-hover:scale-[1.01] transition-transform duration-200"
                  />
                </div>
                <div className="bg-white px-5 py-4 border-t border-[#123B63]/10">
                  <p className="text-xs font-semibold text-[#21A6A1]">
                    {CLINIC_PHOTOS.branch1GlassEntrance.branchNote}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#123B63]">
                    {CLINIC_PHOTOS.branch1GlassEntrance.title}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Facility Highlights */}
        <section>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
              Clinical Environment
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
              Inside Our Two Naraina Clinics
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

        {/* Primary Branch Portfolio: A-17 B2, Naraina Vihar */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Primary Branch · A-17 B2, Shindi Colony, Naraina Vihar</span>
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                Naraina Vihar Clinic Interior &amp; Operatory
              </h2>
              <p className="mt-2 text-sm text-[#667085]">
                Main exterior signage, glass entrance, waiting lounge, consultation cabin, and modern
                treatment room with sterilization &amp; diagnostic X-ray unit.
              </p>
            </div>
            <Link
              to="/gallery/"
              className="text-sm font-semibold text-[#2477B8] hover:text-[#123B63] whitespace-nowrap shrink-0"
            >
              View Full Gallery ({GALLERY_ITEMS.length}) &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRIMARY_BRANCH_PHOTOS.map((photo) => (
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

        {/* Second Branch Portfolio: WZ-435 A, Naraina */}
        <section className="rounded-3xl border border-[#123B63]/10 bg-[#F4F8FC] p-6 sm:p-10">
          <div className="max-w-3xl mb-8">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Second Branch · WZ-435 A, Naraina, New Delhi – 110028</span>
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
              Naraina Dental Center — WZ-435 A Clinic Spaces
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Featuring Dr. Archana Sharma&apos;s clinic display portrait along with the reception
              area, private consultation desk, and dental operatory room at WZ-435 A, Naraina.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECOND_BRANCH_PHOTOS.map((photo) => {
              const isPortraitBoard = photo.fitMode === 'contain';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoInLightbox(photo.id)}
                  className="group flex flex-col text-left overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow hover:border-[#2477B8]/40 transition-all"
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden ${
                      isPortraitBoard ? 'bg-[#FAF6EE] p-2' : 'bg-white'
                    }`}
                  >
                    <ClinicImage
                      src={photo.jpgSrc}
                      webpSrc={photo.webpSrc}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      fit={photo.fitMode}
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={
                        isPortraitBoard
                          ? ''
                          : 'group-hover:scale-[1.02] transition-transform duration-200'
                      }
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
              );
            })}
          </div>
        </section>

        {/* Additional Clinical Operatory Views */}
        <section>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
              Clinical Archive
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
              Additional Consultation &amp; Operatory Photographs
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_OPERATORY_PHOTOS.map((photo) => {
              const isContain = photo.fitMode === 'contain';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoInLightbox(photo.id)}
                  className="group flex flex-col text-left overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow hover:border-[#2477B8]/40 transition-all"
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden ${
                      isContain ? 'bg-white p-3' : 'bg-[#F4F8FC]'
                    }`}
                  >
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
              );
            })}
          </div>
        </section>

        {/* Authenticity Note */}
        <div className="rounded-2xl border border-[#2477B8]/25 bg-[#F4F8FC] p-5 text-xs sm:text-sm text-[#243447] flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2477B8]" aria-hidden="true" />
          <p>
            <strong>Authenticity &amp; Branch Transparency:</strong> Every clinic photograph above is
            a genuine image supplied from Naraina Vihar (A-17 B2) and Naraina (WZ-435 A) clinic
            records. Click any photograph to enlarge it in full resolution.
          </p>
        </div>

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
              <span>Mon–Sat: 10:00 AM – 2:00 PM &amp; 4:00 PM – 8:00 PM · Sunday Closed</span>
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
