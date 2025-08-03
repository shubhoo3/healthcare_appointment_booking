import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AppHeader from '../../components/ui/AppHeader';
import PrimaryActionButton from '../../components/ui/PrimaryActionButton';
import DoctorHeroSection from './components/DoctorHeroSection';
import DoctorInfoCard from './components/DoctorInfoCard';
import AvailabilityCalendar from './components/AvailabilityCalendar';
import PatientReviews from './components/PatientReviews';
import OfficeLocation from './components/OfficeLocation';

const DoctorProfileDetailPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const doctorId = searchParams?.get('id') || '1';
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Mock doctor data
  const doctorsData = [
    {
      id: '1',
      name: 'Sarah Johnson',
      specialization: 'Cardiologist',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
      status: 'Available',
      rating: 4.8,
      reviewCount: 127,
      experience: 12,
      location: 'New York, NY',
      education: 'MD from Harvard Medical School, Cardiology Fellowship at Mayo Clinic',
      languages: ['English', 'Spanish', 'French'],
      insurance: ['Blue Cross Blue Shield', 'Aetna', 'Cigna', 'UnitedHealth'],
      consultationFee: 250,
      address: '123 Medical Center Drive, Suite 400, New York, NY 10001',
      phone: '(555) 123-4567',
      coordinates: { lat: 40.7589, lng: -73.9851 },
      officeHours: [
        { days: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
        { days: 'Saturday', hours: '10:00 AM - 4:00 PM' },
        { days: 'Sunday', hours: 'Closed' }
      ]
    },
    {
      id: '2',
      name: 'Michael Chen',
      specialization: 'Dermatologist',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
      status: 'Busy',
      rating: 4.9,
      reviewCount: 89,
      experience: 8,
      location: 'Los Angeles, CA',
      education: 'MD from UCLA, Dermatology Residency at Stanford Medical Center',
      languages: ['English', 'Mandarin', 'Cantonese'],
      insurance: ['Kaiser Permanente', 'Blue Cross', 'Anthem', 'Health Net'],
      consultationFee: 200,
      address: '456 Wellness Boulevard, Suite 200, Los Angeles, CA 90210',
      phone: '(555) 987-6543',
      coordinates: { lat: 34.0522, lng: -118.2437 },
      officeHours: [
        { days: 'Monday - Thursday', hours: '8:00 AM - 5:00 PM' },
        { days: 'Friday', hours: '8:00 AM - 3:00 PM' },
        { days: 'Weekend', hours: 'Closed' }
      ]
    }
  ];

  const doctor = doctorsData?.find(d => d?.id === doctorId) || doctorsData?.[0];

  // Mock reviews data
  const reviewsData = [
    {
      id: 1,
      patientName: 'Emily Rodriguez',
      patientAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      date: '2025-07-28',
      comment: `Dr. ${doctor?.name} was incredibly thorough and took the time to explain my condition in detail. The office staff was also very professional and accommodating. I felt completely at ease during my visit.`,
      treatmentType: 'Routine Checkup'
    },
    {
      id: 2,
      patientName: 'James Wilson',
      patientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      date: '2025-07-25',
      comment: `Excellent care and attention to detail. Dr. ${doctor?.name} listened to all my concerns and provided clear treatment options. The appointment was on time and the facility is very clean and modern.`,
      treatmentType: 'Consultation'
    },
    {
      id: 3,
      patientName: 'Maria Garcia',
      patientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 4,
      date: '2025-07-20',
      comment: `Very knowledgeable doctor with great bedside manner. The only minor issue was the wait time, but the quality of care made up for it. Would definitely recommend to others.`,
      treatmentType: 'Follow-up'
    }
  ];

  const handleBookAppointment = () => {
    if (!selectedSlot) {
      alert('Please select an appointment time slot first.');
      return;
    }

    // Navigate to booking form with selected slot data
    const params = new URLSearchParams({
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      date: selectedSlot.date.toISOString(),
      time: selectedSlot.time,
      fee: doctor.consultationFee.toString()
    });

    navigate(`/appointment-booking-form?${params?.toString()}`);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader 
        showBackButton={true} 
        backDestination="/doctor-discovery-landing-page"
        title={`Dr. ${doctor?.name}`}
      />
      <main className="pt-16 pb-20 md:pb-8">
        {/* Hero Section */}
        <DoctorHeroSection doctor={doctor} />

        <div className="px-4 md:px-6 py-6 space-y-6">
          {/* Doctor Information */}
          <DoctorInfoCard doctor={doctor} />

          {/* Availability Calendar */}
          <AvailabilityCalendar 
            doctor={doctor}
            selectedSlot={selectedSlot}
            onSlotSelect={setSelectedSlot}
          />

          {/* Patient Reviews */}
          <PatientReviews reviews={reviewsData} />

          {/* Office Location */}
          <OfficeLocation doctor={doctor} />
        </div>
      </main>
      {/* Sticky Book Appointment Button */}
      <PrimaryActionButton
        onClick={handleBookAppointment}
        disabled={!selectedSlot}
        sticky={true}
        iconName="Calendar"
        iconPosition="left"
      >
        {selectedSlot ? `Book Appointment - $${doctor?.consultationFee}` : 'Select Time Slot'}
      </PrimaryActionButton>
    </div>
  );
};

export default DoctorProfileDetailPage;