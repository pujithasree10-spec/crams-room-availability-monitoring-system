export type BuildingId = 'AB1' | 'AB2' | 'CB';

export type RoomType = 
  | 'classroom'
  | 'lab'
  | 'faculty_cabin'
  | 'dept_office'
  | 'seminar_hall'
  | 'washroom'
  | 'server_room'
  | 'storage_room';

export interface Building {
  id: BuildingId;
  name: string;
  fullName: string;
  totalFloors: number;
  description: string;
}

export interface Floor {
  id: string;
  buildingId: BuildingId;
  floorNumber: number;
  label: string;
  totalRooms: number;
  classroomsCount: number;
}

export interface Room {
  id: string;
  roomNumber: string; // e.g. "AB1-423", "CB-504"
  buildingId: BuildingId;
  floorNumber: number;
  roomType: RoomType;
  capacity: number;
  hasProjector: boolean;
  hasAC: boolean;
  departmentId?: string;
  currentStatus: 'available' | 'occupied' | 'maintenance';
}

export type DayOfWeek = 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

export interface TimeSlot {
  code: string; // e.g. "A1", "L1+L2", "TB1", "F1+TF1+TFF1"
  day: DayOfWeek;
  startTime: string; // e.g. "09:00 AM"
  endTime: string;   // e.g. "09:50 AM"
  startTime24: string; // "09:00"
  endTime24: string;   // "09:50"
  category: 'theory' | 'lab';
}

export interface Course {
  id: string;
  code: string; // e.g. "CSE2001"
  title: string; // e.g. "Data Structures and Algorithms"
  type: 'TH' | 'ETH' | 'ELA' | 'LO' | 'PJT';
  credits: number;
  departmentId: string;
}

export interface Faculty {
  id: string;
  name: string;
  employeeId: string;
  departmentId: string;
  email: string;
  designation: string;
}

export interface Department {
  id: string;
  code: string; // e.g. "SCOPE", "SENSE", "SELECT", "SAS", "VSB", "VITOL"
  name: string;
}

export interface Program {
  id: string;
  name: string; // e.g. "B.Tech CSE"
  durationYears: number;
  degree: 'B.Tech' | 'Integrated M.Tech' | 'B.Sc' | 'M.Sc' | 'BBA' | 'MBA' | 'BA' | 'BCA' | 'MCA';
}

export interface TimetableEntry {
  id: string;
  roomId: string;
  roomNumber: string;
  buildingId: BuildingId;
  floorNumber: number;
  day: DayOfWeek;
  slotCode: string; // e.g., "A1", "L1+L2"
  startTime: string;
  endTime: string;
  courseCode: string;
  courseTitle: string;
  facultyName: string;
  departmentCode: string;
  programName: string;
  semesterYear: string;
  academicYear: string;
}

export interface StudentRoomView {
  roomNumber: string;
  buildingId: BuildingId;
  floorNumber: number;
  roomType: RoomType;
  capacity: number;
  hasProjector: boolean;
  hasAC: boolean;
  status: 'Available' | 'Occupied';
  availableFrom: string;
  availableUntil: string;
  nextAvailableTime?: string;
  currentClassEnd?: string;
}

export interface SearchFilters {
  buildingId?: BuildingId | 'ALL';
  floorNumber?: number | 'ALL';
  day?: DayOfWeek;
  slotCode?: string;
  time?: string; // "10:15" 24h
  roomNumberQuery?: string;
}

export type UserRole = 'student' | 'admin';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  regNumber?: string;
  department?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  quickReplies?: string[];
  results?: StudentRoomView[];
}
