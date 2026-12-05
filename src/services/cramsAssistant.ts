import { ChatMessage, DayOfWeek, StudentRoomView } from '../types';
import { dbService } from './db';
import { DAYS_OF_WEEK, MASTER_SLOT_TIMETABLE } from '../data/slotSchedule';

export class CramsAssistantEngine {
  public static processQuery(userText: string): { replyText: string; results?: StudentRoomView[]; quickReplies?: string[] } {
    const text = userText.toLowerCase().trim();

    // Quick suggestion reply default list
    const defaultQuickReplies = [
      "Which rooms are available now?",
      "Which rooms are available from 2 to 5?",
      "Which rooms are available during A1?",
      "Is Room AB1-423 available?",
      "How do I search for rooms?"
    ];

    // 0. Time Range inquiry: e.g. "which class is available from 2-5" or "free rooms from 2 to 5" or "rooms 14:00 to 17:00"
    const rangeMatch = text.match(/(?:from|between)?\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s*(?:to|-|and|until)\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)/i);
    if (rangeMatch) {
      const startStr = rangeMatch[1];
      const endStr = rangeMatch[2];
      
      const startMins = this.parseTimeToMinutes(startStr, true);
      const endMins = this.parseTimeToMinutes(endStr, false);

      if (startMins !== null && endMins !== null && endMins > startMins) {
        return this.handleTimeRangeQuery(startMins, endMins);
      }
    }

    // 1. "How do I search for rooms?"
    if (text.includes("how do i search") || text.includes("how to search") || text.includes("search guide")) {
      return {
        replyText: `How to Search for Free Classrooms on CRAMS:\n\n1. Use the Room Availability explorer right on Home.\n2. Select your target Block (AB1, AB2, or CB) and Floor.\n3. Available rooms for the current live time are displayed automatically (showing all available rooms).\n4. You can also search directly by room number (e.g. AB1-423).`,
        quickReplies: defaultQuickReplies
      };
    }

    // 2. "How do I upload the timetable?"
    if (text.includes("how do i upload") || text.includes("upload timetable") || text.includes("admin upload")) {
      return {
        replyText: `CRAMS Master Timetable:\n\nThe master timetable for Academic Blocks 1 & 2 and Central Block is pre-synchronized across all classroom allocations. You can browse live availability and free time windows directly on Home.`,
        quickReplies: defaultQuickReplies
      };
    }

    // 3. Room specific inquiry: e.g. "Is Room AB1-423 available?" or "Is CB-504 free?" or "When will Room CB-504 become free?"
    const roomMatch = text.match(/\b(ab1|ab2|cb)[-\s]?(\d{3})\b/i);
    if (roomMatch) {
      const bld = roomMatch[1].toUpperCase();
      const num = roomMatch[2];
      const targetRoomNumber = `${bld}-${num}`;

      // Get current day or Tuesday default
      const currentDay = this.getTodayName();
      const currentTime24 = this.getCurrentTime24();

      const results = dbService.queryAvailability({
        roomNumberQuery: targetRoomNumber,
        day: currentDay,
        time: currentTime24
      });

      const roomRes = results.find(r => r.roomNumber.toUpperCase() === targetRoomNumber);

      if (!roomRes) {
        return {
          replyText: `I couldn't find Room ${targetRoomNumber} in our building directory. Please check the room number format (e.g. AB1-423, CB-504).`,
          quickReplies: defaultQuickReplies
        };
      }

      if (roomRes.status === 'Available') {
        return {
          replyText: `Room ${targetRoomNumber} is currently AVAILABLE.\n\n• Status: Available\n• Free From: ${roomRes.availableFrom}\n• Free Until: ${roomRes.availableUntil}\n• Building: ${roomRes.buildingId} (Floor ${roomRes.floorNumber})`,
          results: [roomRes],
          quickReplies: ["Which rooms are available now?", "Is Room AB1-423 available?"]
        };
      } else {
        return {
          replyText: `Room ${targetRoomNumber} is currently OCCUPIED.\n\n• Status: Occupied\n• Class Ends At: ${roomRes.currentClassEnd || 'N/A'}\n• Next Free Time: ${roomRes.nextAvailableTime || roomRes.availableFrom}\n• Building: ${roomRes.buildingId} (Floor ${roomRes.floorNumber})`,
          results: [roomRes],
          quickReplies: ["Which rooms are available now?", "Search another room"]
        };
      }
    }

