import React, { useState, useMemo, useEffect } from 'react';
import { Building2, Clock, ArrowLeft, AlertCircle, Search, Sparkles } from 'lucide-react';
import { dbService } from '../services/db';
import { DayOfWeek, Room } from '../types';
import { DAYS_OF_WEEK, MASTER_SLOT_TIMETABLE } from '../data/slotSchedule';

interface RoomDetailsProps {
  roomNumber: string;
  onBack: () => void;
}

export const RoomDetails: React.FC<RoomDetailsProps> = ({ roomNumber, onBack }) => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Tuesday');

  // Find all matching rooms (e.g., if user searched "405" or "412", matches AB1-405, AB2-405, CB-405)
  const matchingRooms = useMemo(() => {
    return dbService.searchRooms(roomNumber);
  }, [roomNumber]);

  const [activeRoomIndex, setActiveRoomIndex] = useState<number>(0);

  // Reset active room index if roomNumber search changes
  useEffect(() => {
    setActiveRoomIndex(0);
  }, [roomNumber]);

  const room: Room | undefined = matchingRooms[activeRoomIndex] || dbService.getRoomByNumber(roomNumber);

  // Classrooms only have theory slots (A, B, C, D, E, F, G), labs only have lab slots (L1+L2, etc.)
  const daySlots = useMemo(() => {
    if (!room) return [];
    if (room.roomType === 'lab') {
      return MASTER_SLOT_TIMETABLE.filter(s => s.day === selectedDay && s.category === 'lab');
    }
    return MASTER_SLOT_TIMETABLE.filter(s => s.day === selectedDay && s.category === 'theory');
  }, [selectedDay, room]);

  const fullRoomTimetable = useMemo(() => {
    if (!room) return [];
    return dbService.getFullRoomTimetable(room.roomNumber, selectedDay);
  }, [room, selectedDay]);

  // If room is not found at all
  if (!room) {
    return (
      <div className="p-10 rounded-2xl bg-white dark:bg-[#20181d] text-slate-900 dark:text-white border border-[#f2c7c7] dark:border-[#38262f] shadow-xs text-center space-y-4">
        <Building2 className="w-12 h-12 text-[#ffb7c5] mx-auto" />
        <div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">Room "{roomNumber}" Not Found</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-md mx-auto font-medium">
            No matching room or facility was found in the campus directory. Please verify the room number or check general classroom availability.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2 bg-[#ffb7c5] hover:bg-[#fa9fb1] text-slate-900 text-xs font-bold rounded-lg transition-colors shadow-xs cursor-pointer border border-[#e89ca9]"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const isNonClassroom = room.roomType !== 'classroom' && room.roomType !== 'lab';

  const roomTypeLabel = room.roomType === 'dept_office' 
    ? 'Department Office'
    : room.roomType === 'faculty_cabin'
    ? 'Faculty Cabin'
    : room.roomType === 'washroom'
    ? 'Washroom Facility'
    : room.roomType === 'storage_room'
    ? 'Storage Facility'
    : room.roomType === 'server_room'
    ? 'Server Room'
    : room.roomType.replace('_', ' ');

  // Direct, specific description based on room category
  const floorText = room ? (room.floorNumber === 0 ? 'Ground Floor' : `Floor ${room.floorNumber}`) : '';

  const getNonClassroomNotice = () => {
    switch (room.roomType) {
      case 'washroom':
        return {
          title: 'Washroom Facility Notice',
          desc: `Room ${room.roomNumber} is a Washroom Facility for hygiene and sanitation in Building ${room.buildingId} (${floorText}). It is strictly a washroom facility and is not a classroom or study area.`
        };
      case 'storage_room':
        return {
          title: 'Storage Room Notice',
          desc: `Room ${room.roomNumber} is a Storage Facility used for campus equipment, maintenance supplies, and inventory in Building ${room.buildingId} (${floorText}). Unauthorized entry is prohibited.`
        };
      case 'dept_office':
        return {
          title: 'Department Office Notice',
          desc: `Room ${room.roomNumber} is a Department Administrative Office in Building ${room.buildingId} (${floorText}). It is strictly reserved for official administrative and academic work.`
        };
      case 'faculty_cabin':
        return {
          title: 'Faculty Cabin Notice',
          desc: `Room ${room.roomNumber} is a private Faculty Cabin in Building ${room.buildingId} (${floorText}). Reserved for faculty research, administrative work, and scheduled academic consultations.`
        };
      case 'server_room':
        return {
          title: 'Server Room Notice',
          desc: `Room ${room.roomNumber} is a Server & Network Infrastructure Room in Building ${room.buildingId} (${floorText}). Restricted strictly to authorized IT engineers.`
        };
      case 'seminar_hall':
        return {
          title: 'Seminar Hall Notice',
          desc: `Room ${room.roomNumber} is a Seminar & Event Hall in Building ${room.buildingId} (${floorText}). Reserved for official guest lectures, university functions, and department conferences.`
        };
      default:
        return {
          title: `${roomTypeLabel} Notice`,
          desc: `Room ${room.roomNumber} is a ${roomTypeLabel} in Building ${room.buildingId} (${floorText}) and is not an active classroom.`
        };
    }
  };

  const notice = getNonClassroomNotice();

  return (
    <div className="space-y-6 pb-16 bg-transparent text-slate-900 dark:text-white">
      
      {/* Navigation Top: Back to Home */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-[#ffb7c5] hover:text-[#e07588] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      {/* Multiple Block Matches Banner (e.g. if user searched "405" or "412") */}
      {matchingRooms.length > 1 && (
        <div className="p-4 rounded-xl bg-white dark:bg-[#20181d] border border-[#f2c7c7] dark:border-[#38262f] shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-white">
            <Search className="w-4 h-4 text-[#ffb7c5]" />
            <span>Found {matchingRooms.length} rooms matching "{roomNumber}" across academic blocks:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {matchingRooms.map((mRoom, idx) => (
              <button
                key={mRoom.id}
                type="button"
                onClick={() => setActiveRoomIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeRoomIndex === idx
                    ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                    : 'bg-white dark:bg-[#261d23] text-slate-800 dark:text-slate-200 border border-[#f2c7c7] dark:border-[#38262f] hover:border-[#ffb7c5]'
                }`}
              >
                Room {mRoom.roomNumber} ({mRoom.buildingId})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Room Overview Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#20181d] border border-[#f2c7c7] dark:border-[#38262f] shadow-xs flex items-center justify-between gap-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-xl bg-[#ffb7c5]/25 dark:bg-[#ffb7c5]/15 text-slate-900 dark:text-[#ffb7c5] flex items-center justify-center font-black text-xl border border-[#f2c7c7] dark:border-[#ffb7c5]/30 shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Room {room.roomNumber}
              </h1>
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#f2c7c7]/35 dark:bg-[#ffb7c5]/15 text-slate-900 dark:text-[#ffb7c5] border border-[#f2c7c7] dark:border-[#ffb7c5]/30">
                {roomTypeLabel}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-medium">
              Building {room.buildingId} • {room.floorNumber === 0 ? 'Ground Floor' : `Floor ${room.floorNumber}`}
            </p>
          </div>
        </div>
      </div>

      {/* Non-Classroom Facility Notice */}
      {isNonClassroom ? (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#20181d] border-2 border-[#f2c7c7] dark:border-[#38262f] shadow-xs space-y-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-6 h-6 text-[#ffb7c5] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {notice.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed font-medium">
                {notice.desc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 bg-[#ffb7c5] hover:bg-[#fa9fb1] text-slate-900 text-xs font-bold rounded-lg shadow-xs inline-flex items-center space-x-2 transition-colors cursor-pointer border border-[#e89ca9]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Available Classrooms</span>
          </button>
        </div>
      ) : (
        /* Classroom Timetable View */
        <div className="space-y-6">
          
          {/* Day Selector Tabs */}
          <div className="flex items-center justify-between border-b border-[#f2c7c7]/60 dark:border-[#38262f] pb-3 overflow-x-auto">
            <div className="flex items-center space-x-2 min-w-max">
              {DAYS_OF_WEEK.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedDay === day
                      ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                      : 'bg-white dark:bg-[#20181d] text-slate-700 dark:text-slate-300 border border-[#f2c7c7] dark:border-[#38262f] hover:bg-[#f2c7c7]/20'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Slot Visual Timeline Grid */}
          <div className="space-y-4">
            <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <Clock className="w-4 h-4 text-[#ffb7c5]" />
              <span>Timetable Timeline for {selectedDay}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {daySlots.map((slot) => {
                const entry = fullRoomTimetable.find(tt => tt.slotCode.includes(slot.code));
                const isOccupied = !!entry;

                return (
                  <div
                    key={`${slot.code}-${slot.startTime}`}
                    className="p-4 rounded-xl border border-[#f2c7c7] dark:border-[#38262f] bg-white dark:bg-[#20181d] shadow-xs"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-black text-sm text-slate-900 dark:text-white">
                        Slot {slot.code}
                      </span>

                      <span className={`status-badge ${isOccupied ? 'status-occupied' : 'status-available'}`}>
                        {isOccupied ? 'Occupied' : 'Available'}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold mb-2">
                      {slot.startTime} – {slot.endTime}
                    </div>

                    {isOccupied ? (
                      <div className="pt-2 border-t border-[#f2c7c7]/40 dark:border-[#2d2027] text-xs space-y-1">
                        <p className="text-slate-700 dark:text-slate-200 font-semibold">
                          Class in session until {slot.endTime}
                        </p>
                        {entry && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {entry.courseCode} • {entry.programName}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-[#f2c7c7]/40 dark:border-[#2d2027] text-xs text-[#164e2a] dark:text-[#cce7c9] font-bold flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-[#ffb7c5]" />
                        <span>Open for self-study / discussions</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
