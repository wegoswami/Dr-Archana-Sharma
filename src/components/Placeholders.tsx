import { useState } from 'react';
import { Image as ImageIcon, Stethoscope, UserRound } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Clinic Visual Placeholder',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#F4F8FC] to-[#E6F0F9] flex flex-col items-center justify-center p-6 text-center border border-[#123B63]/10"
      >
        <div className="h-11 w-11 rounded-xl bg-white border border-[#123B63]/10 flex items-center justify-center text-[#2477B8] mb-3">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#123B63]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#667085] max-w-[24ch]">
          Replaceable with verified clinic photography
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function DoctorPortraitPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Reserved portrait slot for Dr. Archana Sharma — actual clinical photograph pending upload"
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#F4F8FC] to-[#E8F1FA] border border-[#123B63]/12 flex flex-col items-center justify-center p-8 text-center ${className}`}
    >
      <div className="h-20 w-20 rounded-2xl bg-white border border-[#123B63]/12 flex items-center justify-center text-[#123B63] shadow-sm mb-5">
        <UserRound className="h-9 w-9" aria-hidden="true" />
      </div>
      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#21A6A1] mb-2">
        <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Doctor Profile Slot</span>
      </div>
      <p className="font-display text-lg font-semibold text-[#123B63]">Dr. Archana Sharma</p>
      <p className="mt-1.5 text-xs text-[#667085] max-w-[28ch] leading-relaxed">
        Verified photograph pending upload. No stock or synthetic face is used in place of the doctor.
      </p>
    </div>
  );
}

export function ReceptionPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Structured architectural placeholder for the dental clinic reception lounge"
      className={`w-full h-full bg-[#F4F8FC] border border-[#123B63]/12 flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <svg
        viewBox="0 0 240 150"
        className="w-44 h-28 mb-3 text-[#123B63]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="16" y="20" width="208" height="110" rx="10" fill="#FFFFFF" stroke="#123B63" strokeOpacity="0.18" strokeWidth="1.5" />
        <rect x="34" y="82" width="96" height="32" rx="6" fill="#E6F0F9" stroke="#2477B8" strokeWidth="1.5" />
        <rect x="148" y="66" width="58" height="48" rx="6" fill="#F4F8FC" stroke="#21A6A1" strokeWidth="1.5" />
        <circle cx="82" cy="56" r="10" fill="#21A6A1" fillOpacity="0.2" stroke="#21A6A1" strokeWidth="1.5" />
        <line x1="158" y1="80" x2="196" y2="80" stroke="#123B63" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <line x1="158" y1="92" x2="188" y2="92" stroke="#123B63" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <p className="text-sm font-medium text-[#123B63]">Reception Area Slot</p>
      <p className="mt-1 text-xs text-[#667085] max-w-[26ch]">
        Upload actual clinic reception photograph via configuration or Admin.
      </p>
    </div>
  );
}
