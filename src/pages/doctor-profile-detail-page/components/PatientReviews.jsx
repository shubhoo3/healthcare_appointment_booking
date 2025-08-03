import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PatientReviews = ({ reviews }) => {
  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 healthcare-shadow-card">
      <h2 className="text-lg font-semibold text-foreground mb-6">Patient Reviews</h2>
      <div className="space-y-6">
        {reviews?.map((review) => (
          <div key={review?.id} className="border-b border-border last:border-b-0 pb-6 last:pb-0">
            <div className="flex items-start space-x-4">
              {/* Patient Avatar */}
              <div className="w-10 h-10 rounded-full overflow-hidden bg-accent flex-shrink-0">
                <Image
                  src={review?.patientAvatar}
                  alt={review?.patientName}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1">
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-foreground">{review?.patientName}</h3>
                    <p className="text-xs text-muted-foreground">{formatDate(review?.date)}</p>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={14}
                        className={i < review?.rating ? 'text-warning fill-current' : 'text-muted-foreground'}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Review Text */}
                <p className="text-sm text-foreground leading-relaxed mb-3">
                  {review?.comment}
                </p>
                
                {/* Treatment Type */}
                {review?.treatmentType && (
                  <div className="flex items-center space-x-2">
                    <Icon name="Stethoscope" size={14} className="text-primary" />
                    <span className="text-xs text-muted-foreground">
                      Treatment: {review?.treatmentType}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* View More Reviews */}
      <div className="mt-6 text-center">
        <button className="text-primary hover:text-primary/80 text-sm font-medium healthcare-transition">
          View All Reviews
        </button>
      </div>
    </div>
  );
};

export default PatientReviews;