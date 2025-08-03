import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep = 2, totalSteps = 3 }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-foreground">Booking Progress</span>
        <span className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</span>
      </div>
      <div className="flex items-center space-x-2">
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          
          return (
            <React.Fragment key={stepNumber}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                isCompleted 
                  ? 'bg-primary border-primary' 
                  : isCurrent 
                    ? 'bg-primary border-primary' :'bg-background border-border'
              }`}>
                {isCompleted ? (
                  <Icon name="Check" size={16} className="text-primary-foreground" />
                ) : (
                  <span className={`text-sm font-medium ${
                    isCurrent ? 'text-primary-foreground' : 'text-muted-foreground'
                  }`}>
                    {stepNumber}
                  </span>
                )}
              </div>
              {stepNumber < totalSteps && (
                <div className={`flex-1 h-0.5 ${
                  stepNumber < currentStep ? 'bg-primary' : 'bg-border'
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
        <span>Select Doctor</span>
        <span>Book Appointment</span>
        <span>Confirmation</span>
      </div>
    </div>
  );
};

export default ProgressIndicator;