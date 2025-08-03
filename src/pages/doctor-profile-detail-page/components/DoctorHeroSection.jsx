import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const DoctorHeroSection = ({ doctor }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'text-success bg-success/10';
      case 'Busy':
        return 'text-warning bg-warning/10';
      case 'Offline':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="px-4 md:px-6 py-6">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
          {/* Doctor Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-border">
                <Image
                  src={doctor?.image}
                  alt={`Dr. ${doctor?.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={`absolute -bottom-1 -right-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doctor?.status)}`}>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${doctor?.status === 'Available' ? 'bg-success' : doctor?.status === 'Busy' ? 'bg-warning' : 'bg-error'}`}></div>
                  <span>{doctor?.status}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">
              Dr. {doctor?.name}
            </h1>
            <p className="text-lg text-muted-foreground mb-3">
              {doctor?.specialization}
            </p>
            
            {/* Rating */}
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-3">
              <div className="flex items-center space-x-1">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={16}
                    className={i < Math.floor(doctor?.rating) ? 'text-warning fill-current' : 'text-muted-foreground'}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {doctor?.rating} ({doctor?.reviewCount} reviews)
              </span>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center justify-center md:justify-start space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={16} />
                <span>{doctor?.experience} years exp.</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={16} />
                <span>{doctor?.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorHeroSection;