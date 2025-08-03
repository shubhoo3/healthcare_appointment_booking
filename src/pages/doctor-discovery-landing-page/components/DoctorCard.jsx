import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const DoctorCard = ({ doctor }) => {
  const getAvailabilityStatus = () => {
    return doctor?.isAvailable ? 'Available' : 'Busy';
  };

  const getAvailabilityColor = () => {
    return doctor?.isAvailable ? 'text-success' : 'text-muted-foreground';
  };

  const getAvailabilityDotColor = () => {
    return doctor?.isAvailable ? 'bg-success' : 'bg-muted-foreground';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 healthcare-shadow-card hover:shadow-lg healthcare-transition group">
      <div className="flex flex-col space-y-4">
        {/* Doctor Image */}
        <div className="relative">
          <div className="w-full h-48 overflow-hidden rounded-lg bg-muted">
            <Image
              src={doctor?.profileImage}
              alt={`Dr. ${doctor?.name}`}
              className="w-full h-full object-cover group-hover:scale-105 healthcare-transition-slow"
            />
          </div>
          
          {/* Availability Indicator */}
          <div className="absolute top-3 right-3 flex items-center space-x-1 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full border border-border">
            <div className={`w-2 h-2 rounded-full ${getAvailabilityDotColor()}`}></div>
            <span className={`text-xs font-medium ${getAvailabilityColor()}`}>
              {getAvailabilityStatus()}
            </span>
          </div>
        </div>

        {/* Doctor Info */}
        <div className="space-y-2">
          <div>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary healthcare-transition">
              Dr. {doctor?.name}
            </h3>
            <p className="text-sm text-muted-foreground">{doctor?.specialization}</p>
          </div>

          {/* Experience & Rating */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>{doctor?.experience} years exp.</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} className="text-warning fill-current" />
              <span>{doctor?.rating}</span>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="MapPin" size={14} />
            <span>{doctor?.location}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link to={`/doctor-profile-detail-page?doctorId=${doctor?.id}`} className="w-full">
          <Button
            variant={doctor?.isAvailable ? "default" : "outline"}
            size="default"
            fullWidth
            iconName="ArrowRight"
            iconPosition="right"
            className="healthcare-transition"
          >
            {doctor?.isAvailable ? 'View Profile' : 'View Details'}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;