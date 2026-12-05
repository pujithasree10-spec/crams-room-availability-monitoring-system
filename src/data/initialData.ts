import { Building, Department, Faculty, Program, Room, TimetableEntry, BuildingId, RoomType, Course, DayOfWeek } from '../types';
import { MASTER_SLOT_TIMETABLE } from './slotSchedule';

export const BUILDINGS: Building[] = [
  {
    id: 'AB1',
    name: 'AB1',
    fullName: 'Academic Block 1',
    totalFloors: 4,
    description: 'Main academic block featuring SCOPE & SENSE classrooms, smart lecture halls, and department cabins.'
  },
  {
    id: 'AB2',
    name: 'AB2',
    fullName: 'Academic Block 2',
    totalFloors: 4,
    description: 'Engineering and Applied Sciences block housing advanced computing labs, physics labs, and lecture halls.'
  },
  {
    id: 'CB',
    name: 'CB',
    fullName: 'Central Block',
    totalFloors: 5,
    description: 'Central administrative and multipurpose block with large capacity classrooms, business school halls, and seminar centers.'
  }
];

export const DEPARTMENTS: Department[] = [
  { id: 'dept-scope', code: 'SCOPE', name: 'School of Computer Science and Engineering' },
  { id: 'dept-sense', code: 'SENSE', name: 'School of Electronics Engineering' },
  { id: 'dept-select', code: 'SELECT', name: 'School of Electrical Engineering' },
  { id: 'dept-smec', code: 'SMEC', name: 'School of Mechanical Engineering' },
  { id: 'dept-sas', code: 'SAS', name: 'School of Advanced Sciences' },
  { id: 'dept-vsb', code: 'VSB', name: 'VIT-AP School of Business' },
  { id: 'dept-vsl', code: 'VSL', name: 'VIT-AP School of Law' },
  { id: 'dept-vsh', code: 'VSH', name: 'School of Social Sciences and Languages' },
];

export const PROGRAMS: Program[] = [
  { id: 'prog-btech-cse', name: 'B.Tech CSE', durationYears: 4, degree: 'B.Tech' },
  { id: 'prog-btech-ece', name: 'B.Tech ECE', durationYears: 4, degree: 'B.Tech' },
  { id: 'prog-mtech-se', name: 'Integrated M.Tech Software Engg', durationYears: 5, degree: 'Integrated M.Tech' },
  { id: 'prog-mtech-ds', name: 'Integrated M.Tech Data Science', durationYears: 5, degree: 'Integrated M.Tech' },
  { id: 'prog-bsc', name: 'B.Sc Data Science', durationYears: 3, degree: 'B.Sc' },
  { id: 'prog-msc', name: 'M.Sc Data Science', durationYears: 2, degree: 'M.Sc' },
  { id: 'prog-bba', name: 'BBA', durationYears: 3, degree: 'BBA' },
  { id: 'prog-mba', name: 'MBA', durationYears: 2, degree: 'MBA' },
  { id: 'prog-bca', name: 'BCA', durationYears: 3, degree: 'BCA' },
  { id: 'prog-mca', name: 'MCA', durationYears: 2, degree: 'MCA' },
  { id: 'prog-ba', name: 'BA Public Policy', durationYears: 3, degree: 'BA' }
];

