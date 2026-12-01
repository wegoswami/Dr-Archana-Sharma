import { Link } from 'react-router-dom';
import { Calendar, FileText, Info, ShieldCheck, Star } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function ReviewsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Patient Reviews', path: '/reviews/' },
  ];

  const { reviewsSummary } = CLINIC_CONFIG;

  return (
    <>
      <SeoHead
        title="Patient Reviews | Dr. Archana Sharma Naraina Dental Centre"
        description="Check patient rating summary (4.9 stars, 62 clinic-recorded reviews) and verified Google location details for Dr. Archana Sharma in Naraina Vihar, Delhi."
        canonicalPath="/reviews/"
        breadcrumbs={breadcrumbs}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} />

        <p className="text-xs font-semibold text-[#21A6A1]">Patient Feedback</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
          What Patients Say
        </h1>
        <p className="mt-3 text-base text-[#667085]">
          Verified rating summary and feedback transparency for Dr. Archana Sharma – Naraina Dental
          Centre.
        </p>

        {/* Document-Reported Rating Summary Card */}
        <div className="mt-8 rounded-3xl border border-[#123B63]/10 bg-white p-6 sm:p-8 clinic-card-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
                Clinic Record Rating Summary
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-mono text-5xl font-bold text-[#123B63] tabular-nums">
                  {reviewsSummary.documentReportedRating}
                </span>
                <span className="text-base text-[#667085] tabular-nums">
                  out of 5 ({reviewsSummary.documentReportedCount} reviews recorded)
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-1 text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4F8FC] border border-[#123B63]/10 px-4 py-3.5 text-xs text-[#243447] max-w-xs">
              <p className="font-semibold text-[#123B63]">Review Transparency</p>
              <p className="mt-1 text-[#667085]">
                Only genuine, clinic-verified feedback is referenced. Visit our Google Maps listing
                for live location details and clinic updates.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#123B63]/10 flex items-start gap-3 text-xs text-[#667085]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2477B8]" aria-hidden="true" />
            <p>{reviewsSummary.lastVerifiedNote}</p>
          </div>
        </div>

        {/* Google Business Profile & Transparency Card */}
        <div className="mt-6 rounded-3xl border border-[#123B63]/10 bg-[#F4F8FC] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#123B63]/10 text-[#21A6A1]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#123B63]">
                Verified Google Listing &amp; Zero Synthetic Quotes
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#243447]">
                Naraina Dental Centre never publishes unverified or invented patient quotes. You can
                explore our verified Google Maps clinic profile and 360° interior view directly on
                Google or schedule an in-person consultation with Dr. Archana Sharma.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#123B63]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#667085]">
              <ShieldCheck className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
              <span>Authentic clinic-recorded rating summary.</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {CLINIC_CONFIG.maps.googleMapsUrl && (
                <a
                  href={CLINIC_CONFIG.maps.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#123B63]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] transition-colors min-h-[44px]"
                >
                  View on Google Maps
                </a>
              )}
              <Link
                to="/appointment/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[44px]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
