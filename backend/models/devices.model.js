import mongoose from "mongoose";

const DevicesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  last_active_at: {
    type: Date,
    default: null,
  },
  owner_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  logs: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Logs",
      },
    ],
    default: [],
  },
});

const Devices = mongoose.model("Devices", DevicesSchema);

export default Devices;
