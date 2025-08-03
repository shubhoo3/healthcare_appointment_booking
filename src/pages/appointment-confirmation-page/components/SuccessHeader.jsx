import React from 'react';
import Icon from '../../../components/AppIcon';

const SuccessHeader = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center w-20 h-20 bg-success rounded-full mx-auto mb-6">
        <Icon name="CheckCircle" size={40} className="text-success-foreground" />
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
        Appointment Confirmed!
      </h1>
      <p className="text-muted-foreground text-sm md:text-base">
        Your appointment has been successfully booked
      </p>
    </div>
  );
};

export default SuccessHeader;