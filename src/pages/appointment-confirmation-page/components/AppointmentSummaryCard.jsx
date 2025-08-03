import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const AppointmentSummaryCard = ({ appointmentData }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 healthcare-shadow-card mb-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Appointment Details</h2>
      <div className="flex items-start space-x-4 mb-6">
        <div className="flex-shrink-0">
          <Image
            src={appointmentData?.doctor?.image}
            alt={appointmentData?.doctor?.name}
            className="w-16 h-16 rounded-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground">
            {appointmentData?.doctor?.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-1">
            {appointmentData?.doctor?.specialization}
          </p>
          <div className="flex items-center text-sm text-muted-foreground">
            <Icon name="MapPin" size={14} className="mr-1" />
            {appointmentData?.doctor?.location}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Calendar" size={20} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Date</p>
            <p className="font-medium text-foreground">{appointmentData?.date}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Clock" size={20} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Time</p>
            <p className="font-medium text-foreground">{appointmentData?.time}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="User" size={20} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Patient</p>
            <p className="font-medium text-foreground">{appointmentData?.patientName}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Hash" size={20} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Confirmation #</p>
            <p className="font-medium text-foreground">{appointmentData?.confirmationNumber}</p>
          </div>
        </div>
      </div>
      <div className="bg-muted rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Important Note</p>
            <p className="text-sm text-muted-foreground">
              Please arrive 15 minutes early for check-in. Bring a valid ID and insurance card.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentSummaryCard;