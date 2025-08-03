import React from 'react';
import Button from '../../../components/ui/Button';

const SpecializationFilter = ({ specializations, activeFilters, onFilterToggle, onClearFilters }) => {
  const getFilterCount = () => activeFilters?.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">Filter by Specialization</h3>
        {getFilterCount() > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Clear ({getFilterCount()})
          </Button>
        )}
      </div>
      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
        {specializations?.map((specialization) => {
          const isActive = activeFilters?.includes(specialization);
          return (
            <Button
              key={specialization}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterToggle(specialization)}
              className={`whitespace-nowrap flex-shrink-0 healthcare-transition ${
                isActive 
                  ? 'bg-primary text-primary-foreground border-primary' 
                  : 'bg-card text-foreground border-border hover:bg-accent'
              }`}
            >
              {specialization}
              {isActive && (
                <span className="ml-1 bg-primary-foreground text-primary rounded-full w-4 h-4 flex items-center justify-center text-xs font-medium">
                  ✓
                </span>
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default SpecializationFilter;