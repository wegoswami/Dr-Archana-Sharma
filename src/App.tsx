import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AboutDoctorPage } from './pages/AboutDoctorPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { ContactPage } from './pages/ContactPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { TermsPage } from './pages/TermsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { TreatmentsIndexPage } from './pages/TreatmentsIndexPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutDoctorPage />} />
          <Route path="dental-treatments" element={<TreatmentsIndexPage />} />
          <Route path="dental-treatments/:slug" element={<TreatmentDetailPage />} />
          <Route path="facilities" element={<FacilitiesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="blog" element={<BlogIndexPage />} />
          <Route path="blog/:slug" element={<BlogDetailPage />} />
          <Route path="appointment" element={<AppointmentPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms-and-conditions" element={<TermsPage />} />
          <Route path="admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
