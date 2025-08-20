import Devices from "../models/devices.model.js";
import Logs from "../models/logs.model.js";
import newLogsValidator from "../validators/logs.validator.js";

const createLog = async ({ deviceId, ownerId, event, value }) => {
  const isValidLog = newLogsValidator.safeParse({ event, value });
  if (!isValidLog.success) {
    throw new Error("Invalid Log Data");
  }

  const device = await Devices.findOne({ _id: deviceId, owner_id: ownerId });
  if (!device) {
    throw new Error("Device not found");
  }

  const log = await Logs.create({ event, value });
  await Devices.findOneAndUpdate(
    { _id: deviceId, owner_id: ownerId },
    { $push: { logs: log._id } }
  );

  return { message: "Log Created Successfully" };
};

const fetchLogs = async ({ deviceId, ownerId, limit = 10 }) => {
  const device = await Devices.findOne({ _id: deviceId, owner_id: ownerId }).populate({
    path: "logs",
    select: "_id event value timestamp",
    options: {
      sort: { timestamp: -1 },
      limit: limit,
    },
  });

  if (!device) {
    throw new Error("Device not found");
  }

  return device.logs;
};

const aggregatedUsage = async ({ deviceId, ownerId, range = 24 }) => {
  const hours = parseInt(range);
  const now = new Date();
  const startTime = new Date(now.getTime() - hours * 60 * 60 * 1000);

  const device = await Devices.findOne({ _id: deviceId, owner_id: ownerId }).populate({
    path: "logs",
    match: { timestamp: { $gte: startTime } },
    select: "timestamp value",
    options: { sort: { timestamp: -1 } },
  });

  if (!device) {
    throw new Error("Device not found");
  }

  const total_units = device.logs.reduce((sum, log) => sum + log.value, 0);

  return { device_id: deviceId, total_units };
};

export {
  createLog,
  fetchLogs,
  aggregatedUsage,
};
