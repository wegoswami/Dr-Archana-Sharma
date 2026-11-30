import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryCategory } from '../types/clinic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicImage } from '../components/ClinicImage';
import { LightboxModal } from '../components/LightboxModal';
import { SeoHead } from '../components/SeoHead';

const CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Treatment Rooms',
  'Consultation & Cabin',
  'Doctor Portrait',
  'Services Overview',
  'Clinic Philosophy & Team',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery/' },
  ];

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Clinic Gallery | Dr. Archana Sharma Dental Clinic, Naraina Vihar"
        description="Browse all 13 authentic clinic photographs, treatment rooms, consultation spaces, and clinic graphics from Dr. Archana Sharma – Naraina Dental Centre in New Delhi."
        canonicalPath="/gallery/"
        breadcrumbs={breadcrumbs}
      />

      <div className="bg-gradient-to-b from-[#F4F8FC] to-white border-b border-[#123B63]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
              Authentic Clinic Media
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B63]">
              Clinic Photo Gallery
            </h1>
            <p className="mt-3 text-base text-[#667085]">
              Featuring all {GALLERY_ITEMS.length} genuine photographs and clinic cards from
              Dr. Archana Sharma – Naraina Dental Centre. Click any image to inspect full size with
              Next and Previous navigation.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by space"
            className="mt-8 flex flex-wrap items-center gap-2"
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
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all min-h-[40px] ${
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

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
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
                  <p className="text-xs font-semibold text-[#21A6A1]">{item.category}</p>
                  <h2 className="mt-1 font-display text-base font-bold text-[#123B63]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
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
