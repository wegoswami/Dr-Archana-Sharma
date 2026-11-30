import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_CONFIG,
  formatAppointmentWhatsAppMessage,
} from '../config/clinic';
import { TREATMENTS } from '../data/treatments';
import { useBackendStatus } from '../hooks/useBackendStatus';
import { submitAppointmentEnquiry } from '../services/api';
import { trackEvent } from '../utils/analytics';
import {
  AppointmentFormInput,
  getTodayIsoDate,
  validateAppointmentInput,
  ValidationErrors,
} from '../utils/validation';

interface AppointmentFormProps {
  defaultTreatment?: string;
}

const TIME_WINDOWS = [
  'Morning (9:30 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Flexible / Any Available Slot',
];

export function AppointmentForm({ defaultTreatment = '' }: AppointmentFormProps) {
  const { status: backendStatus } = useBackendStatus();

  const [form, setForm] = useState<AppointmentFormInput>({
    fullName: '',
    phone: '',
    email: '',
    branch: CLINIC_CONFIG.branches[0].name,
    treatment: defaultTreatment || 'General Consultation',
    preferredDate: '',
    preferredTime: TIME_WINDOWS[0],
    message: '',
    consentGiven: false,
    website: '',
  });

  useEffect(() => {
    if (defaultTreatment) {
      setForm((prev) => ({ ...prev, treatment: defaultTreatment }));
    }
  }, [defaultTreatment]);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const [submitResult, setSubmitResult] = useState<{
    type: 'success' | 'whatsapp_ready' | 'error';
    message: string;
    enquiryId?: string;
    whatsappMessage?: string;
    whatsappUrl?: string | null;
  } | null>(null);

  useEffect(() => {
    if (submitResult && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [submitResult]);

  const resetForm = () => {
    setForm({
      fullName: '',
      phone: '',
      email: '',
      branch: CLINIC_CONFIG.branches[0].name,
      treatment: defaultTreatment || 'General Consultation',
      preferredDate: '',
      preferredTime: TIME_WINDOWS[0],
      message: '',
      consentGiven: false,
      website: '',
    });
    setSubmitResult(null);
    setCopied(false);
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);
    setCopied(false);

    const validationErrors = validateAppointmentInput(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const whatsappMessage = formatAppointmentWhatsAppMessage(form);
    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    try {
      const response = await submitAppointmentEnquiry(form);
      if (response.ok) {
        trackEvent('appointment_form_submit', { treatment: form.treatment });
        setSubmitResult({
          type: 'success',
          message:
            'Your appointment request has been received. The clinic will contact you to confirm availability.',
          enquiryId: response.enquiryId,
          whatsappMessage,
          whatsappUrl,
        });
        setForm({
          fullName: '',
          phone: '',
          email: '',
          branch: CLINIC_CONFIG.branches[0].name,
          treatment: defaultTreatment || 'General Consultation',
          preferredDate: '',
          preferredTime: TIME_WINDOWS[0],
          message: '',
          consentGiven: false,
          website: '',
        });
      } else if (response.errors) {
        setErrors(response.errors as ValidationErrors);
      } else if (
        response.code === 'BACKEND_NOT_CONFIGURED' ||
        response.code === 'BACKEND_PERSISTENCE_UNAVAILABLE'
      ) {
        trackEvent('appointment_whatsapp_prepared', { treatment: form.treatment });
        setSubmitResult({
          type: 'whatsapp_ready',
          message:
            'Your complete appointment details have been formatted below. Click Send on WhatsApp to send all filled information directly to Naraina Dental Centre.',
          whatsappMessage,
          whatsappUrl,
        });
      } else {
        setSubmitResult({
          type: 'error',
          message: response.message || 'Unable to submit your enquiry right now.',
        });
      }
    } catch {
      setSubmitResult({
        type: 'whatsapp_ready',
        message:
          'Your appointment details are ready below. Send them directly on WhatsApp or call the clinic.',
        whatsappMessage,
        whatsappUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const today = getTodayIsoDate();
  const inputBase =
    'mt-1.5 block w-full rounded-xl border border-[#123B63]/18 bg-white px-4 py-3 text-sm text-[#243447] placeholder:text-[#667085]/60 focus:border-[#2477B8] focus:ring-2 focus:ring-[#2477B8]/15 focus:outline-none transition-shadow';

  return (
    <div className="rounded-3xl border border-[#123B63]/10 bg-white p-6 sm:p-9 clinic-card-shadow">
      <div className="mb-7 pb-6 border-b border-[#123B63]/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#21A6A1]">
          Online Appointment Enquiry
        </p>
        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
          Request Your Dental Consultation
        </h2>
        <p className="mt-2 text-sm text-[#667085] leading-relaxed">
          Fill in your preferred clinic branch, treatment, date, and contact details. Confirmed time
          slots are finalized once Naraina Dental Centre contacts you.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="appt-website">Leave empty</label>
          <input
            id="appt-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
            1. Patient Contact Information
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="appt-fullName" className="block text-sm font-medium text-[#123B63]">
                Patient Name <span className="text-red-600">*</span>
              </label>
              <input
                id="appt-fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'appt-fullName-err' : undefined}
                placeholder="Enter patient name"
                className={inputBase}
              />
              {errors.fullName && (
                <p id="appt-fullName-err" className="mt-1.5 text-xs text-red-700">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="appt-phone" className="block text-sm font-medium text-[#123B63]">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                id="appt-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'appt-phone-err' : undefined}
                placeholder="+91 98XXXXXXXX"
                className={`${inputBase} tabular-nums`}
              />
              {errors.phone && (
                <p id="appt-phone-err" className="mt-1.5 text-xs text-red-700">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="appt-email" className="block text-sm font-medium text-[#123B63]">
                Email <span className="text-xs font-normal text-[#667085]">(Optional)</span>
              </label>
              <input
                id="appt-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'appt-email-err' : undefined}
                placeholder="name@example.com"
                className={inputBase}
              />
              {errors.email && (
                <p id="appt-email-err" className="mt-1.5 text-xs text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="appt-branch" className="block text-sm font-medium text-[#123B63]">
                Clinic Branch <span className="text-red-600">*</span>
              </label>
              <select
                id="appt-branch"
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
                aria-invalid={Boolean(errors.branch)}
                className={inputBase}
              >
                <option value={CLINIC_CONFIG.branches[0].name}>
                  Primary Branch – A-17 B2, Shindi Colony, Naraina Vihar
                </option>
                <option value={CLINIC_CONFIG.branches[1].name}>
                  Second Branch – WZ-435 A, Naraina
                </option>
              </select>
              {errors.branch && (
                <p className="mt-1.5 text-xs text-red-700">{errors.branch}</p>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2 space-y-5 border-t border-[#123B63]/10">
          <p className="pt-3 text-xs font-semibold uppercase tracking-wider text-[#2477B8]">
            2. Treatment &amp; Preferred Visit Window
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="appt-treatment" className="block text-sm font-medium text-[#123B63]">
                Treatment <span className="text-red-600">*</span>
              </label>
              <select
                id="appt-treatment"
                value={form.treatment}
                onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                aria-invalid={Boolean(errors.treatment)}
                className={inputBase}
              >
                <option value="General Consultation">General Consultation</option>
                {TREATMENTS.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
              {errors.treatment && (
                <p className="mt-1.5 text-xs text-red-700">{errors.treatment}</p>
              )}
            </div>

            <div>
              <label htmlFor="appt-date" className="block text-sm font-medium text-[#123B63]">
                Preferred Date <span className="text-red-600">*</span>
              </label>
              <input
                id="appt-date"
                type="date"
                required
                min={today}
                value={form.preferredDate}
                onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? 'appt-date-err' : undefined}
                className={`${inputBase} tabular-nums`}
              />
              {errors.preferredDate && (
                <p id="appt-date-err" className="mt-1.5 text-xs text-red-700">
                  {errors.preferredDate}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="appt-time" className="block text-sm font-medium text-[#123B63]">
                Preferred Time <span className="text-red-600">*</span>
              </label>
              <select
                id="appt-time"
                value={form.preferredTime}
                onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                className={inputBase}
              >
                {TIME_WINDOWS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.preferredTime && (
                <p className="mt-1.5 text-xs text-red-700">{errors.preferredTime}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="appt-message" className="block text-sm font-medium text-[#123B63]">
              Message <span className="text-xs font-normal text-[#667085]">(Optional)</span>
            </label>
            <textarea
              id="appt-message"
              rows={3}
              maxLength={1200}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share preferred callback times or brief enquiry notes (avoid sensitive medical records)."
              className={inputBase}
            />
          </div>
        </div>

        <div className="pt-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consentGiven}
              onChange={(e) => setForm({ ...form, consentGiven: e.target.checked })}
              aria-invalid={Boolean(errors.consentGiven)}
              className="mt-1 h-4 w-4 rounded border-[#123B63]/30 text-[#123B63] focus:ring-[#2477B8]"
            />
            <span className="text-xs leading-relaxed text-[#667085]">
              I consent to submitting my contact details for the purpose of scheduling an appointment
              enquiry with Dr. Archana Sharma at Naraina Dental Centre. I understand that submitting
              this form does not automatically confirm an appointment until the clinic contacts me.
            </span>
          </label>
          {errors.consentGiven && (
            <p className="mt-1.5 text-xs text-red-700">{errors.consentGiven}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#123B63] px-7 py-3.5 text-sm font-semibold text-white shadow-xs hover:bg-[#2477B8] disabled:opacity-60 transition-colors duration-150 min-h-[46px]"
        >
          {backendStatus?.firestoreConfigured ? (
            <>
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? 'Submitting Enquiry...' : 'Submit Appointment Request'}</span>
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {submitting ? 'Preparing WhatsApp Enquiry...' : 'Prepare & Send on WhatsApp'}
              </span>
            </>
          )}
        </button>
      </form>

      {submitResult && (
        <div ref={resultRef} className="mt-7">
          {submitResult.type === 'whatsapp_ready' ? (
            <div
              role="status"
              className="rounded-2xl border border-[#21A6A1]/40 bg-[#F4F8FC] p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#21A6A1] text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-bold text-[#123B63]">
                    Ready to Send on WhatsApp
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#243447] leading-relaxed">
                    {submitResult.message}
                  </p>

                  {submitResult.whatsappMessage && (
                    <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[#123B63]/12 bg-white p-4 font-sans text-xs sm:text-sm leading-relaxed text-[#243447]">
                      {submitResult.whatsappMessage}
                    </pre>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {submitResult.whatsappUrl && (
                      <a
                        href={submitResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            source: 'appointment_form_submit',
                            treatment: form.treatment,
                          })
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#21A6A1] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#198B87] transition-colors min-h-[44px]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send All Details on WhatsApp</span>
                      </a>
                    )}

                    {submitResult.whatsappMessage && (
                      <button
                        type="button"
                        onClick={() => handleCopyMessage(submitResult.whatsappMessage!)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#123B63]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#123B63] hover:bg-[#F4F8FC] min-h-[42px]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#21A6A1]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    )}

                    <a
                      href={CLINIC_CONFIG.contact.phoneHref}
                      onClick={() =>
                        trackEvent('phone_click', { source: 'appointment_whatsapp_card' })
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#123B63]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#123B63] hover:bg-[#F4F8FC] tabular-nums min-h-[42px]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#21A6A1]" aria-hidden="true" />
                      <span>Call {CLINIC_CONFIG.contact.phone}</span>
                    </a>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs font-medium text-[#667085] hover:text-[#123B63] underline ml-auto"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              role="alert"
              className={`rounded-2xl border p-4 text-sm ${
                submitResult.type === 'success'
                  ? 'border-[#21A6A1]/40 bg-[#21A6A1]/10 text-[#123B63]'
                  : 'border-red-300 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-3">
                {submitResult.type === 'success' ? (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#21A6A1]"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                <div>
                  <p className="font-semibold">
                    {submitResult.type === 'success'
                      ? 'Appointment Request Received'
                      : 'Submission Failed'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed">{submitResult.message}</p>
                  {submitResult.enquiryId && (
                    <p className="mt-2 font-mono text-xs tabular-nums">
                      Enquiry Reference: {submitResult.enquiryId}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
