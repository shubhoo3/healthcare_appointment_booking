import React from 'react';
import Icon from '../../../components/AppIcon';

const DoctorInfoCard = ({ doctor }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 healthcare-shadow-card">
      <h2 className="text-lg font-semibold text-foreground mb-4">Doctor Information</h2>
      <div className="space-y-4">
        {/* Education */}
        <div className="flex items-start space-x-3">
          <Icon name="GraduationCap" size={20} className="text-primary mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Education</h3>
            <p className="text-sm text-muted-foreground">{doctor?.education}</p>
          </div>
        </div>

        {/* Experience */}
        <div className="flex items-start space-x-3">
          <Icon name="Award" size={20} className="text-primary mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Experience</h3>
            <p className="text-sm text-muted-foreground">{doctor?.experience} years in {doctor?.specialization}</p>
          </div>
        </div>

        {/* Languages */}
        <div className="flex items-start space-x-3">
          <Icon name="Languages" size={20} className="text-primary mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Languages</h3>
            <p className="text-sm text-muted-foreground">{doctor?.languages?.join(', ')}</p>
          </div>
        </div>

        {/* Insurance */}
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-primary mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Insurance Accepted</h3>
            <div className="flex flex-wrap gap-2 mt-1">
              {doctor?.insurance?.map((ins, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-md"
                >
                  {ins}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Consultation Fee */}
        <div className="flex items-start space-x-3">
          <Icon name="DollarSign" size={20} className="text-primary mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Consultation Fee</h3>
            <p className="text-sm text-muted-foreground">${doctor?.consultationFee}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorInfoCard;