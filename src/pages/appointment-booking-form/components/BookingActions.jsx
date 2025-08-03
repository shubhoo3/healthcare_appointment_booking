import React from 'react';
import Button from '../../../components/ui/Button';
import ContextualBackButton from '../../../components/ui/ContextualBackButton';

const BookingActions = ({ 
  isFormValid, 
  isSubmitting, 
  onSubmit, 
  onBack 
}) => {
  return (
    <div className="space-y-4">
      {/* Desktop Actions */}
      <div className="hidden md:flex md:items-center md:justify-between md:pt-6 md:border-t md:border-border">
        <ContextualBackButton
          destination="/doctor-profile-detail-page"
          label="Back to Doctor Profile"
          onClick={onBack}
        />
        
        <Button
          variant="default"
          size="lg"
          onClick={onSubmit}
          disabled={!isFormValid || isSubmitting}
          loading={isSubmitting}
          iconName="Calendar"
          iconPosition="left"
          className="min-w-[200px]"
        >
          {isSubmitting ? 'Booking Appointment...' : 'Confirm Appointment'}
        </Button>
      </div>

      {/* Mobile Actions - Sticky Bottom */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40">
        <div className="space-y-3">
          <Button
            variant="default"
            size="lg"
            onClick={onSubmit}
            disabled={!isFormValid || isSubmitting}
            loading={isSubmitting}
            fullWidth
            iconName="Calendar"
            iconPosition="left"
          >
            {isSubmitting ? 'Booking Appointment...' : 'Confirm Appointment'}
          </Button>
          
          <Button
            variant="outline"
            size="default"
            onClick={onBack}
            fullWidth
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Back to Doctor Profile
          </Button>
        </div>
      </div>

      {/* Mobile spacing to prevent content overlap */}
      <div className="md:hidden h-32" />
    </div>
  );
};

export default BookingActions;