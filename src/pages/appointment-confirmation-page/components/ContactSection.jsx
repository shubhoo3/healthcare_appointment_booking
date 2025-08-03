import React from 'react';
import Button from '../../../components/ui/Button';


const ContactSection = ({ appointmentData }) => {
  const handlePhoneCall = () => {
    window.location.href = `tel:${appointmentData?.doctor?.phone}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${appointmentData?.doctor?.email}?subject=Appointment Inquiry - ${appointmentData?.confirmationNumber}`;
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-4">Need to Make Changes?</h2>
      
      <div className="bg-card border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground mb-4">
          To reschedule or cancel your appointment, please contact the office directly:
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={handlePhoneCall}
            iconName="Phone"
            iconPosition="left"
            fullWidth
            className="justify-start"
          >
            Call Office
          </Button>
          
          <Button
            variant="outline"
            onClick={handleEmail}
            iconName="Mail"
            iconPosition="left"
            fullWidth
            className="justify-start"
          >
            Send Email
          </Button>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Office Hours:</span>
            <span className="text-foreground font-medium">Mon-Fri: 8:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;