import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const NextStepsSection = ({ appointmentData, onAddToCalendar }) => {
  const handleAddToCalendar = () => {
    const startDate = new Date(`${appointmentData.date} ${appointmentData.time}`);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour appointment
    
    const formatDate = (date) => {
      return date?.toISOString()?.replace(/[-:]/g, '')?.split('.')?.[0] + 'Z';
    };

    const calendarData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//HealthCare//Appointment//EN',
      'BEGIN:VEVENT',
      `DTSTART:${formatDate(startDate)}`,
      `DTEND:${formatDate(endDate)}`,
      `SUMMARY:Medical Appointment with ${appointmentData?.doctor?.name}`,
      `DESCRIPTION:Appointment with ${appointmentData?.doctor?.name} (${appointmentData?.doctor?.specialization})\\nConfirmation: ${appointmentData?.confirmationNumber}`,
      `LOCATION:${appointmentData?.doctor?.location}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ]?.join('\n');

    const blob = new Blob([calendarData], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'appointment.ics';
    link?.click();
    URL.revokeObjectURL(url);
    
    if (onAddToCalendar) onAddToCalendar();
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-4">Next Steps</h2>
      <div className="space-y-4">
        <Button
          variant="outline"
          onClick={handleAddToCalendar}
          iconName="Calendar"
          iconPosition="left"
          fullWidth
          className="justify-start"
        >
          Add to Calendar
        </Button>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-start space-x-3 mb-3">
            <Icon name="MapPin" size={20} className="text-primary mt-0.5" />
            <div className="flex-1">
              <h3 className="font-medium text-foreground mb-1">Office Location</h3>
              <p className="text-sm text-muted-foreground mb-3">
                {appointmentData?.doctor?.fullAddress}
              </p>
              <div className="w-full h-32 bg-muted rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title={appointmentData?.doctor?.name + " Office Location"}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${appointmentData?.doctor?.coordinates?.lat},${appointmentData?.doctor?.coordinates?.lng}&z=15&output=embed`}
                  className="border-0"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="FileText" size={20} className="text-primary mt-0.5" />
            <div>
              <h3 className="font-medium text-foreground mb-2">Preparation Instructions</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Bring a valid photo ID and insurance card</li>
                <li>• Arrive 15 minutes early for check-in</li>
                <li>• Complete any required forms beforehand</li>
                <li>• Bring a list of current medications</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NextStepsSection;