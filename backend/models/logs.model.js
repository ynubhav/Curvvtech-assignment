import mongoose from "mongoose";

const LogsSchema = new mongoose.Schema({
  event: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    default: 0,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const Logs = mongoose.model("Logs", LogsSchema);

export default Logs;