    // 4. Slot inquiry: e.g. "Which rooms are available during A1?" or "A1 slot rooms"
    const slotMatch = text.match(/\b([a-g][12]|t[a-g][12]|l\d{1,2}(\+l\d{1,2})?)\b/i);
    if (slotMatch) {
      const slotCode = slotMatch[1].toUpperCase();
      const currentDay = this.getTodayName();

      const results = dbService.queryAvailability({
        day: currentDay,
        slotCode: slotCode
      }).filter(r => r.status === 'Available').slice(0, 3);

      if (results.length === 0) {
        return {
          replyText: `All monitored classrooms appear to be occupied during slot ${slotCode} on ${currentDay}. Try checking another slot or floor.`,
          quickReplies: defaultQuickReplies
        };
      }

      return {
        replyText: `Classrooms available during slot ${slotCode} on ${currentDay} (showing top available rooms):`,
        results: results,
        quickReplies: defaultQuickReplies
      };
    }

    // 5. "Which rooms are available now?" or "available rooms"
    if (text.includes("available now") || text.includes("rooms available") || text.includes("free rooms now") || text.includes("free now")) {
      const currentDay = this.getTodayName();
      const currentTime24 = this.getCurrentTime24();

      const freeRooms = dbService.queryAvailability({
        day: currentDay,
        time: currentTime24
      }).filter(r => r.status === 'Available').slice(0, 3);

      return {
        replyText: `Found ${freeRooms.length} classrooms available right now (${currentDay}):`,
        results: freeRooms,
        quickReplies: ["Which rooms are available from 2 to 5?", "Check AB1 floors", "Search specific room"]
      };
    }

