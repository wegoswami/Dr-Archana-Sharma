import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Calendar, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_CONFIG } from '../config/clinic';
import { CLINIC_PHOTOS } from '../data/clinicPhotos';
import { trackEvent } from '../utils/analytics';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Doctor', to: '/about/' },
  { label: 'Treatments', to: '/dental-treatments/' },
  { label: 'Our Clinic', to: '/facilities/' },
  { label: 'Gallery', to: '/gallery/' },
  { label: 'Patient Reviews', to: '/reviews/' },
  { label: 'Contact', to: '/contact/' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-50 border-b border-[#123B63]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-[72px]">
        {/* Zone 1: Brand Logo & Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <picture className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#123B63]/15 bg-[#045689] shadow-xs">
            <source srcSet={CLINIC_PHOTOS.clinicBrandLogo.webpSrc} type="image/webp" />
            <img
              src={CLINIC_PHOTOS.clinicBrandLogo.jpgSrc}
              alt="Naraina Dental Center Logo"
              width={40}
              height={40}
              loading="eager"
              className="h-full w-full object-contain"
            />
          </picture>
          <div className="leading-tight">
            <span className="block font-display text-base sm:text-lg font-bold tracking-tight text-[#123B63] group-hover:text-[#2477B8] transition-colors">
              Dr. Archana Sharma
            </span>
            <span className="hidden xl:block text-[11px] font-medium text-[#21A6A1]">
              Naraina Dental Centre
            </span>
          </div>
        </Link>

        {/* Zone 2: Clean Single-line Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-sm font-medium text-[#243447]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#21A6A1] text-[#123B63] font-semibold'
                    : 'border-transparent text-[#243447] hover:text-[#2477B8] hover:border-[#2477B8]/40'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Prominent Rounded Appointment Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/appointment/"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#123B63] px-5 py-2.5 text-xs xl:text-sm font-semibold text-white shadow-xs hover:bg-[#2477B8] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[42px]"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#123B63]/15 p-2 text-[#123B63] hover:bg-[#F4F8FC] min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#123B63]/10 bg-white px-4 py-5 shadow-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center rounded-xl px-3.5 py-2.5 text-sm font-medium min-h-[44px] transition-colors ${
                    isActive
                      ? 'bg-[#F4F8FC] text-[#123B63] font-semibold'
                      : 'text-[#243447] hover:bg-[#F4F8FC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-4 mt-2 border-t border-[#123B63]/10 flex flex-col gap-2.5">
              <Link
                to="/appointment/"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#123B63] px-4 py-3 text-sm font-semibold text-white hover:bg-[#2477B8] min-h-[44px]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  onClick={() => {
                    trackEvent('phone_click', { source: 'mobile_drawer' });
                    setMobileOpen(false);
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#123B63]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#123B63] min-h-[44px]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#21A6A1]" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent('whatsapp_click', { source: 'mobile_drawer' });
                      setMobileOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#21A6A1] px-3 py-2.5 text-xs font-semibold text-white min-h-[44px]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
