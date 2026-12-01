import { useState } from 'react';
import { ExternalLink, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { ClinicImage } from './ClinicImage';
import { trackEvent } from '../utils/analytics';

export function BranchCards() {
  const [pendingNoticeId, setPendingNoticeId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {CLINIC_CONFIG.branches.map((branch, idx) => {
        const hasMapUrl = Boolean(branch.googleMapsUrl.trim());
        const showPendingNotice = pendingNoticeId === branch.id;

        return (
          <article
            key={branch.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow transition-all duration-200 hover:border-[#2477B8]/30"
          >
            <div>
              {branch.imageUrl && (
                <div
                  className={`aspect-[16/10] w-full overflow-hidden border-b border-[#123B63]/10 ${
                    branch.imageFit === 'contain' ? 'bg-[#FAF6EE] p-2' : 'bg-[#F4F8FC]'
                  }`}
                >
                  <ClinicImage
                    src={branch.imageUrl}
                    alt={branch.imageAlt || `${branch.name} - ${branch.address}`}
                    width={1024}
                    height={768}
                    fit={branch.imageFit || 'cover'}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}

              <div className="p-7 sm:p-8 pb-0">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                    {branch.label}
                  </p>
                  <span className="font-mono text-xs text-[#667085]">0{idx + 1}</span>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#123B63]">
                  {branch.name}
                </h3>

                {(branch.established || branch.registrationNumber) && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#2477B8]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                    <span>
                      {[branch.established, branch.registrationNumber].filter(Boolean).join(' · ')}
                    </span>
                  </p>
                )}

                <div className="mt-5 flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#243447]">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#2477B8]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="pt-1">{branch.address}</p>
                </div>

                <div className="mt-3.5 flex items-center gap-3 text-sm text-[#667085]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#21A6A1]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums font-medium text-[#243447]">{branch.phone}</span>
                </div>
              </div>
            </div>

            <div className="p-7 sm:p-8 pt-6 mt-6 border-t border-[#123B63]/10">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${branch.phone.replace(/[^+\d]/g, '')}`}
                  onClick={() => trackEvent('phone_click', { source: branch.id })}
                  className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-[#123B63] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>

                {hasMapUrl ? (
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full border border-[#123B63]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <Navigation className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
                    <span>Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setPendingNoticeId(showPendingNotice ? null : branch.id)
                    }
                    className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full border border-[#123B63]/20 bg-[#F4F8FC] px-5 py-2.5 text-sm font-semibold text-[#123B63] hover:bg-[#E8F1FA] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <Navigation className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
                    <span>Directions</span>
                  </button>
                )}
              </div>

              {showPendingNotice && !hasMapUrl && (
                <p className="mt-3 text-xs text-[#667085] leading-relaxed">
                  Directions to WZ-435 A, Naraina, New Delhi – 110028: call{' '}
                  <a
                    href={CLINIC_CONFIG.contact.phoneHref}
                    className="font-semibold text-[#2477B8] hover:underline tabular-nums"
                  >
                    {CLINIC_CONFIG.contact.phone}
                  </a>{' '}
                  for landmark guidance.
                </p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
