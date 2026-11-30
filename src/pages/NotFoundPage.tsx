import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) | Dr. Archana Sharma"
        description="The requested page could not be found on drarchanasharma.in."
        canonicalPath="/404"
        noindex
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="font-mono text-sm font-medium text-[#21A6A1] tabular-nums">Error 404</p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#123B63]">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#667085]">
          The page you are looking for may have moved or does not exist. Explore our dental
          treatments or return to the clinic homepage.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#123B63] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            to="/appointment/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#123B63]/20 bg-white px-5 py-3 text-sm font-semibold text-[#123B63] hover:bg-[#F4F8FC] transition-colors min-h-[44px]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </>
  );
}
