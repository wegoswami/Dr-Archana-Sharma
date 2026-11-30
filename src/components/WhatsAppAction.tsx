import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, CLINIC_WHATSAPP_NUMBER } from '../config/clinic';
import { trackEvent } from '../utils/analytics';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  source?: string;
}

export function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  variant = 'secondary',
  className = '',
  source = 'website',
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(message);

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 min-h-[44px]';

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#21A6A1] text-white shadow-xs hover:bg-[#198B87]'
      : variant === 'secondary'
        ? 'border border-[#123B63]/20 bg-white text-[#123B63] hover:bg-[#F4F8FC] hover:border-[#2477B8]/40'
        : 'text-[#21A6A1] hover:text-[#123B63]';

  if (!url) {
    return (
      <Link
        to="/contact/"
        title="Clinic WhatsApp number is pending setup — open Contact options"
        className={`${baseStyles} border border-[#123B63]/15 bg-[#F4F8FC] text-[#667085] hover:text-[#123B63] ${className}`}
      >
        <MessageCircle className="h-4 w-4 text-[#21A6A1]" aria-hidden="true" />
        <span>WhatsApp Setup Pending</span>
      </Link>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { source })}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsAppButton() {
  const url = buildWhatsAppUrl();
  if (!CLINIC_WHATSAPP_NUMBER || !url) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Dr. Archana Sharma"
        onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
        className="inline-flex items-center gap-2 rounded-full bg-[#21A6A1] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#198B87] transition-transform duration-150 hover:-translate-y-0.5 min-h-[44px]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
