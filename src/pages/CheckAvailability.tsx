import React, { useState, useEffect, useMemo } from 'react';
import { Building2, Layers, Search, RefreshCw, Clock, Calendar, Check, X, ChevronDown } from 'lucide-react';
import { BuildingId, DayOfWeek, SearchFilters, StudentRoomView } from '../types';
import { dbService } from '../services/db';
import { getClassrooms, getTimetable } from '../services/api';
import { RoomCard } from '../components/RoomCard';
import { searchAvailability } from '../services/api';

const LOADING_MESSAGES = [
  "Lock in brathaa...",
  "Security follows me my brathaa... security follows.",
  "Not tuff twin... searching for an actual room",
  "May your WiFi be stable.",
  "Bro is checking every room 💀",
  "Hold up... we're cooking.",
  "Room hunting arc begins.",
  "A group of pandas is called an EMBARRASSMENT"
];

const SUCCESS_MESSAGES = [
  "This room is bussin",
  "W room",
  "EMPTY AF",
  "Bro found a room 💀",
  "We got you twin",
  "Say less gang",
  "Pack it up, we found one",
  "Green means GOAT",
  "You lucky little creature",
  "First come, first slay",
  "We got a room before GTA 6",
  "Rare W",
  "Room chahiye tha na? Lo kuchu puchu.",
  "Ayo, we actually found one 💀"
];

const NO_ROOMS_MESSAGES = [
  "IDK BRO",
  "NAH, TAKEN",
  "They're already suffering in here.",
  "Close the app bro 😭",
  "Yeah… pack it up.",
  "Rejected. With love.",
  "Rare L",
  "We lost the plot",
  "Bro searched the whole campus 💀",
  "No room. Just pain.",
  "The rooms have chosen violence.",
  "Every room said 'nah.'",
  "Back to suffering, twin. 😭",
  "We searched. We prayed. Nothing."
];

interface CheckAvailabilityProps {
  onSelectRoom?: (roomNumber: string) => void;
}

