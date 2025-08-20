import cron from "node-cron";
import Devices from "../models/devices.model.js";

const scheduleDeactivationJob=async()=>{
  // run every 15 minutes
  cron.schedule("*/15 * * * *", async () => {
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const res = await Devices.updateMany(
      { last_active_at: { $lt: cutoff }, status: { $ne: "inactive" } },
      { $set: { status: "inactive" } }
    );
    console.log(`[deactivateIdleDevices] updated: ${res.modifiedCount}`);
  });
}

export default scheduleDeactivationJob;