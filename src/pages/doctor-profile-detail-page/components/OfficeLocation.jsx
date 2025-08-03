import React from 'react';
import Icon from '../../../components/AppIcon';

const OfficeLocation = ({ doctor }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 healthcare-shadow-card">
      <h2 className="text-lg font-semibold text-foreground mb-6">Office Location</h2>
      <div className="space-y-4">
        {/* Address */}
        <div className="flex items-start space-x-3">
          <Icon name="MapPin" size={20} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-foreground">Address</h3>
            <p className="text-sm text-muted-foreground">{doctor?.address}</p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start space-x-3">
          <Icon name="Phone" size={20} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-foreground">Phone</h3>
            <p className="text-sm text-muted-foreground">{doctor?.phone}</p>
          </div>
        </div>

        {/* Office Hours */}
        <div className="flex items-start space-x-3">
          <Icon name="Clock" size={20} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-foreground">Office Hours</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              {doctor?.officeHours?.map((hours, index) => (
                <div key={index} className="flex justify-between">
                  <span>{hours?.days}</span>
                  <span>{hours?.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Map */}
      <div className="mt-6">
        <div className="w-full h-48 rounded-lg overflow-hidden border border-border">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title={`${doctor?.name} Office Location`}
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${doctor?.coordinates?.lat},${doctor?.coordinates?.lng}&z=15&output=embed`}
          />
        </div>
      </div>
      {/* Action Buttons */}
      <div className="mt-4 flex space-x-3">
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 healthcare-transition">
          <Icon name="Navigation" size={16} />
          <span className="text-sm font-medium">Get Directions</span>
        </button>
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 healthcare-transition">
          <Icon name="Phone" size={16} />
          <span className="text-sm font-medium">Call Office</span>
        </button>
      </div>
    </div>
  );
};

export default OfficeLocation;