import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { CLINIC_PHOTOS } from '../data/clinicPhotos';
import { TREATMENTS } from '../data/treatments';
import { trackEvent } from '../utils/analytics';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#123B63]/10 bg-[#F4F8FC] text-[#243447]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Clinic Identity */}
          <div>
            <Link to="/" className="inline-flex items-start gap-3 group">
              <picture className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#123B63]/15 bg-[#045689]">
                <source srcSet={CLINIC_PHOTOS.clinicBrandLogo.webpSrc} type="image/webp" />
                <img
                  src={CLINIC_PHOTOS.clinicBrandLogo.jpgSrc}
                  alt="Naraina Dental Center Logo"
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </picture>
              <span className="font-display text-base font-bold text-[#123B63] group-hover:text-[#2477B8] leading-snug">
                {CLINIC_CONFIG.clinicName}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#667085]">
              Dental care led by Dr. Archana Sharma (Dental Surgeon, 25+ years experience) across
              two clinics in Naraina Vihar and Naraina, New Delhi.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-xs text-[#667085]">
              <Link to="/privacy-policy/" className="hover:text-[#123B63] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions/" className="hover:text-[#123B63] transition-colors">
                Terms and Conditions
              </Link>
              <Link to="/admin/" className="hover:text-[#123B63] transition-colors">
                Clinic Admin Portal
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#123B63]">Quick Links</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#667085]">
              <li>
                <Link to="/" className="hover:text-[#2477B8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about/" className="hover:text-[#2477B8] transition-colors">
                  About Doctor
                </Link>
              </li>
              <li>
                <Link to="/dental-treatments/" className="hover:text-[#2477B8] transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link to="/facilities/" className="hover:text-[#2477B8] transition-colors">
                  Our Clinic &amp; Facilities
                </Link>
              </li>
              <li>
                <Link to="/gallery/" className="hover:text-[#2477B8] transition-colors">
                  Clinic Gallery
                </Link>
              </li>
              <li>
                <Link to="/reviews/" className="hover:text-[#2477B8] transition-colors">
                  Patient Reviews
                </Link>
              </li>
              <li>
                <Link to="/blog/" className="hover:text-[#2477B8] transition-colors">
                  Dental Health Blog
                </Link>
              </li>
              <li>
                <Link to="/appointment/" className="hover:text-[#2477B8] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact/" className="hover:text-[#2477B8] transition-colors">
                  Contact Clinic
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Dental Treatments */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#123B63]">Dental Treatments</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#667085]">
              {TREATMENTS.map((treatment) => (
                <li key={treatment.id}>
                  <Link
                    to={`/dental-treatments/${treatment.slug}/`}
                    className="hover:text-[#2477B8] transition-colors"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Branches & Verified Contact Details */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#123B63]">
              Clinic Locations &amp; Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#667085]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#123B63]">Primary Branch:</strong>{' '}
                  {CLINIC_CONFIG.branches[0].address}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2477B8]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#123B63]">Second Branch:</strong>{' '}
                  {CLINIC_CONFIG.branches[1].address}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('phone_click', { source: 'footer' })}
                  className="hover:text-[#123B63] tabular-nums font-medium text-[#243447]"
                >
                  {CLINIC_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_CONFIG.contact.email}`}
                  className="hover:text-[#123B63] break-all"
                >
                  {CLINIC_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#21A6A1]" aria-hidden="true" />
                <div>
                  <p>{CLINIC_CONFIG.contact.timings}</p>
                  <p className="text-xs">{CLINIC_CONFIG.contact.sundayStatus}</p>
                </div>
              </li>
            </ul>

            <div className="mt-4 pt-3 border-t border-[#123B63]/10 text-xs text-[#667085]">
              {CLINIC_CONFIG.branches[0].googleMapsUrl ? (
                <a
                  href={CLINIC_CONFIG.branches[0].googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#2477B8] hover:underline"
                >
                  <span>View Clinic on Google Maps (360° View)</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span>Google Maps links pending verification — editable in clinic config.</span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#123B63]/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#667085]">
          <p>
            © {currentYear} {CLINIC_CONFIG.clinicName}. All rights reserved.
          </p>
          <p>
            Website appointment enquiries are subject to clinic confirmation. Medical content is
            educational only.
          </p>
        </div>
      </div>
    </footer>
  );
}
