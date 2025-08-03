import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AvailabilityCalendar = ({ doctor, selectedSlot, onSlotSelect }) => {
  const [currentWeek, setCurrentWeek] = useState(0);

  // Generate dates for the next 4 weeks
  const generateWeekDates = (weekOffset) => {
    const dates = [];
    const today = new Date();
    const startDate = new Date(today);
    startDate?.setDate(today?.getDate() + (weekOffset * 7));
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date?.setDate(startDate?.getDate() + i);
      dates?.push(date);
    }
    return dates;
  };

  const weekDates = generateWeekDates(currentWeek);

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
    '05:00 PM', '05:30 PM'
  ];

  const isSlotAvailable = (date, time) => {
    // Mock availability logic - some slots are unavailable
    const dayOfWeek = date?.getDay();
    const hour = parseInt(time?.split(':')?.[0]);
    
    // Weekend availability is limited
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      return hour >= 10 && hour <= 15;
    }
    
    // Some random unavailable slots for realism
    const unavailableSlots = ['10:30 AM', '03:00 PM', '04:30 PM'];
    return !unavailableSlots?.includes(time);
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isToday = (date) => {
    const today = new Date();
    return date?.toDateString() === today?.toDateString();
  };

  const isPast = (date) => {
    const today = new Date();
    today?.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleSlotClick = (date, time) => {
    if (!isSlotAvailable(date, time) || isPast(date)) return;
    
    const slotId = `${date?.toISOString()?.split('T')?.[0]}_${time}`;
    onSlotSelect({
      id: slotId,
      date: date,
      time: time,
      dateString: formatDate(date)
    });
  };

  const isSlotSelected = (date, time) => {
    if (!selectedSlot) return false;
    const slotId = `${date?.toISOString()?.split('T')?.[0]}_${time}`;
    return selectedSlot?.id === slotId;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 healthcare-shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Available Appointments</h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
            disabled={currentWeek === 0}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentWeek(Math.min(3, currentWeek + 1))}
            disabled={currentWeek === 3}
            iconName="ChevronRight"
            iconPosition="right"
          >
            Next
          </Button>
        </div>
      </div>
      {/* Mobile View - Single Day */}
      <div className="block md:hidden">
        <div className="flex overflow-x-auto space-x-2 mb-4 pb-2">
          {weekDates?.map((date, index) => (
            <button
              key={index}
              className={`flex-shrink-0 px-3 py-2 rounded-lg text-center min-w-[80px] ${
                isToday(date)
                  ? 'bg-primary text-primary-foreground'
                  : isPast(date)
                  ? 'bg-muted text-muted-foreground cursor-not-allowed'
                  : 'bg-accent text-accent-foreground hover:bg-accent/80'
              }`}
              disabled={isPast(date)}
            >
              <div className="text-xs font-medium">
                {date?.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="text-sm">
                {date?.getDate()}
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Desktop/Tablet View - Weekly Grid */}
      <div className="hidden md:block">
        <div className="grid grid-cols-7 gap-4 mb-6">
          {weekDates?.map((date, index) => (
            <div
              key={index}
              className={`text-center p-3 rounded-lg ${
                isToday(date)
                  ? 'bg-primary text-primary-foreground'
                  : isPast(date)
                  ? 'bg-muted text-muted-foreground'
                  : 'bg-accent text-accent-foreground'
              }`}
            >
              <div className="text-sm font-medium">
                {date?.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="text-lg font-semibold">
                {date?.getDate()}
              </div>
              <div className="text-xs">
                {date?.toLocaleDateString('en-US', { month: 'short' })}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Time Slots */}
      <div className="space-y-4">
        {weekDates?.map((date, dateIndex) => (
          <div key={dateIndex} className={`${isPast(date) ? 'opacity-50' : ''}`}>
            <h3 className="text-sm font-medium text-foreground mb-3 md:hidden">
              {formatDate(date)}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {timeSlots?.map((time, timeIndex) => {
                const available = isSlotAvailable(date, time) && !isPast(date);
                const selected = isSlotSelected(date, time);
                
                return (
                  <button
                    key={timeIndex}
                    onClick={() => handleSlotClick(date, time)}
                    disabled={!available}
                    className={`p-3 rounded-lg text-sm font-medium healthcare-transition ${
                      selected
                        ? 'bg-primary text-primary-foreground'
                        : available
                        ? 'bg-accent text-accent-foreground hover:bg-accent/80 border border-border'
                        : 'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
            {dateIndex < weekDates?.length - 1 && (
              <div className="border-b border-border mt-4 md:hidden"></div>
            )}
          </div>
        ))}
      </div>
      {selectedSlot && (
        <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              Selected: {selectedSlot?.dateString} at {selectedSlot?.time}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvailabilityCalendar;