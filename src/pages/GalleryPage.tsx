import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryCategory } from '../types/clinic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { LightboxModal } from '../components/LightboxModal';
import { SeoHead } from '../components/SeoHead';

const BRANCH_FILTERS = [
  'All Branches',
  'Primary Branch (Naraina Vihar)',
  'Second Branch (WZ-435 A, Naraina)',
] as const;

const CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Exterior & Signage',
  'Reception & Waiting',
  'Consultation & Cabin',
  'Treatment Rooms',
  'Doctor Portrait',
  'Services Overview',
  'Clinic Philosophy & Team',
];

export function GalleryPage() {
  const [selectedBranch, setSelectedBranch] = useState<(typeof BRANCH_FILTERS)[number]>('All Branches');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery/' },
  ];

  const visibleItems = GALLERY_ITEMS.filter((item) => {
    const branchMatch =
      selectedBranch === 'All Branches' || item.branch === selectedBranch;
    const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
    return branchMatch && categoryMatch;
  });

  return (
    <>
      <SeoHead
        title="Clinic Photo Gallery | Dr. Archana Sharma, Naraina Vihar"
        description="Browse genuine photographs of Dr. Archana Sharma – Naraina Dental Centre operatories, consultation room, and clinic spaces in Naraina Vihar, New Delhi."
        canonicalPath="/gallery/"
        breadcrumbs={breadcrumbs}
      />

      <div className="bg-gradient-to-b from-[#F4F8FC] to-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
              Authentic Clinic Media · Estd. 2001
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B63]">
              Clinic Photo Gallery
            </h1>
            <p className="mt-3 text-base text-[#667085]">
              Featuring {GALLERY_ITEMS.length} genuine photographs and clinic cards across our
              Primary Branch (A-17 B2, Naraina Vihar) and Second Branch (WZ-435 A, Naraina). Click
              any photo to view full size with Next and Previous navigation.
            </p>
          </div>

          {/* Branch Filter Tabs */}
          <div className="mt-8 space-y-3">
            <div
              role="tablist"
              aria-label="Filter gallery by clinic branch"
              className="flex flex-wrap items-center gap-2"
            >
              {BRANCH_FILTERS.map((branchLabel) => {
                const active = selectedBranch === branchLabel;
                return (
                  <button
                    key={branchLabel}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      setSelectedBranch(branchLabel);
                      setLightboxIndex(null);
                    }}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all min-h-[40px] ${
                      active
                        ? 'bg-[#21A6A1] text-white shadow-xs'
                        : 'bg-white border border-[#123B63]/15 text-[#123B63] hover:border-[#21A6A1]/60'
                    }`}
                  >
                    {branchLabel}
                  </button>
                );
              })}
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter gallery by space"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all min-h-[38px] ${
                      active
                        ? 'bg-[#123B63] text-white shadow-xs'
                        : 'bg-white border border-[#123B63]/15 text-[#667085] hover:text-[#123B63] hover:border-[#2477B8]/40'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {visibleItems.length === 0 ? (
          <div className="rounded-2xl border border-[#123B63]/10 bg-[#F4F8FC] p-8 text-center">
            <p className="text-sm text-[#667085]">
              No photographs match the selected branch and category combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedBranch('All Branches');
                setSelectedCategory('All');
              }}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#123B63] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2477B8]"
            >
              Show All Photos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => {
              const isGraphic = item.fitMode === 'contain';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex flex-col text-left overflow-hidden rounded-2xl border border-[#123B63]/10 bg-white clinic-card-shadow hover:border-[#2477B8]/40 hover:-translate-y-0.5 transition-all"
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden ${
                      isGraphic ? 'bg-white p-3 border-b border-[#123B63]/8' : 'bg-[#F4F8FC]'
                    }`}
                  >
                    <ClinicImage
                      src={item.imageUrl || ''}
                      webpSrc={item.webpUrl}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      fit={item.fitMode || 'cover'}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      fallbackTitle={item.title}
                      className={
                        isGraphic
                          ? ''
                          : 'group-hover:scale-[1.02] transition-transform duration-200'
                      }
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#123B63]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <p className="text-xs font-semibold text-[#21A6A1]">
                      {item.category}
                      {item.branch ? ` · ${item.branch}` : ''}
                    </p>
                    <h2 className="mt-1 font-display text-base font-bold text-[#123B63]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">{item.caption}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
