import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_CONFIG,
  formatContactWhatsAppMessage,
} from '../config/clinic';
import { useBackendStatus } from '../hooks/useBackendStatus';
import { submitContactEnquiry } from '../services/api';
import { trackEvent } from '../utils/analytics';
import {
  ContactFormInput,
  ContactValidationErrors,
  validateContactInput,
} from '../utils/validation';
import { BranchCards } from '../components/BranchCards';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppButton } from '../components/WhatsAppAction';

export function ContactPage() {
  const { status: backendStatus } = useBackendStatus();

  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    phone: '',
    email: '',
    subject: 'General Clinic Enquiry',
    message: '',
    consentGiven: false,
    website: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<{
    type: 'success' | 'whatsapp_ready' | 'error';
    message: string;
    whatsappMessage?: string;
    whatsappUrl?: string | null;
  } | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact/' },
  ];

  const handleCopy = async (text: string) => {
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
    setResult(null);
    setCopied(false);
    const validationErrors = validateContactInput(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const whatsappMessage = formatContactWhatsAppMessage(form);
    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    try {
      const response = await submitContactEnquiry(form);
      if (response.ok) {
        trackEvent('contact_form_submit');
        setResult({
          type: 'success',
          message: 'Your message has been received. The clinic team will follow up shortly.',
        });
        setForm({
          name: '',
          phone: '',
          email: '',
          subject: 'General Clinic Enquiry',
          message: '',
          consentGiven: false,
          website: '',
        });
      } else if (response.errors) {
        setErrors(response.errors as ContactValidationErrors);
      } else if (
        response.code === 'BACKEND_NOT_CONFIGURED' ||
        response.code === 'BACKEND_PERSISTENCE_UNAVAILABLE'
      ) {
        trackEvent('contact_whatsapp_prepared');
        setResult({
          type: 'whatsapp_ready',
          message:
            'Your message has been formatted below. Click Send on WhatsApp to message all details directly to Naraina Dental Centre.',
          whatsappMessage,
          whatsappUrl,
        });
      } else {
        setResult({
          type: 'error',
          message: response.message || 'Unable to submit message.',
        });
      }
    } catch {
      setResult({
        type: 'whatsapp_ready',
        message: 'Your message is ready below to send directly on WhatsApp.',
        whatsappMessage,
        whatsappUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Naraina Dental Centre | Dr. Archana Sharma, Delhi"
        description="Contact Dr. Archana Sharma across Naraina Vihar (A-17 B2) & Naraina (WZ-435 A). Open Mon–Sat 10 AM–2 PM & 4–8 PM (Sun Closed). Call +91-9811759289."
        canonicalPath="/contact/"
        breadcrumbs={breadcrumbs}
        includeDentistSchema
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#21A6A1]">Naraina Vihar &amp; Naraina, New Delhi</p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
              Contact Naraina Dental Centre
            </h1>
            <p className="mt-3 text-base text-[#667085]">
              Call, message on WhatsApp, or visit either of Dr. Archana Sharma&apos;s two branches in
              Naraina, New Delhi.
            </p>
          </div>
        </div>

        {/* Two Branches Showcase */}
        <section aria-labelledby="branches-heading">
          <h2 id="branches-heading" className="font-display text-xl font-bold text-[#123B63] mb-5">
            Clinic Branches
          </h2>
          <BranchCards />
        </section>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Verified Contact Details & Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-[#123B63]/10 bg-[#F4F8FC] p-6 sm:p-7 space-y-5 clinic-card-shadow">
              <div>
                <h2 className="font-display text-xl font-bold text-[#123B63]">
                  Direct Contact &amp; Hours
                </h2>
                <p className="text-sm text-[#667085]">
                  {CLINIC_CONFIG.doctorName} · {CLINIC_CONFIG.doctorProfile.profession}
                </p>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#123B63]">Phone &amp; WhatsApp</dt>
                    <dd className="mt-0.5 tabular-nums">
                      <a
                        href={CLINIC_CONFIG.contact.phoneHref}
                        onClick={() => trackEvent('phone_click', { source: 'contact_page' })}
                        className="font-medium text-[#2477B8] hover:underline"
                      >
                        {CLINIC_CONFIG.contact.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#123B63]">Email</dt>
                    <dd className="mt-0.5 break-all">
                      <a
                        href={`mailto:${CLINIC_CONFIG.contact.email}`}
                        className="font-medium text-[#2477B8] hover:underline"
                      >
                        {CLINIC_CONFIG.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#123B63]">Opening Hours</dt>
                    <dd className="text-[#243447] mt-0.5">{CLINIC_CONFIG.contact.timings}</dd>
                    <dd className="text-[#667085] text-xs mt-0.5">
                      {CLINIC_CONFIG.contact.sundayStatus}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#123B63]/10 flex flex-col gap-3">
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="primary"
                  source="contact_page"
                  className="w-full"
                />
                <Link
                  to="/appointment/"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#123B63] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[44px]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Go to Appointment Form</span>
                </Link>
              </div>
            </div>

            {/* Google Maps Embed or Direct Photosphere Link */}
            <div className="rounded-3xl border border-[#123B63]/10 bg-white overflow-hidden clinic-card-shadow">
              {CLINIC_CONFIG.maps.googleMapsEmbedUrl ? (
                <iframe
                  title="Dr. Archana Sharma Clinic Location Map"
                  src={CLINIC_CONFIG.maps.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : CLINIC_CONFIG.maps.googleMapsUrl ? (
                <div className="p-6 bg-[#F4F8FC]/60">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#123B63]/12 text-[#2477B8]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#123B63]">
                        Google Maps Directions &amp; 360° Clinic View
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                        Get turn-by-turn Google Maps directions to our Primary Branch in Naraina
                        Vihar (A-17 B2) or explore the clinic&apos;s 360° photosphere view.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <a
                          href={CLINIC_CONFIG.maps.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#123B63] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[40px]"
                        >
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Get Directions (Naraina Vihar)</span>
                        </a>
                        {CLINIC_CONFIG.maps.googleBusinessProfileUrl && (
                          <a
                            href={CLINIC_CONFIG.maps.googleBusinessProfileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[#123B63]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#123B63] hover:bg-[#F4F8FC] transition-colors min-h-[40px]"
                          >
                            <span>360° Clinic Photosphere</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center bg-[#F4F8FC]/60">
                  <MapPin className="mx-auto h-7 w-7 text-[#2477B8]" aria-hidden="true" />
                  <h3 className="mt-2 font-display text-base font-semibold text-[#123B63]">
                    Google Maps Embed Placeholder
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                    Supply verified Google Maps URLs or embed links in clinic configuration.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#123B63]/10 bg-white p-6 sm:p-8 clinic-card-shadow">
              <h2 className="font-display text-2xl font-bold text-[#123B63]">Send a Message</h2>
              <p className="mt-2 text-sm text-[#667085]">
                Have a general question about either clinic branch or dental treatments? Send an
                enquiry below or call {CLINIC_CONFIG.contact.phone}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave blank</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#123B63]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-[#123B63]/20 px-3.5 py-2.5 text-sm focus:border-[#2477B8] focus:outline-none"
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#123B63]"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-[#123B63]/20 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#2477B8] focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#123B63]"
                    >
                      Email <span className="text-xs font-normal text-[#667085]">(Optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-[#123B63]/20 px-3.5 py-2.5 text-sm focus:border-[#2477B8] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#123B63]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-[#123B63]/20 px-3.5 py-2.5 text-sm focus:border-[#2477B8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#123B63]"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 block w-full rounded-lg border border-[#123B63]/20 px-3.5 py-2.5 text-sm focus:border-[#2477B8] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consentGiven}
                      onChange={(e) => setForm({ ...form, consentGiven: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-[#123B63]/30 text-[#123B63]"
                    />
                    <span className="text-xs leading-relaxed text-[#667085]">
                      I consent to sharing my contact details so Naraina Dental Centre can respond
                      to my enquiry.
                    </span>
                  </label>
                  {errors.consentGiven && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.consentGiven}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] disabled:opacity-60 transition-colors min-h-[44px]"
                >
                  {backendStatus?.firestoreConfigured ? (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{submitting ? 'Preparing WhatsApp...' : 'Prepare & Send on WhatsApp'}</span>
                    </>
                  )}
                </button>
              </form>

              {result && result.type === 'whatsapp_ready' && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#21A6A1]/40 bg-[#F4F8FC] p-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#21A6A1] text-white">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-base font-bold text-[#123B63]">
                        Ready to Send on WhatsApp
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#243447] leading-relaxed">
                        {result.message}
                      </p>
                      {result.whatsappMessage && (
                        <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-[#123B63]/12 bg-white p-3.5 font-sans text-xs leading-relaxed text-[#243447]">
                          {result.whatsappMessage}
                        </pre>
                      )}
                      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                        {result.whatsappUrl && (
                          <a
                            href={result.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackEvent('whatsapp_click', { source: 'contact_form_submit' })
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#21A6A1] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#198B87] transition-colors min-h-[42px]"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Send All Details on WhatsApp</span>
                          </a>
                        )}
                        {result.whatsappMessage && (
                          <button
                            type="button"
                            onClick={() => handleCopy(result.whatsappMessage!)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#123B63]/20 bg-white px-4 py-2 text-xs font-semibold text-[#123B63] hover:bg-[#F4F8FC] min-h-[40px]"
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
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {result && result.type !== 'whatsapp_ready' && (
                <div
                  role="alert"
                  className={`mt-6 rounded-2xl border p-4 text-sm flex items-start gap-3 ${
                    result.type === 'success'
                      ? 'border-[#21A6A1]/40 bg-[#21A6A1]/10 text-[#123B63]'
                      : 'border-red-300 bg-red-50 text-red-900'
                  }`}
                >
                  {result.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#21A6A1]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  )}
                  <p className="text-xs sm:text-sm leading-relaxed">{result.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
