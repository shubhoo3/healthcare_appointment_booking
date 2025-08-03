import React from 'react';
import Button from './Button';


const PrimaryActionButton = ({ 
  children,
  onClick,
  disabled = false,
  loading = false,
  variant = 'default',
  size = 'lg',
  iconName,
  iconPosition = 'right',
  sticky = false,
  fullWidth = false,
  className = ''
}) => {
  const baseClasses = sticky 
    ? 'fixed bottom-4 left-4 right-4 z-40 md:relative md:bottom-auto md:left-auto md:right-auto md:z-auto' :'';

  return (
    <div className={`${baseClasses} ${className}`}>
      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        fullWidth={fullWidth || sticky}
        iconName={iconName}
        iconPosition={iconPosition}
        className="healthcare-shadow-card"
      >
        {children}
      </Button>
    </div>
  );
};

export default PrimaryActionButton;