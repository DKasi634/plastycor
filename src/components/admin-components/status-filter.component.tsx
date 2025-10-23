import React from 'react';

export type FilterStatus = 'all' | 'active' | 'disabled';

interface StatusFilterProps {
  currentStatus: FilterStatus;
  onStatusChange: (status: FilterStatus) => void;
  className?: string;
}

const StatusFilter: React.FC<StatusFilterProps> = ({
  currentStatus,
  onStatusChange,
  className = ""
}) => {
  const filterOptions = [
    { value: 'all' as FilterStatus, label: 'Tous' },
    { value: 'active' as FilterStatus, label: 'Actifs' },
    { value: 'disabled' as FilterStatus, label: 'Désactivés' }
  ];

  return (
    <div className={`flex gap-2 ${className}`}>
      {filterOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => onStatusChange(option.value)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            currentStatus === option.value
              ? 'bg-primary text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default StatusFilter;

