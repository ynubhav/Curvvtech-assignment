import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectToDb from "./configs/mongodb.config.js";
import Router from "./routes/index.js";
import scheduleDeactivationJob from './jobs/deactivateIdle.job.js'
import requireJsonBody from "./middlewares/Validatejson.middleware.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.middleware.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(requireJsonBody);

app.use("/api/v1", Router);

app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});

app.use(globalErrorHandler);

export default app;

// Only start server and connect DB if NOT in test environment
if (process.env.NODE_ENV !== "test") {
  (async () => {
    try {
      await connectToDb();
      scheduleDeactivationJob();
      app.listen(process.env.PORT || 3000, () => console.log(`Server running on port ${process.env.PORT || 3000}`));
    } catch (err) {
      console.error("Failed to start server:", err);
    }
  })();
}
