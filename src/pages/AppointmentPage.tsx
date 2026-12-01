import { useSearchParams } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { AppointmentForm } from '../components/AppointmentForm';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { trackEvent } from '../utils/analytics';

export function AppointmentPage() {
  const [searchParams] = useSearchParams();
  const defaultTreatment = searchParams.get('treatment') || '';

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Book Appointment', path: '/appointment/' },
  ];

  return (
    <>
      <SeoHead
        title="Book Dental Appointment | Dr. Archana Sharma, Naraina"
        description="Book a dental consultation with Dr. Archana Sharma in Naraina Vihar or Naraina, New Delhi. Call +91-9811759289 or send your appointment via WhatsApp."
        canonicalPath="/appointment/"
        breadcrumbs={breadcrumbs}
      />

      <div className="bg-[#F4F8FC]/60 border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
              Naraina Dental Centre · New Delhi
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
              Book a Dental Appointment
            </h1>
            <p className="mt-2.5 text-base text-[#667085]">
              Schedule a visit with Dr. Archana Sharma at our Naraina Vihar or Naraina branch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <AppointmentForm defaultTreatment={defaultTreatment} />
            </div>

            <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-[#123B63]/10 bg-white p-6 sm:p-8 clinic-card-shadow">
                <h2 className="font-display text-2xl font-bold text-[#123B63]">
                  Clinic Details &amp; Hours
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                  Choose your preferred Naraina branch, date, and dental concern. Appointment
                  requests are confirmed once the clinic verifies slot availability.
                </p>

                <ul className="mt-6 space-y-4 text-sm text-[#243447]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#21A6A1]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#123B63]">Two Naraina Branches</p>
                      <p className="text-xs text-[#667085]">
                        <strong className="text-[#243447]">Primary:</strong>{' '}
                        {CLINIC_CONFIG.branches[0].address}
                      </p>
                      <p className="text-xs text-[#667085]">
                        <strong className="text-[#243447]">Second:</strong>{' '}
                        {CLINIC_CONFIG.branches[1].address}
                      </p>
                      {CLINIC_CONFIG.branches[0].googleMapsUrl && (
                        <a
                          href={CLINIC_CONFIG.branches[0].googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2477B8] hover:underline pt-1"
                        >
                          <span>View Primary Branch on Google Maps</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#21A6A1]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#123B63]">Opening Hours</p>
                      <p className="text-[#667085]">{CLINIC_CONFIG.contact.timings}</p>
                      <p className="text-xs text-[#667085]">{CLINIC_CONFIG.contact.sundayStatus}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#21A6A1]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#123B63]">Direct Phone</p>
                      <a
                        href={CLINIC_CONFIG.contact.phoneHref}
                        onClick={() => trackEvent('phone_click', { source: 'appointment_sidebar' })}
                        className="text-[#2477B8] font-medium hover:underline tabular-nums"
                      >
                        {CLINIC_CONFIG.contact.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#21A6A1]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#123B63]">Clinic Email</p>
                      <a
                        href={`mailto:${CLINIC_CONFIG.contact.email}`}
                        className="text-[#2477B8] hover:underline break-all"
                      >
                        {CLINIC_CONFIG.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#21A6A1]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#123B63]">Privacy &amp; Confirmation</p>
                      <p className="text-xs text-[#667085]">
                        Enquiries are restricted to authorized clinic staff and are never exposed
                        publicly.
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 pt-5 border-t border-[#123B63]/10">
                  <p className="text-xs font-medium text-[#667085] mb-3">
                    Prefer messaging on WhatsApp?
                  </p>
                  <WhatsAppButton
                    label="Chat on WhatsApp"
                    variant="primary"
                    source="appointment_page"
                    className="w-full"
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
