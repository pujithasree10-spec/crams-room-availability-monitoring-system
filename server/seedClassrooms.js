import "dotenv/config";
import mongoose from "mongoose";
import Classroom from "./models/Classroom.js";

async function seedClassrooms() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const { INITIAL_ROOMS } = await import("../src/data/initialData.ts");
    const rooms = INITIAL_ROOMS;

    const classrooms = rooms.map((room) => ({
      roomNumber: room.roomNumber,
      buildingId: room.buildingId,
      floorNumber: room.floorNumber,
      roomType: room.roomType,
      capacity: Math.max(1, room.capacity),
      hasProjector: room.hasProjector,
      hasAC: room.hasAC,
      departmentId: room.departmentId,
      currentStatus: room.currentStatus,
      isActive: true,
    }));

    for (const room of classrooms) {
      await Classroom.updateOne(
        {
          buildingId: room.buildingId,
          roomNumber: room.roomNumber,
        },
        { $set: room },
        { upsert: true, runValidators: true }
      );
    }

    console.log(`${classrooms.length} classrooms imported successfully.`);
  } catch (error) {
    console.error("Import failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedClassrooms();