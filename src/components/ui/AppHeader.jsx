import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const AppHeader = ({ showBackButton = false, backDestination = '/', title = '' }) => {
  const location = useLocation();

  const getPageTitle = () => {
    if (title) return title;
    
    switch (location.pathname) {
      case '/doctor-discovery-landing-page':
        return 'Find Your Doctor';
      case '/doctor-profile-detail-page':
        return 'Doctor Profile';
      case '/appointment-booking-form':
        return 'Book Appointment';
      case '/appointment-confirmation-page':
        return 'Appointment Confirmed';
      default:
        return 'HealthCare Booking';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border healthcare-shadow-card">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <div className="flex items-center space-x-4">
          {showBackButton && (
            <Link
              to={backDestination}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-accent healthcare-transition"
              aria-label="Go back"
            >
              <Icon name="ArrowLeft" size={20} className="text-foreground" />
            </Link>
          )}
          
          <Link to="/doctor-discovery-landing-page" className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Icon name="Heart" size={24} className="text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-semibold text-foreground">HealthCare</h1>
              <p className="text-xs text-muted-foreground">Appointment Booking</p>
            </div>
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <h2 className="hidden md:block text-lg font-medium text-foreground">
            {getPageTitle()}
          </h2>
          
          <div className="flex items-center space-x-2">
            <button className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-accent healthcare-transition">
              <Icon name="Bell" size={20} className="text-muted-foreground" />
            </button>
            
            <button className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-accent healthcare-transition">
              <Icon name="User" size={20} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;