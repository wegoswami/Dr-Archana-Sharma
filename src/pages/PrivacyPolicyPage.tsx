import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy/' },
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy | Dr. Archana Sharma – Naraina Dental"
        description="Read the privacy policy for Dr. Archana Sharma – Naraina Dental Centre explaining how patient appointment enquiries and contact details are handled safely."
        canonicalPath="/privacy-policy/"
        breadcrumbs={breadcrumbs}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} />

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#667085]">
          Website: https://drarchanasharma.in/ · Location: Naraina Vihar, New Delhi, India
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#243447]">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              1. Information Collected Through Enquiry Forms
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              When you submit an appointment enquiry or contact request, we ask only for essential
              scheduling details: your full name, phone number, optional email address, preferred
              date and time window, treatment category of interest, and brief enquiry notes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              2. Purpose &amp; Confidentiality
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Enquiry details are used solely by Dr. Archana Sharma&apos;s clinic staff to respond to
              your questions and coordinate appointment availability. Patient enquiry records are
              restricted to authorized clinic staff and are never published publicly.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              3. Avoiding Sensitive Clinical Uploads Online
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Please avoid submitting detailed medical records, Aadhaar numbers, or sensitive
              diagnostic files through open enquiry text boxes. Clinical records can be discussed
              directly during your in-person consultation.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              4. Analytics &amp; Third-Party Messaging
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Optional website analytics (such as Google Analytics 4 or Google Tag Manager) are
              inactive unless explicitly configured with verified tracking IDs. Choosing to message
              the clinic on WhatsApp opens the WhatsApp service subject to WhatsApp&apos;s own
              privacy terms.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
