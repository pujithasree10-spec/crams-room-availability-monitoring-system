import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema(
  {
    timetableId: {
      type: String,
      required: true,
      unique: true,
    },

    roomId: {
      type: String,
      required: true,
    },

    roomNumber: {
      type: String,
      required: true,
    },

    buildingId: {
      type: String,
      enum: ["AB1", "AB2", "CB"],
      required: true,
    },

    floorNumber: {
      type: Number,
      required: true,
    },

    day: {
      type: String,
      enum: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      required: true,
    },

    slotCode: {
      type: String,
      required: true,
    },

    startTime: {
      type: String,
      required: true,
    },

    endTime: {
      type: String,
      required: true,
    },

    courseCode: {
      type: String,
      required: true,
    },

    courseTitle: {
      type: String,
      required: true,
    },

    facultyName: {
      type: String,
      required: true,
    },

    departmentCode: {
      type: String,
      required: true,
    },

    programName: {
      type: String,
      required: true,
    },

    semesterYear: {
      type: String,
      required: true,
    },

    academicYear: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

timetableSchema.index({ buildingId: 1, roomNumber: 1, day: 1, slotCode: 1 });

const Timetable = mongoose.model("Timetable", timetableSchema);

export default Timetable;