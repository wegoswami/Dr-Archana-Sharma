import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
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
  const { status: backendStatus, loading: statusLoading } = useBackendStatus();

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
  const [result, setResult] = useState<{
    type: 'success' | 'error' | 'setup_required';
    message: string;
  } | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact/' },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    const validationErrors = validateContactInput(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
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
        setResult({ type: 'setup_required', message: response.message });
      } else {
        setResult({
          type: 'error',
          message: response.message || 'Unable to submit message.',
        });
      }
    } catch {
      setResult({
        type: 'error',
        message: 'Network error while sending message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Dr. Archana Sharma – Naraina Dental Centre | Naraina Vihar, New Delhi"
        description="Contact Dr. Archana Sharma – Naraina Dental Centre across two Naraina branches. Call +91-9811759289, WhatsApp, or email drarchanasharma24@gmail.com. Open Mon–Sat 9:30 AM – 8:00 PM."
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
                        Google Maps &amp; Clinic 360° Photosphere
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                        Open the supplied Google Maps link to view Naraina Dental Centre&apos;s
                        verified location and 360° clinic photosphere imagery.
                      </p>
                      <a
                        href={CLINIC_CONFIG.maps.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#123B63] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[40px]"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Google Maps Clinic View</span>
                      </a>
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

              {!statusLoading && backendStatus && !backendStatus.firestoreConfigured && (
                <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-xs text-amber-950 flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <p>
                    Database storage is pending Firebase configuration. For immediate assistance,
                    call{' '}
                    <a href={CLINIC_CONFIG.contact.phoneHref} className="font-semibold underline">
                      {CLINIC_CONFIG.contact.phone}
                    </a>{' '}
                    or message via WhatsApp.
                  </p>
                </div>
              )}

              {result && (
                <div
                  role="alert"
                  className={`mt-5 rounded-xl border p-4 text-sm flex items-start gap-3 ${
                    result.type === 'success'
                      ? 'border-[#21A6A1]/40 bg-[#21A6A1]/10 text-[#123B63]'
                      : result.type === 'setup_required'
                        ? 'border-amber-300 bg-amber-50 text-amber-950'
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
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123B63] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] disabled:opacity-60 transition-colors min-h-[44px]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
