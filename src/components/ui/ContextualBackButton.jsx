import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const ContextualBackButton = ({ 
  destination, 
  label = 'Back', 
  onClick,
  className = '' 
}) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (onClick) {
      e?.preventDefault();
      onClick();
    } else if (destination) {
      // Use Link navigation
    } else {
      e?.preventDefault();
      navigate(-1);
    }
  };

  const buttonContent = (
    <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg border border-border bg-card hover:bg-accent healthcare-transition ${className}`}>
      <Icon name="ArrowLeft" size={16} className="text-muted-foreground" />
      <span className="text-sm font-medium text-foreground">{label}</span>
    </div>
  );

  if (destination && !onClick) {
    return (
      <Link to={destination} className="inline-block">
        {buttonContent}
      </Link>
    );
  }

  return (
    <button onClick={handleClick} className="inline-block">
      {buttonContent}
    </button>
  );
};

export default ContextualBackButton;