import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const ActionButtons = () => {
  const navigate = useNavigate();

  const handleBookAnother = () => {
    navigate('/doctor-discovery-landing-page');
  };

  const handleViewDoctors = () => {
    navigate('/doctor-discovery-landing-page');
  };

  return (
    <div className="space-y-3">
      <Button
        variant="default"
        onClick={handleBookAnother}
        iconName="Plus"
        iconPosition="left"
        fullWidth
      >
        Book Another Appointment
      </Button>
      
      <Button
        variant="outline"
        onClick={handleViewDoctors}
        iconName="Search"
        iconPosition="left"
        fullWidth
      >
        Browse All Doctors
      </Button>
    </div>
  );
};

export default ActionButtons;