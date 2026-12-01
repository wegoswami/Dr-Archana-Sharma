import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { trackPageView } from '../utils/analytics';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { FloatingWhatsAppButton } from './WhatsAppAction';

export function Layout() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const timer = window.setTimeout(() => {
      trackPageView(`${pathname}${search}`, document.title);
    }, 50);
    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#243447]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#123B63] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
