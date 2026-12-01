import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Calendar, Phone, Stethoscope } from 'lucide-react';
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

const ABOUT_CLINIC_ENVIRONMENT = [
  CLINIC_PHOTOS.branch1ConsultationCabin,
  CLINIC_PHOTOS.branch1TreatmentOperatory,
  CLINIC_PHOTOS.branch1GlassEntrance,
  CLINIC_PHOTOS.branch1WaitingLounge,
  CLINIC_PHOTOS.branch2ConsultationDesk,
  CLINIC_PHOTOS.branch2OperatoryChair,
  CLINIC_PHOTOS.branch2ReceptionWaiting,
  CLINIC_PHOTOS.carePhilosophy,
];

export function AboutDoctorPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Doctor', path: '/about/' },
  ];

  const openPhotoById = (photoId: string) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === photoId);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  return (
    <>
      <SeoHead
        title="About Dr. Archana Sharma | Dental Surgeon, Naraina Vihar"
        description="Meet Dr. Archana Sharma, Dental Surgeon with 25+ years of clinical experience at Naraina Dental Centre across two accessible branches in Naraina, New Delhi."
        canonicalPath="/about/"
        breadcrumbs={breadcrumbs}
        includeDentistSchema
      />

      <div className="bg-gradient-to-b from-[#F4F8FC] to-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden rounded-3xl border border-[#123B63]/10 bg-white p-3 clinic-hero-shadow">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white">
                  <ClinicImage
                    src={CLINIC_PHOTOS.doctorExcellencePortrait.jpgSrc}
                    webpSrc={CLINIC_PHOTOS.doctorExcellencePortrait.webpSrc}
                    alt={CLINIC_PHOTOS.doctorExcellencePortrait.alt}
                    width={CLINIC_PHOTOS.doctorExcellencePortrait.width}
                    height={CLINIC_PHOTOS.doctorExcellencePortrait.height}
                    fit="contain"
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#123B63]/10 bg-white clinic-card-shadow">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F8FC]">
                  <ClinicImage
                    src={CLINIC_PHOTOS.branch1ConsultationCabin.jpgSrc}
                    webpSrc={CLINIC_PHOTOS.branch1ConsultationCabin.webpSrc}
                    alt={CLINIC_PHOTOS.branch1ConsultationCabin.alt}
                    width={CLINIC_PHOTOS.branch1ConsultationCabin.width}
                    height={CLINIC_PHOTOS.branch1ConsultationCabin.height}
                    fit="cover"
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <p className="px-5 py-3.5 text-xs text-[#667085] border-t border-[#123B63]/10">
                  {CLINIC_PHOTOS.branch1ConsultationCabin.caption}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                {CLINIC_CONFIG.doctorProfile.profession} · {CLINIC_CONFIG.doctorProfile.qualifications}{' '}
                · Estd. {CLINIC_CONFIG.doctorProfile.established}
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B63]">
                Dr. Archana Sharma ({CLINIC_CONFIG.doctorProfile.qualifications})
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#243447]">
                {CLINIC_CONFIG.doctorProfile.introduction}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/appointment/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[44px]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
                <WhatsAppButton label="Chat on WhatsApp" source="about_page" />
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('phone_click', { source: 'about_page' })}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#123B63]/20 bg-white px-5 py-3 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] transition-colors tabular-nums min-h-[44px]"
                >
                  <Phone className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.phone}</span>
                </a>
              </div>

              <div className="mt-9 rounded-3xl border border-[#123B63]/10 bg-white p-6 sm:p-8 clinic-card-shadow">
                <h2 className="font-display text-xl font-bold text-[#123B63]">
                  Doctor Profile &amp; Clinical Overview
                </h2>
                <p className="mt-1.5 text-xs text-[#667085]">
                  Verified practice profile for Dr. Archana Sharma at Naraina Dental Centre, New
                  Delhi.
                </p>
                <dl className="mt-5 divide-y divide-[#123B63]/10">
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#123B63]">Profession</dt>
                    <dd className="sm:col-span-2 text-sm font-medium text-[#243447]">
                      {CLINIC_CONFIG.doctorProfile.profession}
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#123B63]">Clinical Experience</dt>
                    <dd className="sm:col-span-2 text-sm font-medium text-[#243447]">
                      {CLINIC_CONFIG.doctorProfile.experience}
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#123B63]">Qualifications</dt>
                    <dd className="sm:col-span-2 text-sm text-[#667085]">
                      {CLINIC_CONFIG.doctorProfile.qualifications}
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#123B63]">Registration Details</dt>
                    <dd className="sm:col-span-2 text-sm text-[#667085]">
                      {CLINIC_CONFIG.doctorProfile.registrationNumber}
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#123B63]">Professional Biography</dt>
                    <dd className="sm:col-span-2 text-sm text-[#667085] leading-relaxed">
                      {CLINIC_CONFIG.doctorProfile.biography}
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#123B63]">Specialization</dt>
                    <dd className="sm:col-span-2 text-sm text-[#667085]">
                      {CLINIC_CONFIG.doctorProfile.specialization}
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#123B63]">
                      Awards &amp; Certifications
                    </dt>
                    <dd className="sm:col-span-2 text-sm text-[#667085]">
                      {CLINIC_CONFIG.doctorProfile.awardsAndCertifications}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-9">
                <h2 className="font-display text-xl font-bold text-[#123B63]">
                  Focus Areas in Dental Care
                </h2>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {CLINIC_CONFIG.doctorProfile.areasOfInterest.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-3 rounded-2xl border border-[#123B63]/10 bg-white px-4 py-3.5 text-sm font-medium text-[#243447] clinic-card-shadow"
                    >
                      <Stethoscope className="h-4 w-4 text-[#21A6A1] shrink-0" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* Actual Clinic Interior & Operatories */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                Inside Naraina Dental Centre
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                Clinic Interior, Treatment Rooms &amp; Equipment
              </h2>
            </div>
            <Link
              to="/facilities/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2477B8] hover:text-[#123B63] whitespace-nowrap shrink-0"
            >
              <span>Explore Our Clinic</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CLINIC_ENVIRONMENT.map((photo) => {
              const isGraphic = photo.fitMode === 'contain';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoById(photo.id)}
                  className="group flex flex-col text-left overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow hover:border-[#2477B8]/40 transition-all"
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden ${
                      isGraphic ? 'bg-white p-3 border-b border-[#123B63]/8' : 'bg-[#F4F8FC]'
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
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={
                        isGraphic
                          ? ''
                          : 'group-hover:scale-[1.02] transition-transform duration-200'
                      }
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-[#21A6A1]">{photo.category}</p>
                    <h3 className="mt-1 font-display text-sm font-bold text-[#123B63]">
                      {photo.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="pt-8 border-t border-[#123B63]/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#21A6A1] mb-2">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Practice Locations</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B63] mb-6">
            Naraina Dental Centre Branches
          </h2>
          <BranchCards />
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
