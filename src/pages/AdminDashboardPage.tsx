import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  MessageSquareText,
  Settings,
  ShieldAlert,
  Stethoscope,
  UserRound,
  Building2,
} from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { BLOG_ARTICLES } from '../data/blog';
import { GALLERY_ITEMS } from '../data/gallery';
import { TREATMENTS } from '../data/treatments';
import { BackendStatusResponse, fetchAdminStatus } from '../services/api';
import { SeoHead } from '../components/SeoHead';

type AdminSectionId =
  | 'overview'
  | 'appointments'
  | 'treatments'
  | 'blog'
  | 'gallery'
  | 'doctor'
  | 'clinic'
  | 'reviews'
  | 'settings';

const ADMIN_SECTIONS: { id: AdminSectionId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointment Enquiries', icon: Calendar },
  { id: 'treatments', label: 'Treatments', icon: Stethoscope },
  { id: 'blog', label: 'Blog Posts', icon: FileText },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'doctor', label: 'Doctor Profile', icon: UserRound },
  { id: 'clinic', label: 'Clinic Information', icon: Building2 },
  { id: 'reviews', label: 'Reviews', icon: MessageSquareText },
  { id: 'settings', label: 'Website Settings', icon: Settings },
];

export function AdminDashboardPage() {
  const [adminStatus, setAdminStatus] = useState<BackendStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [previewStructure, setPreviewStructure] = useState(false);
  const [activeSection, setActiveSection] = useState<AdminSectionId>('overview');
  const [enquiryFilter, setEnquiryFilter] = useState<'All' | 'Pending' | 'Contacted' | 'Confirmed' | 'Cancelled'>('All');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryDate, setEnquiryDate] = useState('');

  useEffect(() => {
    fetchAdminStatus()
      .then((res) => {
        setAdminStatus(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const isConfigured = Boolean(adminStatus?.configured);

  return (
    <>
      <SeoHead
        title="Clinic Admin Portal | Dr. Archana Sharma"
        description="Protected clinic administration portal for managing appointments, treatments, and verified clinic details."
        canonicalPath="/admin/"
        noindex
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Top Auth & Configuration Gate */}
        <div className="rounded-2xl border border-[#123B63]/15 bg-[#F4F8FC] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white border border-[#123B63]/12 text-[#123B63]">
                <Lock className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#21A6A1]">Protected Clinic Portal</p>
                <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#123B63]">
                  Clinic Admin Dashboard
                </h1>
                <p className="mt-2 text-sm text-[#667085] max-w-2xl">
                  Administrative authentication and live Firestore mutations require Firebase
                  Authentication, Firestore database provisioning, and verified admin security
                  rules.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                disabled={!isConfigured}
                title={
                  isConfigured
                    ? 'Sign in with Firebase Auth'
                    : 'Firebase Authentication is not configured yet'
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123B63] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{isConfigured ? 'Sign In with Google' : 'Firebase Auth Not Configured'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewStructure((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-lg border border-[#123B63]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#123B63] hover:bg-[#123B63] hover:text-white transition-colors min-h-[44px]"
              >
                {previewStructure ? 'Hide Structure Preview' : 'Inspect Dashboard Structure'}
              </button>
            </div>
          </div>

          {/* Setup Checklist */}
          {!loading && !isConfigured && (
            <div className="mt-6 rounded-xl border border-amber-300 bg-white p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                <div className="space-y-3 text-sm">
                  <div>
                    <h2 className="font-display font-semibold text-[#123B63]">
                      Setup Required Before Admin Login &amp; Live Edits
                    </h2>
                    <p className="mt-1 text-xs text-[#667085]">
                      Firebase provisioning was skipped or credentials are not set. No authentication
                      or database writes are active right now.
                    </p>
                  </div>
                  <ol className="list-decimal pl-5 space-y-1.5 text-xs text-[#243447]">
                    <li>
                      Provision a Firebase project with <strong>Firebase Authentication</strong>{' '}
                      (Google Sign-In) and <strong>Cloud Firestore</strong>.
                    </li>
                    <li>
                      Configure environment variables:{' '}
                      <code className="font-mono bg-[#F4F8FC] px-1.5 py-0.5 rounded">
                        FIREBASE_PROJECT_ID
                      </code>
                      ,{' '}
                      <code className="font-mono bg-[#F4F8FC] px-1.5 py-0.5 rounded">
                        FIREBASE_WEB_API_KEY
                      </code>
                      ,{' '}
                      <code className="font-mono bg-[#F4F8FC] px-1.5 py-0.5 rounded">
                        FIREBASE_AUTH_DOMAIN
                      </code>
                      , and{' '}
                      <code className="font-mono bg-[#F4F8FC] px-1.5 py-0.5 rounded">
                        ADMIN_ALLOWLIST_EMAILS
                      </code>
                      .
                    </li>
                    <li>
                      Deploy strict <code className="font-mono">firestore.rules</code> restricting{' '}
                      <code className="font-mono">appointments</code> reads/updates and CMS writes
                      strictly to verified admin emails.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Read-Only Structural Blueprint of All 9 Admin Sections */}
        {previewStructure && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <aside className="lg:col-span-3 rounded-2xl border border-[#123B63]/12 bg-white p-3">
              <p className="px-3 py-2 text-xs font-semibold text-[#667085]">
                Dashboard Sections (Read-Only Structure)
              </p>
              <nav aria-label="Admin dashboard sections" className="mt-1 space-y-1">
                {ADMIN_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const active = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setActiveSection(sec.id)}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors min-h-[40px] ${
                        active
                          ? 'bg-[#123B63] text-white'
                          : 'text-[#243447] hover:bg-[#F4F8FC]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <section className="lg:col-span-9 rounded-2xl border border-[#123B63]/12 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#123B63]/10">
                <div>
                  <p className="text-xs font-medium text-amber-700 flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read-Only Structural Preview — Database Not Connected</span>
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#123B63]">
                    {ADMIN_SECTIONS.find((s) => s.id === activeSection)?.label}
                  </h2>
                </div>
              </div>

              <div className="mt-6">
                {activeSection === 'overview' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-xl border border-[#123B63]/12 p-4">
                      <p className="text-xs text-[#667085]">Proposed Treatment Pages</p>
                      <p className="mt-1 font-mono text-2xl font-bold text-[#123B63] tabular-nums">
                        {TREATMENTS.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#123B63]/12 p-4">
                      <p className="text-xs text-[#667085]">Educational Draft Articles</p>
                      <p className="mt-1 font-mono text-2xl font-bold text-[#123B63] tabular-nums">
                        {BLOG_ARTICLES.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#123B63]/12 p-4">
                      <p className="text-xs text-[#667085]">Live Firestore Enquiries</p>
                      <p className="mt-1 font-mono text-2xl font-bold text-[#667085] tabular-nums">
                        Not Connected
                      </p>
                    </div>
                  </div>
                )}

                {activeSection === 'appointments' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="admin-enquiry-search" className="sr-only">
                          Search enquiries
                        </label>
                        <input
                          id="admin-enquiry-search"
                          type="search"
                          value={enquirySearch}
                          onChange={(e) => setEnquirySearch(e.target.value)}
                          placeholder="Search by patient name, phone, or treatment..."
                          className="w-full rounded-lg border border-[#123B63]/20 px-3.5 py-2 text-sm focus:border-[#2477B8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="admin-enquiry-date" className="sr-only">
                          Filter by preferred date
                        </label>
                        <input
                          id="admin-enquiry-date"
                          type="date"
                          value={enquiryDate}
                          onChange={(e) => setEnquiryDate(e.target.value)}
                          className="w-full rounded-lg border border-[#123B63]/20 px-3.5 py-2 text-sm tabular-nums focus:border-[#2477B8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {(['All', 'Pending', 'Contacted', 'Confirmed', 'Cancelled'] as const).map(
                        (st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setEnquiryFilter(st)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-medium border ${
                              enquiryFilter === st
                                ? 'bg-[#123B63] text-white border-[#123B63]'
                                : 'bg-[#F4F8FC] text-[#243447] border-[#123B63]/10'
                            }`}
                          >
                            {st}
                          </button>
                        ),
                      )}
                    </div>
                    <div className="rounded-xl border border-[#123B63]/12 bg-[#F4F8FC]/60 p-8 text-center">
                      <p className="text-sm font-semibold text-[#123B63]">
                        No Live Enquiries Loaded (Filter: {enquiryFilter})
                      </p>
                      <p className="mt-1 text-xs text-[#667085]">
                        Once Firebase Firestore and authenticated admin rules are configured, live
                        patient appointment requests will populate here for status updates.
                      </p>
                    </div>
                  </div>
                )}

                {activeSection === 'treatments' && (
                  <div className="divide-y divide-[#123B63]/10 border border-[#123B63]/12 rounded-xl">
                    {TREATMENTS.map((t) => (
                      <div key={t.id} className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="font-medium text-[#123B63]">{t.name}</span>
                        <span className="text-xs text-[#667085]">
                          {t.publishedByClinic ? 'Confirmed' : 'Pending Clinic Confirmation'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeSection === 'blog' && (
                  <div className="divide-y divide-[#123B63]/10 border border-[#123B63]/12 rounded-xl">
                    {BLOG_ARTICLES.map((b) => (
                      <div key={b.id} className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="font-medium text-[#123B63]">{b.title}</span>
                        <span className="text-xs text-[#667085]">{b.category} · Draft</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeSection === 'gallery' && (
                  <div className="divide-y divide-[#123B63]/10 border border-[#123B63]/12 rounded-xl">
                    {GALLERY_ITEMS.map((g) => (
                      <div key={g.id} className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="font-medium text-[#123B63]">{g.title}</span>
                        <span className="text-xs text-[#667085]">{g.category}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeSection === 'doctor' && (
                  <dl className="divide-y divide-[#123B63]/10 border border-[#123B63]/12 rounded-xl text-sm">
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Doctor Name</dt>
                      <dd className="text-[#667085]">{CLINIC_CONFIG.doctorName}</dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Profession &amp; Experience</dt>
                      <dd className="text-[#243447] font-medium">
                        {CLINIC_CONFIG.doctorProfile.profession} ·{' '}
                        {CLINIC_CONFIG.doctorProfile.experience}
                      </dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Qualifications</dt>
                      <dd className="text-[#667085]">
                        {CLINIC_CONFIG.doctorProfile.qualifications}
                      </dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Registration Details</dt>
                      <dd className="text-[#667085]">
                        {CLINIC_CONFIG.doctorProfile.registrationNumber}
                      </dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Specialization</dt>
                      <dd className="text-[#667085]">
                        {CLINIC_CONFIG.doctorProfile.specialization}
                      </dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Awards &amp; Certifications</dt>
                      <dd className="text-[#667085]">
                        {CLINIC_CONFIG.doctorProfile.awardsAndCertifications}
                      </dd>
                    </div>
                  </dl>
                )}

                {activeSection === 'clinic' && (
                  <dl className="divide-y divide-[#123B63]/10 border border-[#123B63]/12 rounded-xl text-sm">
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Primary Branch</dt>
                      <dd className="text-[#243447] text-right">
                        {CLINIC_CONFIG.branches[0].address}
                      </dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Second Branch</dt>
                      <dd className="text-[#243447] text-right">
                        {CLINIC_CONFIG.branches[1].address}
                      </dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Phone &amp; WhatsApp</dt>
                      <dd className="text-[#243447] tabular-nums">{CLINIC_CONFIG.contact.phone}</dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Email</dt>
                      <dd className="text-[#243447]">{CLINIC_CONFIG.contact.email}</dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Opening Hours</dt>
                      <dd className="text-[#243447]">
                        {CLINIC_CONFIG.contact.timings} ({CLINIC_CONFIG.contact.sundayStatus})
                      </dd>
                    </div>
                  </dl>
                )}

                {activeSection === 'reviews' && (
                  <div className="space-y-3 text-sm text-[#667085]">
                    <p>
                      Document-reported rating:{' '}
                      <strong className="text-[#123B63]">
                        {CLINIC_CONFIG.reviewsSummary.documentReportedRating} / 5 (
                        {CLINIC_CONFIG.reviewsSummary.documentReportedCount} reviews)
                      </strong>{' '}
                      from <code className="font-mono text-xs">{CLINIC_CONFIG.reviewsSummary.sourceDocument}</code>.
                    </p>
                    <p>
                      Upload the review source PDF and connect Firebase Firestore to publish
                      verified individual testimonials after checking the live Google profile.
                    </p>
                  </div>
                )}

                {activeSection === 'settings' && (
                  <dl className="divide-y divide-[#123B63]/10 border border-[#123B63]/12 rounded-xl text-sm">
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Primary Domain</dt>
                      <dd className="font-mono text-xs text-[#667085]">{CLINIC_CONFIG.domain}</dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">GA4 Measurement ID</dt>
                      <dd className="font-mono text-xs text-[#667085]">
                        {CLINIC_CONFIG.analytics.ga4MeasurementId || 'Not configured'}
                      </dd>
                    </div>
                    <div className="p-4 flex justify-between gap-4">
                      <dt className="font-medium text-[#123B63]">Google Tag Manager ID</dt>
                      <dd className="font-mono text-xs text-[#667085]">
                        {CLINIC_CONFIG.analytics.gtmId || 'Not configured'}
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  );
}