    // 6. Default assistant response
    return {
      replyText: `Hello! I am CRAMS Assistant. I can help you find empty classrooms instantly across Academic Blocks 1 & 2 and Central Block.\n\nAsk me questions like:\n• "Which rooms are available from 2 to 5?"\n• "Which rooms are available now?"\n• "Which rooms are available during A1?"\n• "Is Room AB1-423 available?"`,
      quickReplies: defaultQuickReplies
    };
  }

  private static parseTimeToMinutes(rawStr: string, isStart: boolean): number | null {
    const str = rawStr.trim().toLowerCase();
    const isPm = str.includes('pm');
    const isAm = str.includes('am');
    const cleanStr = str.replace(/(am|pm)/g, '').trim();

    let hours = 0;
    let mins = 0;

    if (cleanStr.includes(':')) {
      const parts = cleanStr.split(':');
      hours = parseInt(parts[0], 10);
      mins = parseInt(parts[1], 10);
    } else {
      hours = parseInt(cleanStr, 10);
    }

    if (isNaN(hours)) return null;

    if (isPm && hours < 12) hours += 12;
    else if (isAm && hours === 12) hours = 0;
    else if (!isPm && !isAm) {
      if (hours >= 1 && hours <= 7) hours += 12;
    }

    return hours * 60 + mins;
  }

  private static minutesTo24Str(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const hStr = h < 10 ? `0${h}` : `${h}`;
    const mStr = m < 10 ? `0${m}` : `${m}`;
    return `${hStr}:${mStr}`;
  }

  private static formatTime12h(mins: number): string {
    let h = Math.floor(mins / 60);
    const m = mins % 60;
    const period = h >= 12 ? 'PM' : 'AM';
    if (h > 12) h -= 12;
    if (h === 0) h = 12;
    const mStr = m < 10 ? `0${m}` : `${m}`;
    return `${h}:${mStr} ${period}`;
  }

  private static handleTimeRangeQuery(startMins: number, endMins: number) {
    const currentDay = this.getTodayName();
    const start24 = this.minutesTo24Str(startMins);
    const end24 = this.minutesTo24Str(endMins);
    const start12 = this.formatTime12h(startMins);
    const end12 = this.formatTime12h(endMins);

    // Query availability at start time
    const startQueryResults = dbService.queryAvailability({
      day: currentDay,
      time: start24
    });

    const fullyFreeRooms: StudentRoomView[] = [];
    const partialFreeRooms: { roomNumber: string; freeStartMins: number; freeEndMins: number; buildingId: string }[] = [];

    startQueryResults.forEach(room => {
      if (room.status === 'Available') {
        const availUntilMins = this.parseTimeToMinutes(room.availableUntil, false) || (19 * 60);
        if (availUntilMins >= endMins) {
          fullyFreeRooms.push(room);
        } else if (availUntilMins > startMins) {
          partialFreeRooms.push({
            roomNumber: room.roomNumber,
            freeStartMins: startMins,
            freeEndMins: availUntilMins,
            buildingId: room.buildingId
          });
        }
      }
    });

    if (fullyFreeRooms.length > 0) {
      const topRooms = fullyFreeRooms.slice(0, 3);
      return {
        replyText: `Classrooms available continuously from ${start12} to ${end12} (${start24} - ${end24}) on ${currentDay} (top available rooms):\n\n` +
          topRooms.map(r => `• Room ${r.roomNumber} (${r.buildingId}): Free from ${r.availableFrom} to ${r.availableUntil}`).join('\n'),
        results: topRooms,
        quickReplies: ["Which rooms are available now?", "Is Room AB1-423 available?"]
      };
    }

    // If no single room is free for the ENTIRE duration, look for split recommendation
    const midPointMins = partialFreeRooms.length > 0 ? partialFreeRooms[0].freeEndMins : Math.floor((startMins + endMins) / 2);
    const mid24 = this.minutesTo24Str(midPointMins);

    const midQueryResults = dbService.queryAvailability({
      day: currentDay,
      time: mid24
    }).filter(r => r.status === 'Available');

    if (partialFreeRooms.length > 0 && midQueryResults.length > 0) {
      const firstRoom = partialFreeRooms[0];
      const secondRoom = midQueryResults.find(r => r.roomNumber !== firstRoom.roomNumber) || midQueryResults[0];

      const part1Start12 = this.formatTime12h(firstRoom.freeStartMins);
      const part1End12 = this.formatTime12h(firstRoom.freeEndMins);
      const part2Start12 = this.formatTime12h(firstRoom.freeEndMins);
      const part2End12 = this.formatTime12h(endMins);

      return {
        replyText: `No single classroom is free continuously for the full duration from ${start12} to ${end12}.\n\nSuggested Split Schedule:\n• Room ${firstRoom.roomNumber}: Free from ${part1Start12} to ${part1End12}\n• Room ${secondRoom.roomNumber}: Free from ${part2Start12} to ${part2End12}\n\nYou can move between Room ${firstRoom.roomNumber} and Room ${secondRoom.roomNumber} at ${part1End12}.`,
        quickReplies: ["Which rooms are available now?", "Search specific room"]
      };
    }

    return {
      replyText: `No classrooms are free for the window from ${start12} to ${end12} on ${currentDay}. Try checking another time range or floor.`,
      quickReplies: ["Which rooms are available now?", "Search specific room"]
    };
  }

  private static getTodayName(): DayOfWeek {
    const days: DayOfWeek[] = ['Sunday' as any, 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const now = new Date();
    const dayName = days[now.getDay()];
    if (dayName === ('Sunday' as any)) return 'Tuesday';
    return dayName;
  }

  private static getCurrentTime24(): string {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const hStr = hours < 10 ? `0${hours}` : `${hours}`;
    const mStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
    return `${hStr}:${mStr}`;
  }
}

export const CramsAssistantService = {
  processMessage: (text: string) => CramsAssistantEngine.processQuery(text)
};

