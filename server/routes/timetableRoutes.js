import express from "express";
import Timetable from "../models/Timetable.js";

const router = express.Router();

// GET all timetable entries
router.get("/", async (req, res) => {
  try {
    const entries = await Timetable.find();
    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET timetable entries for a specific room
router.get("/room/:roomNumber", async (req, res) => {
  try {
    const entries = await Timetable.find({
      roomNumber: req.params.roomNumber,
    });

    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;