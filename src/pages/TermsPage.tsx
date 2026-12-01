import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function TermsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms and Conditions', path: '/terms-and-conditions/' },
  ];

  return (
    <>
      <SeoHead
        title="Terms & Conditions | Dr. Archana Sharma – Naraina Dental"
        description="Review the website terms of use, educational dental content disclaimer, and appointment enquiry guidelines for Dr. Archana Sharma – Naraina Dental Centre."
        canonicalPath="/terms-and-conditions/"
        breadcrumbs={breadcrumbs}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} />

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-sm text-[#667085]">
          Clinic: Dr. Archana Sharma · Naraina Vihar, New Delhi, Delhi, India
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#243447]">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              1. Appointment Enquiries Require Clinic Confirmation
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Submitting an appointment request through this website or via WhatsApp does not
              guarantee or automatically confirm an appointment slot. Availability is confirmed only
              after the clinic team contacts you directly.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              2. Educational Information Disclaimer
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Treatment overviews, FAQs, and dental health articles published on this website are
              provided strictly for general patient education. They do not constitute a diagnosis,
              personalized medical advice, or a guarantee of specific clinical outcomes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              3. Emergency Dental Care
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Online enquiry forms are not monitored for urgent medical emergencies. In the event of
              severe facial swelling, uncontrolled bleeding, or acute trauma, seek immediate
              in-person medical or emergency dental attention.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#123B63]">
              4. Editable Clinic Information
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#667085]">
              Placeholder sections marked as pending clinic confirmation—including treatment
              availability, consultation timings, and contact details—are updated as verified by
              Dr. Archana Sharma&apos;s practice.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
