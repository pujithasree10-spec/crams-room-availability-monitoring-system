import React from 'react';
import { CheckAvailability } from './CheckAvailability';

interface DashboardProps {
  onSelectRoom: (roomNumber: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onSelectRoom }) => {
  return (
    <div className="space-y-8 pb-16 bg-transparent text-slate-900 dark:text-slate-100">
      {/* Main Room Availability Explorer (Shows all available rooms) */}
      <section>
        <CheckAvailability onSelectRoom={onSelectRoom} />
      </section>
    </div>
  );
};
