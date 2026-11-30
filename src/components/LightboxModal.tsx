import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types/clinic';
import { ClinicImage } from './ClinicImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];
  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B63]/85 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-white p-4 sm:p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#123B63]/10">
          <div>
            <p className="text-xs font-medium text-[#21A6A1]">{current.category}</p>
            <h3 className="font-display text-lg font-semibold text-[#123B63]">{current.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#123B63]/15 text-[#123B63] hover:bg-[#F4F8FC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 h-[52vh] sm:h-[62vh] w-full overflow-hidden rounded-xl bg-[#F4F8FC] p-2 sm:p-4 flex items-center justify-center">
          <ClinicImage
            src={current.imageUrl || ''}
            webpSrc={current.webpUrl}
            alt={current.alt}
            width={current.width}
            height={current.height}
            fit="contain"
            loading="eager"
            sizes="90vw"
            fallbackTitle={current.title}
          />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#667085]">{current.caption}</p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous image"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#123B63]/15 text-[#123B63] hover:bg-[#F4F8FC]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-mono text-xs text-[#667085] tabular-nums px-2">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
              aria-label="Next image"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#123B63]/15 text-[#123B63] hover:bg-[#F4F8FC]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