export const CheckAvailability: React.FC<CheckAvailabilityProps> = ({ onSelectRoom }) => {
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingId | 'ALL'>('ALL');
  const [selectedFloor, setSelectedFloor] = useState<number | 'ALL'>('ALL');
  const [roomQuery, setRoomQuery] = useState<string>('');
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(true);
  const [showTimeOptions, setShowTimeOptions] = useState<boolean>(false);
  
  // Search executed state - initially false so NO results/loader on first open
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [activeFilters, setActiveFilters] = useState<SearchFilters | null>(null);
  const [queryResults, setQueryResults] = useState<StudentRoomView[]>([]);

  const [currentLoadingMsg, setCurrentLoadingMsg] = useState<string>(() => {
    return LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)];
  });
  const [successMsg, setSuccessMsg] = useState<string>(() => {
    return SUCCESS_MESSAGES[Math.floor(Math.random() * SUCCESS_MESSAGES.length)];
  });
  const [noRoomsMsg, setNoRoomsMsg] = useState<string>(() => {
    return NO_ROOMS_MESSAGES[Math.floor(Math.random() * NO_ROOMS_MESSAGES.length)];
  });

  // Optional Time & Day Selection
  const [customTime, setCustomTime] = useState<string>(''); // format HH:MM (24-hour)
  const [customDay, setCustomDay] = useState<DayOfWeek | 'LIVE'>('LIVE');
  
  // Real-time automatic clock
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Lock body/html scroll and prevent scrollbar while full-screen loading overlay is active
  useEffect(() => {
    if (isSearching) {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        window.scrollTo(0, scrollY);
      };
    }
  }, [isSearching]);

  // Derive current day of week (Academic cycle runs Tuesday to Saturday)
  const autoDay = useMemo<DayOfWeek>(() => {
    const days: ('Sunday' | 'Monday' | DayOfWeek)[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const d = days[currentTime.getDay()];
    // If Sunday or Monday, default to Tuesday (next active academic day)
    if (d === 'Sunday' || d === 'Monday') {
      return 'Tuesday';
    }
    return d as DayOfWeek;
  }, [currentTime]);

  const autoTime24 = useMemo<string>(() => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const h = hours < 10 ? `0${hours}` : `${hours}`;
    const m = minutes < 10 ? `0${minutes}` : `${minutes}`;
    return `${h}:${m}`;
  }, [currentTime]);

  const formattedLiveClock = useMemo(() => {
    return currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }, [currentTime]);

  // Effective query day and time
  const effectiveDay = customDay === 'LIVE' ? autoDay : customDay;
  const effectiveTime = customTime.trim() ? customTime.trim() : autoTime24;
  const isUsingCustomTime = Boolean(customTime.trim());
  const isUsingCustomDay = customDay !== 'LIVE';

  const buildings = dbService.getBuildings();

  // Floor dropdown options based on building (including Ground Floor 0)
  const floorOptions = useMemo(() => {
    if (selectedBuilding === 'AB1' || selectedBuilding === 'AB2') return [0, 1, 2, 3, 4];
    if (selectedBuilding === 'CB') return [0, 1, 2, 3, 4, 5];
    return [0, 1, 2, 3, 4, 5];
  }, [selectedBuilding]);

  // Execute query ONLY when Search action has been executed
  const displayedRooms = useMemo(() => {
    if (!hasSearched || !activeFilters) return [];

    if (onlyAvailable) {
      return queryResults.filter(r => r.status === 'Available');
    }

    return queryResults;
  }, [hasSearched, activeFilters, onlyAvailable, queryResults]);

  // Handle Search action trigger
  const handleSearch = async () => {
   const normalizedRoomQuery = roomQuery
  .trim()
  .replace(/\s+/g, "-");

const filtersToRun: SearchFilters = {
  buildingId: selectedBuilding,
  floorNumber: selectedFloor,
  day: effectiveDay,
  time: effectiveTime,
  roomNumberQuery: normalizedRoomQuery
};
console.log("CRAMS search filters:", filtersToRun);
    setActiveFilters(filtersToRun);
    setHasSearched(true);
    setIsSearching(true);

    // Compute fresh randomized mock availability results for this specific search
    const results = await searchAvailability(filtersToRun);

    // Set initial loading message
    setCurrentLoadingMsg(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]);

    // Cycle message occasionally during search (not rapid, ~2.2s)
    const msgInterval = setInterval(() => {
      setCurrentLoadingMsg(prev => {
        const pool = LOADING_MESSAGES.filter(m => m !== prev);
        return pool[Math.floor(Math.random() * pool.length)];
      });
    }, 2200);

    // Search finishes after prominent loader demonstration
    const timer = setTimeout(() => {
      setQueryResults(results);
      setIsSearching(false);
      clearInterval(msgInterval);
      setSuccessMsg(SUCCESS_MESSAGES[Math.floor(Math.random() * SUCCESS_MESSAGES.length)]);
      setNoRoomsMsg(NO_ROOMS_MESSAGES[Math.floor(Math.random() * NO_ROOMS_MESSAGES.length)]);
    }, 1100);
  };

  const handleResetFilters = () => {
    setSelectedBuilding('ALL');
    setSelectedFloor('ALL');
    setRoomQuery('');
    setOnlyAvailable(true);
    setCustomTime('');
    setCustomDay('LIVE');
    setHasSearched(false);
    setIsSearching(false);
    setActiveFilters(null);
    setQueryResults([]);
  };

  const quickTimeSlots = [
    { label: '09:00 AM', time: '09:00' },
    { label: '10:00 AM', time: '10:00' },
    { label: '11:15 AM', time: '11:15' },
    { label: '02:00 PM', time: '14:00' },
    { label: '03:15 PM', time: '15:15' },
    { label: '04:30 PM', time: '16:30' },
  ];

  return (
    <div className="space-y-8 pb-16 bg-transparent text-slate-900 dark:text-slate-100">
      
      {/* Title Header with Live Clock Badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#f2c7c7]/70 dark:border-[#38262f] pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Check Room Availability
          </h1>
        </div>

        {/* Live / Query Clock Badge */}
        <div className="flex items-center space-x-3 bg-white dark:bg-[#20181d] px-4 py-2.5 rounded-xl border border-[#f2c7c7] dark:border-[#422933] shadow-xs">
          <Clock className="w-4 h-4 text-[#ffb7c5]" />
          <div className="text-xs">
            <p className="font-bold text-slate-900 dark:text-white font-mono">
              {isUsingCustomTime || isUsingCustomDay ? (
                <span className="flex items-center gap-1.5">
                  <span>{effectiveDay}, {effectiveTime}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#ffb7c5] text-slate-900">
                    Custom Time
                  </span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <span>{autoDay}, {formattedLiveClock}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#cce7c9] text-[#164e2a]">
                    Live Time
                  </span>
                </span>
              )}
            </p>
          </div>
          <span className={`w-2 h-2 rounded-full ${isUsingCustomTime ? 'bg-[#ffb7c5]' : 'bg-[#cce7c9] animate-pulse'}`} />
        </div>
      </div>

      {/* Block, Floor, Room & Optional Time Search Panel */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#20181d] border border-[#f2c7c7] dark:border-[#3d2630] shadow-xs space-y-5">
        
        {/* Row 1: Room, Block, Floor */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Room Number Direct Search */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 dark:text-[#f2c7c7] uppercase tracking-wider flex items-center space-x-1.5">
              <Search className="w-3.5 h-3.5 text-[#ffb7c5]" />
              <span>Room Number (e.g. 405)</span>
            </label>
            <input
              type="text"
              value={roomQuery}
              onChange={(e) => setRoomQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch();
                }
              }}
              placeholder="Type e.g. 405, G05, or AB1-423..."
              className="w-full px-3 py-2 bg-white dark:bg-[#281f25] text-slate-900 dark:text-white border border-[#f2c7c7] dark:border-[#472f3a] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ffb7c5] placeholder-slate-400"
            />
          </div>

          {/* Block / Building Selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 dark:text-[#f2c7c7] uppercase tracking-wider flex items-center space-x-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#ffb7c5]" />
              <span>Select Block</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedBuilding('ALL');
                  setSelectedFloor('ALL');
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedBuilding === 'ALL'
                    ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                    : 'bg-white dark:bg-[#281f25] text-slate-700 dark:text-slate-300 border border-[#f2c7c7] dark:border-[#472f3a] hover:bg-[#f2c7c7]/20'
                }`}
              >
                All Blocks
              </button>
              {buildings.map(b => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSelectedBuilding(b.id);
                    if (selectedFloor !== 'ALL' && selectedFloor > b.totalFloors) {
                      setSelectedFloor(1);
                    }
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedBuilding === b.id
                      ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                      : 'bg-white dark:bg-[#281f25] text-slate-700 dark:text-slate-300 border border-[#f2c7c7] dark:border-[#472f3a] hover:bg-[#f2c7c7]/20'
                  }`}
                >
                  {b.id}
                </button>
              ))}
            </div>
          </div>

          {/* Floor Selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 dark:text-[#f2c7c7] uppercase tracking-wider flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-[#ffb7c5]" />
              <span>Select Floor</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedFloor('ALL')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedFloor === 'ALL'
                    ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                    : 'bg-white dark:bg-[#281f25] text-slate-700 dark:text-slate-300 border border-[#f2c7c7] dark:border-[#472f3a] hover:bg-[#f2c7c7]/20'
                }`}
              >
                All Floors
              </button>
              {floorOptions.map(f => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSelectedFloor(f)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedFloor === f
                      ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                      : 'bg-white dark:bg-[#281f25] text-slate-700 dark:text-slate-300 border border-[#f2c7c7] dark:border-[#472f3a] hover:bg-[#f2c7c7]/20'
                  }`}
                >
                  {f === 0 ? 'Ground' : `Floor ${f}`}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Row 2: Select Time (Optional) & Search Button */}
        <div className="pt-3 border-t border-[#f2c7c7]/40 dark:border-[#38262f]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setShowTimeOptions(prev => !prev)}
                className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-[#f2c7c7] dark:border-[#472f3a] bg-[#fffbfa] dark:bg-[#251b22] hover:bg-[#f2c7c7]/30 dark:hover:bg-[#ffb7c5]/15 text-xs font-bold text-slate-800 dark:text-[#f2c7c7] transition-colors cursor-pointer shadow-xs"
              >
                <Clock className="w-3.5 h-3.5 text-[#ffb7c5]" />
                <span>Select Time (Optional)</span>
                {isUsingCustomTime && (
                  <span className="px-1.5 py-0.5 rounded bg-[#ffb7c5] text-slate-900 text-[10px] font-extrabold">
                    {effectiveTime}
                  </span>
                )}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showTimeOptions ? 'rotate-180' : ''}`} />
              </button>

              {isUsingCustomTime && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomTime('');
                    setCustomDay('LIVE');
                  }}
                  className="inline-flex items-center space-x-1 text-[11px] text-rose-600 dark:text-[#ffb7c5] hover:underline font-bold cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>Reset to Live Time</span>
                </button>
              )}
            </div>

            {/* Search Action Button */}
            <button
              type="button"
              onClick={handleSearch}
              disabled={isSearching}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#ffb7c5] hover:bg-[#fa9fb1] active:scale-[0.98] text-slate-900 font-black text-xs shadow-xs hover:shadow-md transition-all cursor-pointer border border-[#e89ca9] disabled:opacity-60"
            >
              <Search className="w-3.5 h-3.5 text-slate-900" />
              <span>{isSearching ? 'Searching...' : 'Search Available Rooms'}</span>
            </button>
          </div>

          {showTimeOptions && (
            <div className="mt-3 p-4 rounded-xl bg-[#fffbfa] dark:bg-[#251b22] border border-[#f2c7c7]/80 dark:border-[#38262f] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
                {/* Choose Specific Time */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Choose Specific Time
                  </label>
                  <input
                    type="time"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white dark:bg-[#2d2028] text-slate-900 dark:text-white border border-[#f2c7c7] dark:border-[#472f3a] rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ffb7c5]"
                  />
                </div>

                {/* Custom Day Picker */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-[#ffb7c5]" />
                    <span>Select Day</span>
                  </label>
                  <select
                    value={customDay}
                    onChange={(e) => setCustomDay(e.target.value as DayOfWeek | 'LIVE')}
                    className="w-full px-3 py-1.5 bg-white dark:bg-[#2d2028] text-slate-900 dark:text-white border border-[#f2c7c7] dark:border-[#472f3a] rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ffb7c5]"
                  >
                    <option value="LIVE">Current Day ({autoDay})</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                    <option value="Saturday">Saturday</option>
                  </select>
                </div>

                {/* Quick Presets */}
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Quick Time Presets
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {quickTimeSlots.map((slot) => {
                      const isSelected = customTime === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          onClick={() => setCustomTime(slot.time)}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                              : 'bg-white dark:bg-[#2d2028] text-slate-700 dark:text-slate-200 border border-[#f2c7c7] dark:border-[#472f3a] hover:bg-[#f2c7c7]/30 dark:hover:bg-[#ffb7c5]/15'
                          }`}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active filter summary pill */}
              <div className="flex items-center space-x-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300 pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffb7c5]" />
                <span>
                  Checking availability for: <strong className="text-slate-900 dark:text-white">{effectiveDay}</strong> at <strong className="text-slate-900 dark:text-white">{effectiveTime}</strong> {isUsingCustomTime ? '(Custom selection)' : '(Live time)'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full-Viewport Search Loading Overlay (covers entire screen, centered, high z-index, non-scrollable) */}
      {isSearching && (
        <div 
          className="fixed inset-0 w-screen h-screen z-[999999] flex flex-col items-center justify-center bg-[#fffafa] dark:bg-[#140f12] overflow-hidden select-none pointer-events-auto"
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            width: '100vw', 
            height: '100vh',
            overflow: 'hidden',
            touchAction: 'none',
            overscrollBehavior: 'none'
          }}
          onWheel={(e) => e.preventDefault()}
          onTouchMove={(e) => e.preventDefault()}
        >
          <div className="flex flex-col items-center justify-center space-y-6 text-center px-6 max-w-lg">
            <div className="loader"></div>
            <div className="space-y-2">
              <p className="text-base sm:text-lg font-black text-slate-900 dark:text-[#ffb7c5] tracking-wide">
                "{currentLoadingMsg}"
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                Checking academic slots across campus...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Results Section (Only rendered after search finishes) */}
      {hasSearched && !isSearching ? (
        <div className="space-y-6">
          {/* Results Header & Counter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <span className="status-badge status-available">
                <Check className="w-3.5 h-3.5 text-[#164e2a]" />
                <span>{displayedRooms.length} Available Rooms</span>
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">
                {activeFilters?.roomNumberQuery
                  ? `Results for "${activeFilters.roomNumberQuery}" across AB1, AB2, and CB`
                  : `Block: ${activeFilters?.buildingId === 'ALL' ? 'All Blocks' : activeFilters?.buildingId} • Floor: ${activeFilters?.floorNumber === 'ALL' ? 'All Floors' : (activeFilters?.floorNumber === 0 ? 'Ground Floor' : `Floor ${activeFilters?.floorNumber}`)}`}
              </span>
            </div>

            {displayedRooms.length > 0 && (
              <span className="text-xs font-black text-slate-600 dark:text-[#ffb7c5] tracking-wide italic">
                "{successMsg}"
              </span>
            )}
          </div>

          {/* Results Grid or No Rooms Found */}
          {displayedRooms.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#20181d] border border-[#f2c7c7] dark:border-[#38262f] space-y-4">
              <Building2 className="w-12 h-12 text-[#ffb7c5] mx-auto opacity-80" />
              
              {/* 1. Informational heading (secondary) */}
              <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
                No Rooms Found Matching "{activeFilters?.roomNumberQuery || (activeFilters?.buildingId === 'ALL' ? 'All Blocks' : activeFilters?.buildingId)}"
              </p>

              {/* 2. Meme phrase (MAIN visual highlight - 2-3x larger, bold, prominent) */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-[#ffb7c5] tracking-tight py-1">
                "{noRoomsMsg}"
              </h2>

              {/* 3. Supporting text (smaller, secondary underneath) */}
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto font-medium">
                Try adjusting your time selection or clearing the room search query.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedRooms.map((room) => (
                <RoomCard
                  key={room.roomNumber}
                  room={room}
                  onSelectRoom={onSelectRoom}
                />
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
