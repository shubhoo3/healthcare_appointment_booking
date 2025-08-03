import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const AppointmentSummaryCard = ({ doctor, selectedSlot }) => {
  const mockDoctor = {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialization: "Cardiologist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
    experience: "15 years",
    hospital: "City General Hospital"
  };

  const mockSlot = {
    date: "2025-08-05",
    time: "10:30 AM",
    duration: "30 minutes"
  };

  const displayDoctor = doctor || mockDoctor;
  const displaySlot = selectedSlot || mockSlot;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6 healthcare-shadow-card">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-lg overflow-hidden">
            <Image 
              src={displayDoctor?.image} 
              alt={displayDoctor?.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {displayDoctor?.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">
            {displayDoctor?.specialization} • {displayDoctor?.experience}
          </p>
          <div className="flex items-center space-x-1 mb-3">
            <Icon name="MapPin" size={14} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{displayDoctor?.hospital}</span>
          </div>
          
          <div className="bg-accent rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {formatDate(displaySlot?.date)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {displaySlot?.time} • {displaySlot?.duration}
                  </p>
                </div>
              </div>
              
              <button className="text-primary hover:text-primary/80 healthcare-transition">
                <Icon name="Edit2" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentSummaryCard;