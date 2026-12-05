import express from "express";
import Classroom from "../models/Classroom.js";
import Timetable from "../models/Timetable.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const {
      buildingId,
      floorNumber,
      day = "Tuesday",
      slotCode,
      time,
      roomNumberQuery,
    } = req.query;

    const roomFilter = { isActive: true };

    if (buildingId && buildingId !== "ALL") {
      roomFilter.buildingId = buildingId;
    }

    if (floorNumber !== undefined && floorNumber !== "ALL") {
      roomFilter.floorNumber = Number(floorNumber);
    }

    if (roomNumberQuery) {
      roomFilter.roomNumber = {
        $regex: String(roomNumberQuery),
        $options: "i",
      };
    } else {
      roomFilter.roomType = { $in: ["classroom", "lab"] };
    }

    const rooms = await Classroom.find(roomFilter).lean();

    const timetableFilter = { day };

    if (slotCode) {
      timetableFilter.slotCode = slotCode;
    }

    const entries = await Timetable.find(timetableFilter).lean();

    const results = rooms.map((room) => {
      const roomEntries = entries.filter(
        (entry) =>
          entry.roomNumber === room.roomNumber &&
          entry.buildingId === room.buildingId
      );

      let matchingEntry;

      if (slotCode) {
        matchingEntry = roomEntries.find(
          (entry) => entry.slotCode === slotCode
        );
      } else if (time) {
        const [hours, minutes] = String(time).split(":").map(Number);
        const requestedMinutes = hours * 60 + minutes;

        matchingEntry = roomEntries.find((entry) => {
          const toMinutes = (timeString) => {
  const [timePart, period] = timeString.split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
};

const startMinutes = toMinutes(entry.startTime);
const endMinutes = toMinutes(entry.endTime);

          return (
            requestedMinutes >= startMinutes &&
requestedMinutes < endMinutes
          );
        });
      }

      const isAvailable = !matchingEntry;

      return {
        roomNumber: room.roomNumber,
        buildingId: room.buildingId,
        floorNumber: room.floorNumber,
        roomType: room.roomType,
        capacity: room.capacity,
        hasProjector: room.hasProjector,
        hasAC: room.hasAC,
        status: isAvailable ? "Available" : "Occupied",
        availableFrom: matchingEntry ? matchingEntry.endTime : time || "09:00",
        availableUntil: matchingEntry ? matchingEntry.endTime : "18:00",
        ...(matchingEntry
          ? {
              currentClassEnd: matchingEntry.endTime,
              nextAvailableTime: matchingEntry.endTime,
            }
          : {}),
      };
    });

    res.status(200).json(results);
  } catch (error) {
    console.error("Availability lookup failed:", error);
    res.status(500).json({ message: "Failed to calculate availability" });
  }
});

export default router;