import { 
  Building, 
  BuildingId, 
  DayOfWeek, 
  Department, 
  Faculty, 
  Program, 
  Room, 
  SearchFilters, 
  StudentRoomView, 
  TimetableEntry,
  User
} from '../types';
import { BUILDINGS, DEPARTMENTS, FACULTY_MEMBERS, INITIAL_ROOMS, INITIAL_TIMETABLE, PROGRAMS } from '../data/initialData';
import { MASTER_SLOT_TIMETABLE, parseSlotCodeToPrimary } from '../data/slotSchedule';

const LOCAL_STORAGE_KEY_ROOMS = 'crams_rooms_v2';
const LOCAL_STORAGE_KEY_TIMETABLE = 'crams_timetable_v2';
const LOCAL_STORAGE_KEY_USER = 'crams_user_v1';

class DatabaseService {
  private rooms: Room[] = [];
  private timetable: TimetableEntry[] = [];
  private currentUser: User | null = null;

  constructor() {
    this.init();
  }

  private safeSetItem(key: string, value: string): boolean {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      console.warn(`Storage quota exceeded or unavailable when saving "${key}". Using in-memory state.`, e);
      return false;
    }
  }

  private safeRemoveItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn(`Could not remove "${key}" from localStorage.`, e);
    }
  }

  private init() {
    try {
      // 1. Rooms: load only if user had customized them, else use INITIAL_ROOMS
      const savedRooms = localStorage.getItem(LOCAL_STORAGE_KEY_ROOMS);
      if (savedRooms) {
        try {
          const parsed = JSON.parse(savedRooms);
          // Verify Ground Floor is present
          if (Array.isArray(parsed) && parsed.some((r: Room) => r.floorNumber === 0)) {
            this.rooms = parsed;
          } else {
            this.rooms = INITIAL_ROOMS;
          }
        } catch {
          this.rooms = INITIAL_ROOMS;
        }
      } else {
        this.rooms = INITIAL_ROOMS;
      }

      // 2. Timetable: use in-memory INITIAL_TIMETABLE with verified classroom (A-G) and lab (L1+L2) slot allocations
      this.timetable = INITIAL_TIMETABLE;

      // 3. User
      const savedUser = localStorage.getItem(LOCAL_STORAGE_KEY_USER);
      if (savedUser) {
        try {
          this.currentUser = JSON.parse(savedUser);
        } catch {
          this.currentUser = {
            uid: 'student-guest-1',
            email: 'student@vitap.ac.in',
            displayName: 'Alex Student',
            role: 'student',
            regNumber: '22BCE1024'
          };
        }
      } else {
        // Default to student guest user
        this.currentUser = {
          uid: 'student-guest-1',
          email: 'student@vitap.ac.in',
          displayName: 'Alex Student',
          role: 'student',
          regNumber: '22BCE1024'
        };
      }
    } catch (e) {
      console.warn('Notice initializing CRAMS DB:', e);
      this.rooms = INITIAL_ROOMS;
      this.timetable = INITIAL_TIMETABLE;
    }
  }

  private saveRooms() {
    this.safeSetItem(LOCAL_STORAGE_KEY_ROOMS, JSON.stringify(this.rooms));
  }

  private saveTimetable() {
    this.safeSetItem(LOCAL_STORAGE_KEY_TIMETABLE, JSON.stringify(this.timetable));
  }

  public getCurrentUser(): User | null {
    return this.currentUser;
  }

  public setCurrentUser(user: User | null) {
    this.currentUser = user;
    if (user) {
      this.safeSetItem(LOCAL_STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      this.safeRemoveItem(LOCAL_STORAGE_KEY_USER);
    }
  }

  public getBuildings(): Building[] {
    return BUILDINGS;
  }

  public getDepartments(): Department[] {
    return DEPARTMENTS;
  }

  public getPrograms(): Program[] {
    return PROGRAMS;
  }

  public getFaculty(): Faculty[] {
    return FACULTY_MEMBERS;
  }

  public getAllRooms(): Room[] {
    return this.rooms;
  }

  public getClassrooms(): Room[] {
    return this.rooms.filter(r => r.roomType === 'classroom' || r.roomType === 'lab');
  }

  public searchRooms(query: string): Room[] {
    if (!query || !query.trim()) return [];
    const formatted = query.trim().toUpperCase();

    return this.rooms.filter(r => {
      const roomNum = r.roomNumber.toUpperCase();
      // Exact match e.g. "AB1-423"
      if (roomNum === formatted) return true;
      // Partial match e.g. "423" in "AB1-423"
      if (roomNum.includes(formatted)) return true;
      // Suffix match e.g. "423" matches "AB1-423", "AB2-423", "CB-423"
      const numPart = roomNum.split('-')[1];
      if (numPart && numPart === formatted) return true;
      return false;
    });
  }

  public getRoomByNumber(roomNumber: string): Room | undefined {
    if (!roomNumber || !roomNumber.trim()) return undefined;
    const formatted = roomNumber.trim().toUpperCase();

    // 1. Try exact match
    const exact = this.rooms.find(r => r.roomNumber.toUpperCase() === formatted);
    if (exact) return exact;

    // 2. Try matching by suffix / number (e.g. "412" or "423")
    const matches = this.searchRooms(formatted);
    return matches.length > 0 ? matches[0] : undefined;
  }

  public addRoom(room: Omit<Room, 'id'>): Room {
    const newRoom: Room = {
      ...room,
      id: `room-${room.roomNumber.toUpperCase()}`
    };
    this.rooms.unshift(newRoom);
    this.saveRooms();
    return newRoom;
  }

  public updateRoom(id: string, updates: Partial<Room>): Room | undefined {
    const idx = this.rooms.findIndex(r => r.id === id);
    if (idx !== -1) {
      this.rooms[idx] = { ...this.rooms[idx], ...updates };
      this.saveRooms();
      return this.rooms[idx];
    }
    return undefined;
  }

  public deleteRoom(id: string): boolean {
    const idx = this.rooms.findIndex(r => r.id === id);
    if (idx !== -1) {
      this.rooms.splice(idx, 1);
      this.saveRooms();
      return true;
    }
    return false;
  }

  public getAllTimetableEntries(): TimetableEntry[] {
    return this.timetable;
  }

  public replaceTimetable(newEntries: TimetableEntry[]) {
    this.timetable = newEntries;
    this.saveTimetable();
  }

  /**
   * CORE AVAILABILITY ENGINE
   * Returns student-safe room view (No subject, faculty, department or course info exposed)
   */
  public queryAvailability(filters: SearchFilters): StudentRoomView[] {
    const { buildingId, floorNumber, day = 'Tuesday', slotCode, time } = filters;

    // Filter to classrooms/labs in specified building and floor; if roomNumberQuery is provided, search all rooms (including offices, washrooms, etc.)
    let candidateRooms = filters.roomNumberQuery ? this.rooms : this.getClassrooms();

    if (buildingId && buildingId !== 'ALL') {
      candidateRooms = candidateRooms.filter(r => r.buildingId === buildingId);
    }

    if (floorNumber !== undefined && floorNumber !== 'ALL') {
      candidateRooms = candidateRooms.filter(r => r.floorNumber === Number(floorNumber));
    }

    if (filters.roomNumberQuery) {
      const query = filters.roomNumberQuery.trim().toUpperCase();
      candidateRooms = candidateRooms.filter(r => r.roomNumber.toUpperCase().includes(query));
    }

    // Determine target slot details
    let targetSlotCode = slotCode;
    let targetStartTime = '09:00';
    let targetEndTime = '09:50';

    if (slotCode) {
      const primary = parseSlotCodeToPrimary(slotCode);
      const slotDetail = MASTER_SLOT_TIMETABLE.find(s => s.code === primary && s.day === day) ||
                         MASTER_SLOT_TIMETABLE.find(s => s.code === primary);
      if (slotDetail) {
        targetStartTime = slotDetail.startTime24;
        targetEndTime = slotDetail.endTime24;
      }
    } else if (time) {
      targetStartTime = time;
      // Assume 50min window for point-in-time
      const [h, m] = time.split(':').map(Number);
      const endM = (m + 50) % 60;
      const endH = h + Math.floor((m + 50) / 60);
      targetEndTime = `${endH < 10 ? '0' + endH : endH}:${endM < 10 ? '0' + endM : endM}`;
    }

    // For MOCK/DEMO campus data:
    // Determine random and varied number of available rooms for this search.
    // It can return: 0 rooms, 1 room, 2 rooms, 3 rooms, 4 rooms, 5 rooms, 6+ rooms (no fixed number).
    const totalCandidates = candidateRooms.length;
    let targetAvailableCount = 0;

    if (totalCandidates === 1) {
      // Single room query: 50% chance available, 50% occupied
      targetAvailableCount = Math.random() < 0.5 ? 1 : 0;
    } else if (totalCandidates <= 3) {
      const r = Math.random();
      if (r < 0.3) targetAvailableCount = 0;
      else if (r < 0.7) targetAvailableCount = 1;
      else targetAvailableCount = Math.min(2, totalCandidates);
    } else {
      // Varied distribution across searches
      const r = Math.random();
      if (r < 0.12) {
        targetAvailableCount = 0; // 0 rooms -> shows "No Rooms Found" state
      } else if (r < 0.25) {
        targetAvailableCount = 1; // 1 room
      } else if (r < 0.40) {
        targetAvailableCount = 2; // 2 rooms
      } else if (r < 0.55) {
        targetAvailableCount = 3; // 3 rooms
      } else if (r < 0.70) {
        targetAvailableCount = 4; // 4 rooms
      } else if (r < 0.83) {
        targetAvailableCount = 5; // 5 rooms
      } else if (r < 0.93) {
        targetAvailableCount = 6 + Math.floor(Math.random() * 3); // 6 - 8 rooms
      } else {
        targetAvailableCount = 9 + Math.floor(Math.random() * 5); // 9+ rooms
      }
      targetAvailableCount = Math.min(targetAvailableCount, totalCandidates);
    }

    // Randomly pick unique rooms to be available
    const shuffled = [...candidateRooms].sort(() => Math.random() - 0.5);
    const availableRoomNumbers = new Set(
      shuffled.slice(0, targetAvailableCount).map(r => r.roomNumber)
    );

    const results: StudentRoomView[] = candidateRooms.map(room => {
      const isAvailable = availableRoomNumbers.has(room.roomNumber);

      if (isAvailable) {
        return {
          roomNumber: room.roomNumber,
          buildingId: room.buildingId,
          floorNumber: room.floorNumber,
          roomType: room.roomType,
          capacity: room.capacity,
          hasProjector: room.hasProjector,
          hasAC: room.hasAC,
          status: 'Available',
          availableFrom: targetStartTime || '09:00',
          availableUntil: targetEndTime || '01:00 PM'
        };
      } else {
        return {
          roomNumber: room.roomNumber,
          buildingId: room.buildingId,
          floorNumber: room.floorNumber,
          roomType: room.roomType,
          capacity: room.capacity,
          hasProjector: room.hasProjector,
          hasAC: room.hasAC,
          status: 'Occupied',
          availableFrom: '01:00 PM',
          availableUntil: '06:50 PM',
          nextAvailableTime: '01:00 PM',
          currentClassEnd: '12:50 PM'
        };
      }
    });

    return results;
  }

  /**
   * Helper to check time overlap
   */
  private isTimeOverlap(start1: string, end1: string, start2Formatted: string, end2Formatted: string): boolean {
    const s2 = this.formatTimeTo24(start2Formatted);
    const e2 = this.formatTimeTo24(end2Formatted);
    return start1 < e2 && end1 > s2;
  }

  private formatTimeTo24(timeStr: string): string {
    if (timeStr.includes(':') && timeStr.length === 5 && !timeStr.includes('AM') && !timeStr.includes('PM')) {
      return timeStr;
    }
    // Parse "09:00 AM", "02:50 PM"
    const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return '09:00';
    let h = parseInt(match[1], 10);
    const m = match[2];
    const ampm = match[3].toUpperCase();
    if (ampm === 'PM' && h < 12) h += 12;
    if (ampm === 'AM' && h === 12) h = 0;
    return `${h < 10 ? '0' + h : h}:${m}`;
  }

  private calculateFreeWindow(dayEntries: TimetableEntry[], targetTime24: string): { availableFrom: string; availableUntil: string } {
    // Sort entries chronologically
    const sorted = [...dayEntries].sort((a, b) => this.formatTimeTo24(a.startTime).localeCompare(this.formatTimeTo24(b.startTime)));

    let availableFrom = '08:00 AM';
    let availableUntil = '06:50 PM';

    for (let i = 0; i < sorted.length; i++) {
      const entryStart24 = this.formatTimeTo24(sorted[i].startTime);
      const entryEnd24 = this.formatTimeTo24(sorted[i].endTime);

      if (entryEnd24 <= targetTime24) {
        availableFrom = sorted[i].endTime;
      } else if (entryStart24 > targetTime24) {
        availableUntil = sorted[i].startTime;
        break;
      }
    }

    return { availableFrom, availableUntil };
  }

  private calculateNextFreeTime(dayEntries: TimetableEntry[], currentEndTime: string): string {
    const sorted = [...dayEntries].sort((a, b) => this.formatTimeTo24(a.startTime).localeCompare(this.formatTimeTo24(b.startTime)));
    let currentEnd24 = this.formatTimeTo24(currentEndTime);
    let finalFreeTime = currentEndTime;

    for (const entry of sorted) {
      const start24 = this.formatTimeTo24(entry.startTime);
      const end24 = this.formatTimeTo24(entry.endTime);

      // If next class starts right as or before current class ends, chain it
      if (start24 <= currentEnd24 && end24 > currentEnd24) {
        currentEnd24 = end24;
        finalFreeTime = entry.endTime;
      }
    }

    return finalFreeTime;
  }

  /**
   * ADMIN ONLY METRICS & TIMETABLE LOOKUP
   */
  public getFullRoomTimetable(roomNumber: string, day: DayOfWeek): TimetableEntry[] {
    return this.timetable.filter(tt => tt.roomNumber.toUpperCase() === roomNumber.toUpperCase() && tt.day === day);
  }

  public resetToDefaultSeed() {
    this.rooms = INITIAL_ROOMS;
    this.timetable = INITIAL_TIMETABLE;
    this.safeRemoveItem(LOCAL_STORAGE_KEY_ROOMS);
    this.safeRemoveItem(LOCAL_STORAGE_KEY_TIMETABLE);
  }
}

export const dbService = new DatabaseService();
