import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TreatmentFAQ } from '../types/clinic';

interface FaqAccordionProps {
  items: TreatmentFAQ[];
  idPrefix?: string;
}

export function FaqAccordion({ items, idPrefix = 'faq' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${idPrefix}-btn-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;

        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors duration-150 ${
              isOpen
                ? 'border-[#2477B8]/30 bg-white clinic-card-shadow'
                : 'border-[#123B63]/10 bg-white hover:border-[#2477B8]/25'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left font-display text-base sm:text-lg font-semibold text-[#123B63] hover:text-[#2477B8] transition-colors duration-150 focus-visible:rounded-2xl"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? 'bg-[#123B63] text-white' : 'bg-[#F4F8FC] text-[#2477B8]'
                  }`}
                  aria-hidden="true"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-[15px] leading-relaxed text-[#667085]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
