import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AppHeader from '../../components/ui/AppHeader';
import SuccessHeader from './components/SuccessHeader';
import AppointmentSummaryCard from './components/AppointmentSummaryCard';
import NextStepsSection from './components/NextStepsSection';
import ContactSection from './components/ContactSection';
import ActionButtons from './components/ActionButtons';

const AppointmentConfirmationPage = () => {
  const location = useLocation();
  
  // Mock appointment data - in real app this would come from location.state or API
  const appointmentData = location.state?.appointmentData || {
    confirmationNumber: "HC-2025-001234",
    patientName: "John Smith",
    date: "August 15, 2025",
    time: "10:30 AM",
    doctor: {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialization: "Cardiologist",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
      location: "Heart Care Center",
      fullAddress: "123 Medical Plaza, Suite 200, New York, NY 10001",
      phone: "(555) 123-4567",
      email: "appointments@heartcarecenter.com",
      coordinates: {
        lat: 40.7589,
        lng: -73.9851
      }
    }
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const handleAddToCalendar = () => {
    // Analytics or additional tracking can be added here
    console.log('Calendar event created for appointment:', appointmentData?.confirmationNumber);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader 
        showBackButton={true} 
        backDestination="/doctor-discovery-landing-page"
        title="Appointment Confirmed"
      />
      
      <main className="pt-20 pb-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SuccessHeader />
          
          <AppointmentSummaryCard appointmentData={appointmentData} />
          
          <NextStepsSection 
            appointmentData={appointmentData}
            onAddToCalendar={handleAddToCalendar}
          />
          
          <ContactSection appointmentData={appointmentData} />
          
          <ActionButtons />
          
          {/* Print-friendly styling */}
          <div className="mt-8 text-center">
            <button
              onClick={() => window.print()}
              className="text-sm text-muted-foreground hover:text-foreground healthcare-transition"
            >
              Print Confirmation
            </button>
          </div>
        </div>
      </main>
      
      {/* Print styles */}
      <style jsx>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          body {
            background: white !important;
          }
          
          .bg-card {
            background: white !important;
            border: 1px solid #e5e7eb !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AppointmentConfirmationPage;