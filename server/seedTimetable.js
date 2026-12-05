import "dotenv/config";
import mongoose from "mongoose";
import Timetable from "./models/Timetable.js";
import { INITIAL_TIMETABLE } from "../src/data/initialData.ts";

async function seedTimetable() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const entries = INITIAL_TIMETABLE.map((entry) => ({
      timetableId: entry.id,
      roomId: entry.roomId,
      roomNumber: entry.roomNumber,
      buildingId: entry.buildingId,
      floorNumber: entry.floorNumber,
      day: entry.day,
      slotCode: entry.slotCode,
      startTime: entry.startTime,
      endTime: entry.endTime,
      courseCode: entry.courseCode,
      courseTitle: entry.courseTitle,
      facultyName: entry.facultyName,
      departmentCode: entry.departmentCode,
      programName: entry.programName,
      semesterYear: entry.semesterYear,
      academicYear: entry.academicYear,
    }));

    for (const entry of entries) {
      await Timetable.updateOne(
        { timetableId: entry.timetableId },
        { $set: entry },
        { upsert: true, runValidators: true }
      );
    }

    console.log(`${entries.length} timetable entries imported successfully.`);
  } catch (error) {
    console.error("Timetable import failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedTimetable();