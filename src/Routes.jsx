import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import DoctorDiscoveryLandingPage from './pages/doctor-discovery-landing-page';
import AppointmentBookingForm from './pages/appointment-booking-form';
import DoctorProfileDetailPage from './pages/doctor-profile-detail-page';
import AppointmentConfirmationPage from './pages/appointment-confirmation-page';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AppointmentBookingForm />} />
        <Route path="/doctor-discovery-landing-page" element={<DoctorDiscoveryLandingPage />} />
        <Route path="/appointment-booking-form" element={<AppointmentBookingForm />} />
        <Route path="/doctor-profile-detail-page" element={<DoctorProfileDetailPage />} />
        <Route path="/appointment-confirmation-page" element={<AppointmentConfirmationPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
