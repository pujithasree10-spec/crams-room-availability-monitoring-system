import React from 'react';
import { StudentRoomView } from '../types';
import { CheckCircle2, XCircle } from 'lucide-react';

interface RoomCardProps {
  room: StudentRoomView;
  onSelectRoom?: (roomNumber: string) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onSelectRoom }) => {
  const isAvailable = room.status === 'Available';

  const handleClick = () => {
    if (onSelectRoom) {
      onSelectRoom(room.roomNumber);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && onSelectRoom) {
      e.preventDefault();
      onSelectRoom(room.roomNumber);
    }
  };

  const roomTypeLabel = room.roomType 
    ? room.roomType.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())
    : 'Classroom';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="group p-4 rounded-xl bg-white dark:bg-[#20181d] border border-[#f2c7c7] dark:border-[#3d2630] hover:border-[#ffb7c5] dark:hover:border-[#ffb7c5] shadow-xs hover:shadow-md transition-all duration-150 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#ffb7c5]"
      title={`Click to view schedule details for Room ${room.roomNumber}`}
    >
      {/* Top: Room Number + Status */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight group-hover:text-[#ffb7c5] transition-colors">
          {room.roomNumber}
        </h3>

        <span
          className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider ${
            isAvailable
              ? 'bg-[#cce7c9] text-[#164e2a] border border-[#b2dcb0] shadow-xs'
              : 'bg-[#f2c7c7] text-[#5c202a] border border-[#e2a6a6]'
          }`}
        >
          {isAvailable ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-[#164e2a]" />
          ) : (
            <XCircle className="w-3.5 h-3.5 text-[#5c202a]" />
          )}
          <span>{room.status}</span>
        </span>
      </div>

      {/* Below: Classroom/Lab tag & Block/Floor */}
      <div className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-[#f2c7c7]/30 dark:bg-[#ffb7c5]/15 text-slate-800 dark:text-[#f2c7c7] border border-[#f2c7c7] dark:border-[#ffb7c5]/30">
          {roomTypeLabel}
        </span>
        <span>•</span>
        <span>{room.buildingId}, {room.floorNumber === 0 ? 'Ground Floor' : `Floor ${room.floorNumber}`}</span>
      </div>
    </div>
  );
};