export const COURSES: Course[] = [
  { id: 'c1', code: 'CSE2001', title: 'Data Structures and Algorithms', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c2', code: 'CSE2008', title: 'Operating Systems', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c3', code: 'CSE3002', title: 'Artificial Intelligence', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c4', code: 'CSE3003', title: 'Computer Networks', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c5', code: 'CSE3004', title: 'Design and Analysis of Algorithms', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c6', code: 'CSE2025', title: 'AWS Solution Architecture', type: 'TH', credits: 3, departmentId: 'dept-scope' },
  { id: 'c7', code: 'CSE2018', title: 'Database Management Systems', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c8', code: 'CSE2016', title: 'Software Engineering', type: 'ETH', credits: 3, departmentId: 'dept-scope' },
  { id: 'c9', code: 'ECE2001', title: 'Analog Devices and Circuits', type: 'ETH', credits: 4, departmentId: 'dept-sense' },
  { id: 'c10', code: 'ECE2002', title: 'Computer Organization and Architecture', type: 'TH', credits: 3, departmentId: 'dept-sense' },
  { id: 'c11', code: 'MAT1003', title: 'Discrete Mathematical Structures', type: 'TH', credits: 4, departmentId: 'dept-sas' },
  { id: 'c12', code: 'MAT1007', title: 'Discrete Mathematics', type: 'TH', credits: 3, departmentId: 'dept-sas' },
  { id: 'c13', code: 'MGT1040', title: 'Entrepreneurship', type: 'ETH', credits: 3, departmentId: 'dept-vsb' },
  { id: 'c14', code: 'FRL1001', title: 'Basic French', type: 'TH', credits: 2, departmentId: 'dept-vsh' },
  { id: 'c15', code: 'SWE2001', title: 'Data Structures and Its Applications', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c16', code: 'SWE3004', title: 'Front End Design and Testing', type: 'ETH', credits: 4, departmentId: 'dept-scope' },
  { id: 'c17', code: 'CSE4050', title: 'Generative AI', type: 'ETH', credits: 3, departmentId: 'dept-scope' },
];

export const FACULTY_MEMBERS: Faculty[] = [
  { id: 'f1', name: 'Dr. Ramesh Kumar', employeeId: 'EMP10041', departmentId: 'dept-scope', email: 'ramesh.k@vitap.ac.in', designation: 'Professor' },
  { id: 'f2', name: 'Dr. Ananya Sharma', employeeId: 'EMP10082', departmentId: 'dept-scope', email: 'ananya.s@vitap.ac.in', designation: 'Associate Professor' },
  { id: 'f3', name: 'Prof. Suresh V', employeeId: 'EMP10123', departmentId: 'dept-sense', email: 'suresh.v@vitap.ac.in', designation: 'Assistant Professor' },
  { id: 'f4', name: 'Dr. Lakshmi Prasanna', employeeId: 'EMP10155', departmentId: 'dept-sas', email: 'lakshmi.p@vitap.ac.in', designation: 'Associate Professor' },
  { id: 'f5', name: 'Dr. Rajesh Reddy', employeeId: 'EMP10201', departmentId: 'dept-scope', email: 'rajesh.r@vitap.ac.in', designation: 'Professor' },
  { id: 'f6', name: 'Prof. Priyanka Ray', employeeId: 'EMP10240', departmentId: 'dept-vsb', email: 'priyanka.r@vitap.ac.in', designation: 'Assistant Professor' },
  { id: 'f7', name: 'Dr. Vikram Chandra', employeeId: 'EMP10289', departmentId: 'dept-select', email: 'vikram.c@vitap.ac.in', designation: 'Professor' },
  { id: 'f8', name: 'Dr. K. Srinivas', employeeId: 'EMP10310', departmentId: 'dept-scope', email: 'srinivas.k@vitap.ac.in', designation: 'Associate Professor' },
  { id: 'f9', name: 'Prof. Smita Das', employeeId: 'EMP10344', departmentId: 'dept-vsh', email: 'smita.d@vitap.ac.in', designation: 'Assistant Professor' },
];

// Generator for rooms in AB1, AB2, CB
export function generateAllRooms(): Room[] {
  const rooms: Room[] = [];

  const buildingSpecs: { id: BuildingId; floors: number }[] = [
    { id: 'AB1', floors: 4 },
    { id: 'AB2', floors: 4 },
    { id: 'CB', floors: 5 }
  ];

  buildingSpecs.forEach(b => {
    // Floor 0 (Ground Floor): G01 - G20 with mixture of classrooms, labs, offices, washrooms, and other spaces
    for (let r = 1; r <= 20; r++) {
      const roomNum = r < 10 ? `G0${r}` : `G${r}`;
      const roomNumber = `${b.id}-${roomNum}`;

      let type: RoomType = 'classroom';
      let capacity = 70;
      let hasProjector = true;
      let hasAC = true;

      if (r <= 8) {
        // G01 to G08: Classrooms
        type = 'classroom';
        capacity = 65 + (r % 3) * 5;
        hasProjector = true;
        hasAC = true;
      } else if (r <= 10) {
        // G09, G10: Specialized Computer / Electronics Labs
        type = 'lab';
        capacity = 36;
        hasProjector = true;
        hasAC = true;
      } else if (r === 11) {
        // G11: Dept Office (Admissions & Academic Affairs)
        type = 'dept_office';
        capacity = 12;
        hasProjector = false;
        hasAC = true;
      } else if (r <= 13) {
        // G12, G13: Faculty / Dean / Security & Proctor Cabins
        type = 'faculty_cabin';
        capacity = 4;
        hasProjector = false;
        hasAC = true;
      } else if (r === 14) {
        // G14: Examination Cell & Finance Office
        type = 'dept_office';
        capacity = 10;
        hasProjector = false;
        hasAC = true;
      } else if (r === 15) {
        // G15: Ground Seminar & Multipurpose Hall
        type = 'seminar_hall';
        capacity = 140;
        hasProjector = true;
        hasAC = true;
      } else if (r === 16 || r === 17) {
        // G16, G17: Washroom Facilities
        type = 'washroom';
        capacity = 0;
        hasProjector = false;
        hasAC = false;
      } else if (r === 18 || r === 19) {
        // G18, G19: Medical Health Center & Facilities Store
        type = 'storage_room';
        capacity = 0;
        hasProjector = false;
        hasAC = false;
      } else {
        // G20: Campus Utility & Network Server Hub
        type = 'server_room';
        capacity = 0;
        hasProjector = false;
        hasAC = true;
      }

      rooms.push({
        id: `room-${roomNumber}`,
        roomNumber,
        buildingId: b.id,
        floorNumber: 0,
        roomType: type,
        capacity,
        hasProjector,
        hasAC,
        departmentId: DEPARTMENTS[r % DEPARTMENTS.length].id,
        currentStatus: 'available'
      });
    }

    // Floors 1 to b.floors
    for (let f = 1; f <= b.floors; f++) {
      // 24 rooms total per floor
      for (let r = 1; r <= 24; r++) {
        const roomNum = r < 10 ? `0${r}` : `${r}`;
        const roomNumber = `${b.id}-${f}${roomNum}`;
        
        let type: RoomType = 'classroom';
        let capacity = 70;
        let hasProjector = true;
        let hasAC = true;

        if (r <= 14) {
          // 14 classrooms per floor
          type = 'classroom';
          capacity = 65 + (r % 3) * 10;
          hasProjector = true;
          hasAC = true;
        } else if (r <= 17) {
          // Labs
          type = 'lab';
          capacity = 36;
          hasProjector = true;
          hasAC = true;
        } else if (r <= 20) {
          // Faculty Cabins
          type = 'faculty_cabin';
          capacity = 2;
          hasProjector = false;
          hasAC = true;
        } else if (r === 21) {
          type = 'dept_office';
          capacity = 10;
          hasProjector = false;
          hasAC = true;
        } else if (r === 22) {
          type = 'seminar_hall';
          capacity = 120;
          hasProjector = true;
          hasAC = true;
        } else if (r === 23) {
          type = 'washroom';
          capacity = 0;
          hasProjector = false;
          hasAC = false;
        } else {
          type = 'storage_room';
          capacity = 0;
          hasProjector = false;
          hasAC = false;
        }

        rooms.push({
          id: `room-${roomNumber}`,
          roomNumber,
          buildingId: b.id,
          floorNumber: f,
          roomType: type,
          capacity,
          hasProjector,
          hasAC,
          departmentId: DEPARTMENTS[r % DEPARTMENTS.length].id,
          currentStatus: 'available'
        });
      }
    }
  });

  return rooms;
}

export const INITIAL_ROOMS: Room[] = generateAllRooms();

// Realistic timetable allocation algorithm
export function generateInitialTimetable(): TimetableEntry[] {
  const entries: TimetableEntry[] = [];
  const buildingList: BuildingId[] = ['AB1', 'AB2', 'CB'];
  const days: DayOfWeek[] = [
    'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
  ];

  let entryIdCounter = 1;

  buildingList.forEach((buildingId, bIdx) => {
    const totalFloors = buildingId === 'CB' ? 5 : 4;

    // Include Ground Floor (0) through totalFloors
    for (let floor = 0; floor <= totalFloors; floor++) {
      // Classrooms only
      const floorClassrooms = INITIAL_ROOMS.filter(
        r => r.buildingId === buildingId && r.floorNumber === floor && r.roomType === 'classroom'
      );
      // Labs only
      const floorLabs = INITIAL_ROOMS.filter(
        r => r.buildingId === buildingId && r.floorNumber === floor && r.roomType === 'lab'
      );

      days.forEach((day, dayIndex) => {
        const theorySlots = MASTER_SLOT_TIMETABLE.filter(s => s.day === day && s.category === 'theory');
        const labSlots = MASTER_SLOT_TIMETABLE.filter(s => s.day === day && s.category === 'lab');

        // 1. CLASSROOMS: allocated to A, B, C, D, E, F, G theory slots
        theorySlots.forEach((slot, slotIndex) => {
          if (floorClassrooms.length === 0) return;

          // Natural availability distribution:
          // Sometimes 0 rooms free, sometimes 2-3 rooms, sometimes moderate 4-6 rooms, sometimes many
          const variationKey = (bIdx * 17 + floor * 23 + dayIndex * 29 + slotIndex * 37) % 10;
          let freeCount = 0;

          if (variationKey === 0) {
            freeCount = 0; // Zero rooms available (high peak / full occupancy)
          } else if (variationKey <= 3) {
            freeCount = Math.min(floorClassrooms.length, 2 + (variationKey % 2)); // 2-3 rooms available
          } else if (variationKey <= 6) {
            freeCount = Math.min(floorClassrooms.length, 4 + (variationKey % 3)); // 4-6 rooms available
          } else {
            freeCount = Math.min(floorClassrooms.length, 7 + (variationKey % 4)); // 7-10 rooms available
          }

          const freeOffset = (bIdx * 3 + floor * 4 + dayIndex * 5 + slotIndex * 7) % floorClassrooms.length;

          floorClassrooms.forEach((room, roomIdx) => {
            const isFree = freeCount > 0 && ((roomIdx - freeOffset + floorClassrooms.length) % floorClassrooms.length) < freeCount;

            if (!isFree) {
              const course = COURSES[(roomIdx + slotIndex + dayIndex) % COURSES.length];
              const faculty = FACULTY_MEMBERS[(roomIdx + slotIndex) % FACULTY_MEMBERS.length];
              const program = PROGRAMS[(roomIdx + dayIndex) % PROGRAMS.length];
              const dept = DEPARTMENTS.find(d => d.id === course.departmentId) || DEPARTMENTS[0];

              entries.push({
                id: `tt-${entryIdCounter++}`,
                roomId: room.id,
                roomNumber: room.roomNumber,
                buildingId: room.buildingId,
                floorNumber: room.floorNumber,
                day: day,
                slotCode: slot.code,
                startTime: slot.startTime,
                endTime: slot.endTime,
                courseCode: course.code,
                courseTitle: course.title,
                facultyName: faculty.name,
                departmentCode: dept.code,
                programName: program.name,
                semesterYear: 'Fall 2026-27',
                academicYear: '2026-2027'
              });
            }
          });
        });

        // 2. LABS ONLY: allocated to paired lab slots (L1+L2, L3+L4, etc.)
        labSlots.forEach((slot, slotIndex) => {
          if (floorLabs.length === 0) return;

          const labVariationKey = (bIdx * 13 + floor * 19 + dayIndex * 23 + slotIndex * 31) % 4;
          let freeLabCount = 0;
          if (labVariationKey === 0) {
            freeLabCount = 0; // 0 labs free
          } else if (labVariationKey <= 2) {
            freeLabCount = 1; // 1 lab free
          } else {
            freeLabCount = Math.min(floorLabs.length, 2); // 2 labs free
          }

          const freeLabOffset = (bIdx * 2 + floor * 3 + dayIndex * 4 + slotIndex * 5) % floorLabs.length;

          floorLabs.forEach((room, roomIdx) => {
            const isFree = freeLabCount > 0 && ((roomIdx - freeLabOffset + floorLabs.length) % floorLabs.length) < freeLabCount;

            if (!isFree) {
              const course = COURSES[(roomIdx + slotIndex + 2) % COURSES.length];
              const faculty = FACULTY_MEMBERS[(roomIdx + slotIndex + 1) % FACULTY_MEMBERS.length];
              const program = PROGRAMS[roomIdx % PROGRAMS.length];
              const dept = DEPARTMENTS.find(d => d.id === course.departmentId) || DEPARTMENTS[0];

              entries.push({
                id: `tt-${entryIdCounter++}`,
                roomId: room.id,
                roomNumber: room.roomNumber,
                buildingId: room.buildingId,
                floorNumber: room.floorNumber,
                day: day,
                slotCode: slot.code,
                startTime: slot.startTime,
                endTime: slot.endTime,
                courseCode: `${course.code}L`,
                courseTitle: `${course.title} Lab`,
                facultyName: faculty.name,
                departmentCode: dept.code,
                programName: program.name,
                semesterYear: 'Fall 2026-27',
                academicYear: '2026-2027'
              });
            }
          });
        });
      });
    }
  });

  return entries;
}

export const INITIAL_TIMETABLE: TimetableEntry[] = generateInitialTimetable();
