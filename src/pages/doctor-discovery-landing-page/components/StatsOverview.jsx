import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ totalDoctors, availableDoctors, specializations }) => {
  const stats = [
    {
      label: 'Total Doctors',
      value: totalDoctors,
      icon: 'Users',
      color: 'text-primary'
    },
    {
      label: 'Available Now',
      value: availableDoctors,
      icon: 'UserCheck',
      color: 'text-success'
    },
    {
      label: 'Specializations',
      value: specializations,
      icon: 'Stethoscope',
      color: 'text-secondary'
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-4 text-center healthcare-shadow-card">
          <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-muted mb-2 ${stat?.color}`}>
            <Icon name={stat?.icon} size={16} />
          </div>
          <div className="text-lg font-semibold text-foreground">{stat?.value}</div>
          <div className="text-xs text-muted-foreground">{stat?.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;