import mongoose from "mongoose";

const classroomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: true,
      trim: true,
    },

    buildingId: {
      type: String,
      enum: ["AB1", "AB2", "CB"],
      required: true,
    },

    floorNumber: {
      type: Number,
      required: true,
      min: 0,
    },

    roomType: {
      type: String,
      enum: [
        "classroom",
        "lab",
        "faculty_cabin",
        "dept_office",
        "seminar_hall",
        "washroom",
        "server_room",
        "storage_room",
      ],
      required: true,
    },

    capacity: {
      type: Number,
      required: true,
      min: 1,
    },

    hasProjector: {
      type: Boolean,
      default: false,
    },

    hasAC: {
      type: Boolean,
      default: false,
    },

    departmentId: {
      type: String,
      default: null,
    },

    currentStatus: {
      type: String,
      enum: ["available", "occupied", "maintenance"],
      default: "available",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

classroomSchema.index(
  { buildingId: 1, roomNumber: 1 },
  { unique: true }
);

const Classroom = mongoose.model("Classroom", classroomSchema);

export default Classroom;
