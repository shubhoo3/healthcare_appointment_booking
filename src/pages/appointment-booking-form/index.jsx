import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AppHeader from '../../components/ui/AppHeader';
import ProgressIndicator from './components/ProgressIndicator';
import AppointmentSummaryCard from './components/AppointmentSummaryCard';
import PatientInformationForm from './components/PatientInformationForm';
import BookingActions from './components/BookingActions';

const AppointmentBookingForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    reason: '',
    reasonOther: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get doctor and slot data from navigation state or use mock data
  const doctorData = location.state?.doctor || {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialization: "Cardiologist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
    experience: "15 years",
    hospital: "City General Hospital"
  };

  const selectedSlot = location.state?.selectedSlot || {
    date: "2025-08-05",
    time: "10:30 AM",
    duration: "30 minutes"
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const handleFormChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormValidation = (isValid) => {
    setIsFormValid(isValid);
  };

  const handleSubmit = async () => {
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create appointment data
      const appointmentData = {
        id: `APT-${Date.now()}`,
        doctor: doctorData,
        patient: {
          name: formData?.fullName,
          email: formData?.email,
          phone: formData?.phone
        },
        appointment: {
          date: selectedSlot?.date,
          time: selectedSlot?.time,
          duration: selectedSlot?.duration,
          reason: formData?.reason === 'other' ? formData?.reasonOther : 
                  formData?.reason?.replace('-', ' ')?.replace(/\b\w/g, l => l?.toUpperCase())
        },
        status: 'confirmed',
        bookingDate: new Date()?.toISOString(),
        confirmationNumber: `HC${Math.random()?.toString(36)?.substr(2, 8)?.toUpperCase()}`
      };

      // Navigate to confirmation page with appointment data
      navigate('/appointment-confirmation-page', {
        state: { appointmentData },
        replace: true
      });

    } catch (error) {
      console.error('Booking failed:', error);
      setErrors({
        submit: 'Failed to book appointment. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate('/doctor-profile-detail-page', {
      state: { doctor: doctorData }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader 
        showBackButton={true}
        backDestination="/doctor-profile-detail-page"
        title="Book Appointment"
      />
      <main className="pt-16">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <ProgressIndicator currentStep={2} totalSteps={3} />
          
          <AppointmentSummaryCard 
            doctor={doctorData}
            selectedSlot={selectedSlot}
          />
          
          <div className="bg-card border border-border rounded-lg p-6 mb-6 healthcare-shadow-card">
            <PatientInformationForm
              formData={formData}
              onFormChange={handleFormChange}
              errors={errors}
              onValidation={handleFormValidation}
            />
            
            {errors?.submit && (
              <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive">{errors?.submit}</p>
              </div>
            )}
          </div>
          
          <BookingActions
            isFormValid={isFormValid}
            isSubmitting={isSubmitting}
            onSubmit={handleSubmit}
            onBack={handleBack}
          />
        </div>
      </main>
    </div>
  );
};

export default AppointmentBookingForm;