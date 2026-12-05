import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import classroomRoutes from "./routes/classroomRoutes.js";
import timetableRoutes from "./routes/timetableRoutes.js";
import availabilityRoutes from "./routes/availabilityRoutes.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "CRAMS backend is running" });
});

app.use("/api/classrooms", classroomRoutes);
app.use("/api/timetable", timetableRoutes);
app.use("/api/availability", availabilityRoutes);
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`CRAMS server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();