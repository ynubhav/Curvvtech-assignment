import Devices from "../models/devices.model.js";
import User from "../models/users.model.js";

const registerDevice = async (owner_id, name, type, status) => {

  const existing = await Devices.findOne({ name, owner_id });
  if (existing) {
    throw new Error("Device with same name already exists for this user");
  }

  const device = await Devices.create({
    name,
    type,
    status,
    owner_id,
    last_active_at: new Date(),
  });

  await User.findByIdAndUpdate(owner_id, { $push: { devices: device._id } });

  return device;
};

const filterDevices = async (owner_id, type, status) => {
  const query = { owner_id };
  if (type) query.type = type;
  if (status) query.status = status;
  return await Devices.find(query).select('_id name type status last_active_at owner_id');
};

const updateDevice = async (owner_id, deviceId, updateData) => {
  const device = await Devices.findOne({ _id: deviceId, owner_id })
  if (!device) {
    throw new Error("Device not found or unauthorized");
  }

  Object.assign(device, updateData);
  await device.save();

  return device;
};

const deleteDevice = async (owner_id, deviceId) => {
  const device = await Devices.findOneAndDelete({ _id: deviceId, owner_id });
  if (!device) {
    throw new Error("Device not found");
  }

  await User.findByIdAndUpdate(owner_id, { $pull: { devices: device._id } });

  return device;
};

const registerHeartbeat = async (owner_id, deviceId ,status) => {
  const device = await Devices.findOne({ _id: deviceId, owner_id });
  if (!device) {
    throw new Error("Device not found or unauthorized");
  }

  device.status = status;
  device.last_active_at = new Date();
  await device.save();

  return device;
};

export {
  registerDevice,
  filterDevices,
  updateDevice,
  deleteDevice,
  registerHeartbeat,
};
