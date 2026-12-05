import { DayOfWeek } from '../types';

export interface SlotTimeDetail {
  code: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  startTime24: string;
  endTime24: string;
  category: 'theory' | 'lab';
}

export const DAYS_OF_WEEK: DayOfWeek[] = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Core slot schedule based on institutional timetable cycle
export const MASTER_SLOT_TIMETABLE: SlotTimeDetail[] = [
  // TUESDAY THEORY
  { code: 'TFF1', day: 'Tuesday', startTime: '08:00 AM', endTime: '08:50 AM', startTime24: '08:00', endTime24: '08:50', category: 'theory' },
  { code: 'A1', day: 'Tuesday', startTime: '09:00 AM', endTime: '09:50 AM', startTime24: '09:00', endTime24: '09:50', category: 'theory' },
  { code: 'B1', day: 'Tuesday', startTime: '10:00 AM', endTime: '10:50 AM', startTime24: '10:00', endTime24: '10:50', category: 'theory' },
  { code: 'TC1', day: 'Tuesday', startTime: '11:00 AM', endTime: '11:50 AM', startTime24: '11:00', endTime24: '11:50', category: 'theory' },
  { code: 'D1', day: 'Tuesday', startTime: '12:00 PM', endTime: '12:50 PM', startTime24: '12:00', endTime24: '12:50', category: 'theory' },
  { code: 'F2', day: 'Tuesday', startTime: '02:00 PM', endTime: '02:50 PM', startTime24: '14:00', endTime24: '14:50', category: 'theory' },
  { code: 'A2', day: 'Tuesday', startTime: '03:00 PM', endTime: '03:50 PM', startTime24: '15:00', endTime24: '15:50', category: 'theory' },
  { code: 'B2', day: 'Tuesday', startTime: '04:00 PM', endTime: '04:50 PM', startTime24: '16:00', endTime24: '16:50', category: 'theory' },
  { code: 'TC2', day: 'Tuesday', startTime: '05:00 PM', endTime: '05:50 PM', startTime24: '17:00', endTime24: '17:50', category: 'theory' },
  { code: 'TDD2', day: 'Tuesday', startTime: '06:00 PM', endTime: '06:50 PM', startTime24: '18:00', endTime24: '18:50', category: 'theory' },

  // WEDNESDAY THEORY
  { code: 'TGG1', day: 'Wednesday', startTime: '08:00 AM', endTime: '08:50 AM', startTime24: '08:00', endTime24: '08:50', category: 'theory' },
  { code: 'D1', day: 'Wednesday', startTime: '09:00 AM', endTime: '09:50 AM', startTime24: '09:00', endTime24: '09:50', category: 'theory' },
  { code: 'F1', day: 'Wednesday', startTime: '10:00 AM', endTime: '10:50 AM', startTime24: '10:00', endTime24: '10:50', category: 'theory' },
  { code: 'E1', day: 'Wednesday', startTime: '11:00 AM', endTime: '11:50 AM', startTime24: '11:00', endTime24: '11:50', category: 'theory' },
  { code: 'B1', day: 'Wednesday', startTime: '12:00 PM', endTime: '12:50 PM', startTime24: '12:00', endTime24: '12:50', category: 'theory' },
  { code: 'D2', day: 'Wednesday', startTime: '02:00 PM', endTime: '02:50 PM', startTime24: '14:00', endTime24: '14:50', category: 'theory' },
  { code: 'TF2', day: 'Wednesday', startTime: '03:00 PM', endTime: '03:50 PM', startTime24: '15:00', endTime24: '15:50', category: 'theory' },
  { code: 'E2', day: 'Wednesday', startTime: '04:00 PM', endTime: '04:50 PM', startTime24: '16:00', endTime24: '16:50', category: 'theory' },
  { code: 'B2', day: 'Wednesday', startTime: '05:00 PM', endTime: '05:50 PM', startTime24: '17:00', endTime24: '17:50', category: 'theory' },
  { code: 'TCC2', day: 'Wednesday', startTime: '06:00 PM', endTime: '06:50 PM', startTime24: '18:00', endTime24: '18:50', category: 'theory' },

  // THURSDAY THEORY
  { code: 'TEE1', day: 'Thursday', startTime: '08:00 AM', endTime: '08:50 AM', startTime24: '08:00', endTime24: '08:50', category: 'theory' },
  { code: 'C1', day: 'Thursday', startTime: '09:00 AM', endTime: '09:50 AM', startTime24: '09:00', endTime24: '09:50', category: 'theory' },
  { code: 'TD1', day: 'Thursday', startTime: '10:00 AM', endTime: '10:50 AM', startTime24: '10:00', endTime24: '10:50', category: 'theory' },
  { code: 'TAA1', day: 'Thursday', startTime: '11:00 AM', endTime: '11:50 AM', startTime24: '11:00', endTime24: '11:50', category: 'theory' },
  { code: 'TBB1', day: 'Thursday', startTime: '12:00 PM', endTime: '12:50 PM', startTime24: '12:00', endTime24: '12:50', category: 'theory' },
  { code: 'TE2', day: 'Thursday', startTime: '02:00 PM', endTime: '02:50 PM', startTime24: '14:00', endTime24: '14:50', category: 'theory' },
  { code: 'C2', day: 'Thursday', startTime: '03:00 PM', endTime: '03:50 PM', startTime24: '15:00', endTime24: '15:50', category: 'theory' },
  { code: 'TD2', day: 'Thursday', startTime: '04:00 PM', endTime: '04:50 PM', startTime24: '16:00', endTime24: '16:50', category: 'theory' },
  { code: 'A2', day: 'Thursday', startTime: '05:00 PM', endTime: '05:50 PM', startTime24: '17:00', endTime24: '17:50', category: 'theory' },
  { code: 'TFF2', day: 'Thursday', startTime: '06:00 PM', endTime: '06:50 PM', startTime24: '18:00', endTime24: '18:50', category: 'theory' },

  // FRIDAY THEORY
  { code: 'TCC1', day: 'Friday', startTime: '08:00 AM', endTime: '08:50 AM', startTime24: '08:00', endTime24: '08:50', category: 'theory' },
  { code: 'TB1', day: 'Friday', startTime: '09:00 AM', endTime: '09:50 AM', startTime24: '09:00', endTime24: '09:50', category: 'theory' },
  { code: 'TA1', day: 'Friday', startTime: '10:00 AM', endTime: '10:50 AM', startTime24: '10:00', endTime24: '10:50', category: 'theory' },
  { code: 'F1', day: 'Friday', startTime: '11:00 AM', endTime: '11:50 AM', startTime24: '11:00', endTime24: '11:50', category: 'theory' },
  { code: 'TE1', day: 'Friday', startTime: '12:00 PM', endTime: '12:50 PM', startTime24: '12:00', endTime24: '12:50', category: 'theory' },
  { code: 'C2', day: 'Friday', startTime: '02:00 PM', endTime: '02:50 PM', startTime24: '14:00', endTime24: '14:50', category: 'theory' },
  { code: 'TB2', day: 'Friday', startTime: '03:00 PM', endTime: '03:50 PM', startTime24: '15:00', endTime24: '15:50', category: 'theory' },
  { code: 'TA2', day: 'Friday', startTime: '04:00 PM', endTime: '04:50 PM', startTime24: '16:00', endTime24: '16:50', category: 'theory' },
  { code: 'F2', day: 'Friday', startTime: '05:00 PM', endTime: '05:50 PM', startTime24: '17:00', endTime24: '17:50', category: 'theory' },
  { code: 'TEE2', day: 'Friday', startTime: '06:00 PM', endTime: '06:50 PM', startTime24: '18:00', endTime24: '18:50', category: 'theory' },

  // SATURDAY THEORY
  { code: 'TDD1', day: 'Saturday', startTime: '08:00 AM', endTime: '08:50 AM', startTime24: '08:00', endTime24: '08:50', category: 'theory' },
  { code: 'E1', day: 'Saturday', startTime: '09:00 AM', endTime: '09:50 AM', startTime24: '09:00', endTime24: '09:50', category: 'theory' },
  { code: 'C1', day: 'Saturday', startTime: '10:00 AM', endTime: '10:50 AM', startTime24: '10:00', endTime24: '10:50', category: 'theory' },
  { code: 'TF1', day: 'Saturday', startTime: '11:00 AM', endTime: '11:50 AM', startTime24: '11:00', endTime24: '11:50', category: 'theory' },
  { code: 'A1', day: 'Saturday', startTime: '12:00 PM', endTime: '12:50 PM', startTime24: '12:00', endTime24: '12:50', category: 'theory' },
  { code: 'D2', day: 'Saturday', startTime: '02:00 PM', endTime: '02:50 PM', startTime24: '14:00', endTime24: '14:50', category: 'theory' },
  { code: 'E2', day: 'Saturday', startTime: '03:00 PM', endTime: '03:50 PM', startTime24: '15:00', endTime24: '15:50', category: 'theory' },
  { code: 'TAA2', day: 'Saturday', startTime: '04:00 PM', endTime: '04:50 PM', startTime24: '16:00', endTime24: '16:50', category: 'theory' },
  { code: 'TBB2', day: 'Saturday', startTime: '05:00 PM', endTime: '05:50 PM', startTime24: '17:00', endTime24: '17:50', category: 'theory' },
  { code: 'TGG2', day: 'Saturday', startTime: '06:00 PM', endTime: '06:50 PM', startTime24: '18:00', endTime24: '18:50', category: 'theory' },

  // LAB SLOTS (Combined 2-slot blocks)
  // Tuesday Labs
  { code: 'L1+L2', day: 'Tuesday', startTime: '08:00 AM', endTime: '09:50 AM', startTime24: '08:00', endTime24: '09:50', category: 'lab' },
  { code: 'L3+L4', day: 'Tuesday', startTime: '10:00 AM', endTime: '11:50 AM', startTime24: '10:00', endTime24: '11:50', category: 'lab' },
  { code: 'L5+L6', day: 'Tuesday', startTime: '12:00 PM', endTime: '01:50 PM', startTime24: '12:00', endTime24: '13:50', category: 'lab' },
  { code: 'L31+L32', day: 'Tuesday', startTime: '02:00 PM', endTime: '03:50 PM', startTime24: '14:00', endTime24: '15:50', category: 'lab' },
  { code: 'L33+L34', day: 'Tuesday', startTime: '04:00 PM', endTime: '05:50 PM', startTime24: '16:00', endTime24: '17:50', category: 'lab' },
  { code: 'L35+L36', day: 'Tuesday', startTime: '06:00 PM', endTime: '07:30 PM', startTime24: '18:00', endTime24: '19:30', category: 'lab' },

  // Wednesday Labs
  { code: 'L7+L8', day: 'Wednesday', startTime: '08:00 AM', endTime: '09:50 AM', startTime24: '08:00', endTime24: '09:50', category: 'lab' },
  { code: 'L9+L10', day: 'Wednesday', startTime: '10:00 AM', endTime: '11:50 AM', startTime24: '10:00', endTime24: '11:50', category: 'lab' },
  { code: 'L11+L12', day: 'Wednesday', startTime: '12:00 PM', endTime: '01:50 PM', startTime24: '12:00', endTime24: '13:50', category: 'lab' },
  { code: 'L37+L38', day: 'Wednesday', startTime: '02:00 PM', endTime: '03:50 PM', startTime24: '14:00', endTime24: '15:50', category: 'lab' },
  { code: 'L39+L40', day: 'Wednesday', startTime: '04:00 PM', endTime: '05:50 PM', startTime24: '16:00', endTime24: '17:50', category: 'lab' },
  { code: 'L41+L42', day: 'Wednesday', startTime: '06:00 PM', endTime: '07:30 PM', startTime24: '18:00', endTime24: '19:30', category: 'lab' },

  // Thursday Labs
  { code: 'L13+L14', day: 'Thursday', startTime: '08:00 AM', endTime: '09:50 AM', startTime24: '08:00', endTime24: '09:50', category: 'lab' },
  { code: 'L15+L16', day: 'Thursday', startTime: '10:00 AM', endTime: '11:50 AM', startTime24: '10:00', endTime24: '11:50', category: 'lab' },
  { code: 'L17+L18', day: 'Thursday', startTime: '12:00 PM', endTime: '01:50 PM', startTime24: '12:00', endTime24: '13:50', category: 'lab' },
  { code: 'L43+L44', day: 'Thursday', startTime: '02:00 PM', endTime: '03:50 PM', startTime24: '14:00', endTime24: '15:50', category: 'lab' },
  { code: 'L45+L46', day: 'Thursday', startTime: '04:00 PM', endTime: '05:50 PM', startTime24: '16:00', endTime24: '17:50', category: 'lab' },
  { code: 'L47+L48', day: 'Thursday', startTime: '06:00 PM', endTime: '07:30 PM', startTime24: '18:00', endTime24: '19:30', category: 'lab' },

  // Friday Labs
  { code: 'L19+L20', day: 'Friday', startTime: '08:00 AM', endTime: '09:50 AM', startTime24: '08:00', endTime24: '09:50', category: 'lab' },
  { code: 'L21+L22', day: 'Friday', startTime: '10:00 AM', endTime: '11:50 AM', startTime24: '10:00', endTime24: '11:50', category: 'lab' },
  { code: 'L23+L24', day: 'Friday', startTime: '12:00 PM', endTime: '01:50 PM', startTime24: '12:00', endTime24: '13:50', category: 'lab' },
  { code: 'L49+L50', day: 'Friday', startTime: '02:00 PM', endTime: '03:50 PM', startTime24: '14:00', endTime24: '15:50', category: 'lab' },
  { code: 'L51+L52', day: 'Friday', startTime: '04:00 PM', endTime: '05:50 PM', startTime24: '16:00', endTime24: '17:50', category: 'lab' },
  { code: 'L53+L54', day: 'Friday', startTime: '06:00 PM', endTime: '07:30 PM', startTime24: '18:00', endTime24: '19:30', category: 'lab' },

  // Saturday Labs
  { code: 'L25+L26', day: 'Saturday', startTime: '08:00 AM', endTime: '09:50 AM', startTime24: '08:00', endTime24: '09:50', category: 'lab' },
  { code: 'L27+L28', day: 'Saturday', startTime: '10:00 AM', endTime: '11:50 AM', startTime24: '10:00', endTime24: '11:50', category: 'lab' },
  { code: 'L29+L30', day: 'Saturday', startTime: '12:00 PM', endTime: '01:50 PM', startTime24: '12:00', endTime24: '13:50', category: 'lab' },
  { code: 'L55+L56', day: 'Saturday', startTime: '02:00 PM', endTime: '03:50 PM', startTime24: '14:00', endTime24: '15:50', category: 'lab' },
  { code: 'L57+L58', day: 'Saturday', startTime: '04:00 PM', endTime: '05:50 PM', startTime24: '16:00', endTime24: '17:50', category: 'lab' },
  { code: 'L59+L60', day: 'Saturday', startTime: '06:00 PM', endTime: '07:30 PM', startTime24: '18:00', endTime24: '19:30', category: 'lab' },
];

export function getSlotDetails(slotCode: string, day?: DayOfWeek): SlotTimeDetail | undefined {
  if (day) {
    return MASTER_SLOT_TIMETABLE.find(s => (s.code === slotCode || slotCode.includes(s.code)) && s.day === day);
  }
  return MASTER_SLOT_TIMETABLE.find(s => s.code === slotCode || slotCode.includes(s.code));
}

export function getCurrentSlot(time24: string, day: DayOfWeek): SlotTimeDetail | undefined {
  return MASTER_SLOT_TIMETABLE.find(s => {
    if (s.day !== day) return false;
    return time24 >= s.startTime24 && time24 < s.endTime24;
  });
}

export function getAllSlotsForDay(day: DayOfWeek): SlotTimeDetail[] {
  return MASTER_SLOT_TIMETABLE.filter(s => s.day === day).sort((a, b) => a.startTime24.localeCompare(b.startTime24));
}

export function parseSlotCodeToPrimary(slotCode: string): string {
  const parts = slotCode.split('+');
  return parts[0].trim();
}
