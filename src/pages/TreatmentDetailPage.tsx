import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Info, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { CLINIC_PHOTOS, ClinicPhotoAsset } from '../data/clinicPhotos';
import { getTreatmentBySlug, TREATMENTS } from '../data/treatments';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { TreatmentIcon } from '../components/TreatmentIcon';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { trackEvent } from '../utils/analytics';
import { NotFoundPage } from './NotFoundPage';

const CLINIC_SETTING_PHOTOS: ClinicPhotoAsset[] = [
  CLINIC_PHOTOS.branch1TreatmentOperatory,
  CLINIC_PHOTOS.branch2OperatoryChair,
  CLINIC_PHOTOS.branch1ConsultationCabin,
  CLINIC_PHOTOS.branch2ConsultationDesk,
  CLINIC_PHOTOS.branch2SuctionUnit,
  CLINIC_PHOTOS.treatmentChair3,
  CLINIC_PHOTOS.operatoryChair1,
];

function getEnvironmentPhotoForTreatment(slug: string): ClinicPhotoAsset {
  const index = TREATMENTS.findIndex((item) => item.slug === slug);
  if (index < 0) return CLINIC_PHOTOS.branch1TreatmentOperatory;
  return CLINIC_SETTING_PHOTOS[index % CLINIC_SETTING_PHOTOS.length];
}

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = slug ? getTreatmentBySlug(slug) : undefined;

  if (!treatment) {
    return <NotFoundPage />;
  }

  const environmentPhoto = getEnvironmentPhotoForTreatment(treatment.slug);
  const related = TREATMENTS.filter((item) => treatment.relatedSlugs.includes(item.slug));
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: '/dental-treatments/' },
    { name: treatment.name, path: `/dental-treatments/${treatment.slug}/` },
  ];

  return (
    <>
      <SeoHead
        title={treatment.seoTitle}
        description={treatment.seoDescription}
        canonicalPath={`/dental-treatments/${treatment.slug}/`}
        breadcrumbs={breadcrumbs}
        faqSchema={treatment.faqs}
      />

      {/* Treatment Hero Section */}
      <section className="border-b border-[#123B63]/10 bg-gradient-to-b from-[#F4F8FC] to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#21A6A1]">
                <TreatmentIcon iconKey={treatment.iconKey} className="h-5 w-5" />
                <span>Dental Treatment Guide · Naraina Dental Centre</span>
              </div>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B63] leading-tight">
                {treatment.name}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#243447]">
                {treatment.introduction}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={`/appointment/?treatment=${encodeURIComponent(treatment.name)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[44px]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="primary"
                  message={`Hello, I would like to enquire about ${treatment.name} with Dr. Archana Sharma at Naraina Dental Centre.`}
                  source={`treatment_hero_${treatment.slug}`}
                />
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('phone_click', { source: `treatment_${treatment.slug}` })}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#123B63]/20 bg-white px-5 py-3 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] tabular-nums min-h-[44px]"
                >
                  <Phone className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-[#123B63]/10 bg-white clinic-hero-shadow">
                <div
                  className={`${
                    environmentPhoto.aspectClass === 'aspect-video'
                      ? 'aspect-video'
                      : 'aspect-[4/3]'
                  } w-full overflow-hidden bg-[#F4F8FC]`}
                >
                  <ClinicImage
                    src={environmentPhoto.jpgSrc}
                    webpSrc={environmentPhoto.webpSrc}
                    alt={`${environmentPhoto.alt} — clinical care setting for ${treatment.name}`}
                    width={environmentPhoto.width}
                    height={environmentPhoto.height}
                    fit={environmentPhoto.fitMode}
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 420px"
                    fallbackTitle={treatment.name}
                  />
                </div>
                <p className="px-5 py-3.5 text-xs text-[#667085] border-t border-[#123B63]/10">
                  Actual clinical operatory environment at Naraina Dental Centre (general care
                  setting — individual treatment plans are confirmed in person).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Draft / Clinic Confirmation Disclaimer */}
        {!treatment.publishedByClinic && (
          <div className="mb-8 rounded-2xl border border-[#2477B8]/25 bg-[#F4F8FC] p-4 sm:p-5 text-xs sm:text-sm text-[#243447] flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2477B8]" aria-hidden="true" />
            <p>
              <strong>Educational Overview (Pending Clinic Confirmation):</strong> Availability,
              clinical suitability, and individualized care plans for {treatment.name} are confirmed
              directly by Dr. Archana Sharma&apos;s clinic.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                What the Treatment Involves
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#243447]">
                {treatment.whatItInvolves}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                Common Reasons Patients Enquire About It
              </h2>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {treatment.commonReasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-3 rounded-2xl border border-[#123B63]/10 bg-[#F4F8FC]/60 p-4 text-sm text-[#243447]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#21A6A1]"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                General Process Overview
              </h2>
              <div className="mt-5 space-y-4">
                {treatment.processOverview.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl border border-[#123B63]/10 bg-white p-5 sm:p-6 clinic-card-shadow"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#123B63]">
                      {step.step}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B63] mb-5">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={treatment.faqs} idPrefix={`treatment-${treatment.slug}`} />
            </section>
          </div>

          {/* Sidebar CTA & Related Treatments */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-[#123B63]/15 bg-[#123B63] p-6 sm:p-7 text-white clinic-card-shadow">
              <h2 className="font-display text-xl font-bold">Enquire About {treatment.name}</h2>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">
                Request a consultation with Dr. Archana Sharma in Naraina Vihar to discuss your
                dental health questions.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to={`/appointment/?treatment=${encodeURIComponent(treatment.name)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] transition-colors min-h-[44px]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="primary"
                  message={`Hello, I would like to enquire about ${treatment.name} with Dr. Archana Sharma at Naraina Dental Centre.`}
                  source={`treatment_${treatment.slug}`}
                />
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-3xl border border-[#123B63]/10 bg-[#F4F8FC] p-6">
                <h2 className="font-display text-base font-bold text-[#123B63]">
                  Related Treatments
                </h2>
                <ul className="mt-4 space-y-3">
                  {related.map((rel) => (
                    <li key={rel.id}>
                      <Link
                        to={`/dental-treatments/${rel.slug}/`}
                        className="flex items-center justify-between rounded-xl bg-white border border-[#123B63]/10 px-4 py-3 text-sm font-medium text-[#123B63] hover:border-[#2477B8]/40 hover:text-[#2477B8] transition-colors"
                      >
                        <span>{rel.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
