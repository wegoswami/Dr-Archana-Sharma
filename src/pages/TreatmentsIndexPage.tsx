import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { CLINIC_PHOTOS } from '../data/clinicPhotos';
import { TREATMENTS } from '../data/treatments';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { SeoHead } from '../components/SeoHead';
import { TreatmentIcon } from '../components/TreatmentIcon';

export function TreatmentsIndexPage() {
  const [query, setQuery] = useState('');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: '/dental-treatments/' },
  ];

  const filtered = TREATMENTS.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.shortDescription.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <SeoHead
        title="Dental Treatments in Naraina Vihar | Dr. Archana Sharma"
        description="Explore 10 dental treatments at Naraina Dental Centre: root canal, implants, teeth whitening, braces, crowns, scaling, extractions & children's dental care."
        canonicalPath="/dental-treatments/"
        breadcrumbs={breadcrumbs}
      />

      <div className="bg-gradient-to-b from-[#F4F8FC] to-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
                Dental Care Directory
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B63]">
                Dental Treatments
              </h1>
              <p className="mt-3 text-base text-[#667085]">
                Clear, patient-friendly educational guides across 10 core dental care categories.
                Suitable treatment plans are recommended after an in-person clinical examination.
              </p>
            </div>

            <div className="w-full md:w-80">
              <label htmlFor="treatment-search" className="sr-only">
                Search dental treatments
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#667085]"
                  aria-hidden="true"
                />
                <input
                  id="treatment-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter treatments..."
                  className="w-full rounded-full border border-[#123B63]/18 bg-white pl-10 pr-4 py-3 text-sm text-[#243447] focus:border-[#2477B8] focus:ring-2 focus:ring-[#2477B8]/15 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Official Services Overview Highlight Card */}
        <section className="rounded-3xl border border-[#123B63]/10 bg-[#F4F8FC] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[300px] overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F8FC]">
                  <ClinicImage
                    src={CLINIC_PHOTOS.branch1TreatmentOperatory.jpgSrc}
                    webpSrc={CLINIC_PHOTOS.branch1TreatmentOperatory.webpSrc}
                    alt={CLINIC_PHOTOS.branch1TreatmentOperatory.alt}
                    width={CLINIC_PHOTOS.branch1TreatmentOperatory.width}
                    height={CLINIC_PHOTOS.branch1TreatmentOperatory.height}
                    fit="cover"
                    loading="eager"
                    sizes="300px"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
                Naraina Dental Centre · Estd. 2001
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                Core Dental Care &amp; Educational Guides
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#243447]">
                Naraina Dental Centre offers consultations across general dentistry, root canal
                treatment, dental implants, teeth whitening, scaling, braces, crowns &amp; bridges,
                extractions, children&apos;s dentistry, and gum care. Select any category below to
                read patient-friendly educational overviews or book a consultation.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to="/facilities/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2477B8] hover:text-[#123B63]"
                >
                  <span>Explore Our Clinic Facilities</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#123B63]/12 bg-[#F4F8FC] p-8 text-center">
            <p className="text-sm font-medium text-[#123B63]">
              No treatment categories matched "{query}".
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 text-sm font-semibold text-[#2477B8] hover:underline"
            >
              Show all treatments
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#123B63]/10 bg-white p-6 sm:p-7 clinic-card-shadow hover:border-[#2477B8]/40 hover:-translate-y-0.5 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F8FC] text-[#2477B8] group-hover:bg-[#123B63] group-hover:text-white transition-colors">
                      <TreatmentIcon iconKey={item.iconKey} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#667085] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-[#123B63]">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#123B63]/8 flex items-center justify-between">
                  <span className="text-xs text-[#667085]">
                    {item.publishedByClinic ? 'Confirmed' : 'Pending Clinic Confirmation'}
                  </span>
                  <Link
                    to={`/dental-treatments/${item.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2477B8] group-hover:text-[#123B63]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
