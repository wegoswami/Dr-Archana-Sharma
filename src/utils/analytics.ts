import { CLINIC_CONFIG } from '../config/clinic';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type ClinicAnalyticsEvent =
  | 'page_view'
  | 'appointment_form_submit'
  | 'appointment_whatsapp_prepared'
  | 'whatsapp_click'
  | 'phone_click'
  | 'contact_form_submit'
  | 'contact_whatsapp_prepared';

export function trackEvent(eventName: ClinicAnalyticsEvent, params: Record<string, string> = {}): void {
  const { ga4MeasurementId, gtmId } = CLINIC_CONFIG.analytics;
  if (!ga4MeasurementId && !gtmId) {
    return;
  }

  try {
    if (typeof window !== 'undefined') {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      }
      if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: eventName,
          ...params,
        });
      }
    }
  } catch {
    // Non-blocking analytics call
  }
}

export function trackPageView(path: string, title?: string): void {
  trackEvent('page_view', {
    page_path: path,
    page_title: title || (typeof document !== 'undefined' ? document.title : ''),
  });
}
