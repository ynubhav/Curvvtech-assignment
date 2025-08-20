import Devices from "../models/devices.model.js";
import User from "../models/users.model.js";
import { deleteDevice, filterDevices, registerDevice, registerHeartbeat, updateDevice } from "../services/devices.service.js";
import {
  newDeviceValidator,
  updateDeviceValidator,
} from "../validators/device.validator.js";

const NewDeviceRegister = async (req, res) => {
  try {
    const { name, type, status } = req.body;
    const owner_id = req.user._id;
    const ValidateData = newDeviceValidator.safeParse({
      name,
      type,
      status,
      owner_id,
    });
    if (!ValidateData.success)
      return res.status(400).json({
        success: false,
        message: "Device Registration Data Invalid"
      });
    const RegisterNewDevice =await registerDevice(owner_id,name,type,status);

    res.status(200).json({
      success: true,
      device: {
        id: RegisterNewDevice._id,
        name,
        type,
        status,
        last_active_at: null,
        owner_id,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
    });
  }
};

const FilterDevices = async (req, res) => {
  try {
    const { type, status } = req.query;
    const owner_id = req.user._id;
    const FilteredDevices = await filterDevices(owner_id,type,status);

    res.status(200).json({
      success: true,
      FilteredDevices
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
    });
  }
};

const UpdateDevicesDetails = async (req, res) => {
  try {
    const _id = req.params.id;
    const owner_id = req.user._id;
    const { name, type, status } = req.body;
    const ValidateData = updateDeviceValidator.safeParse({
      name,
      type,
      status,
    });
    if (!ValidateData.success)
      return res.status(400).json({
        success: false,
        message: "Invalid Update Data"
      });

    const UpdatedDevice = await updateDevice(owner_id,_id,{
      name,
      type,
      status
    });

    res.status(200).json({
      success: true,
      message: "Successfully Updated Device Details"
    });
  } catch (error) {
    res.status(500).json({
        success: false,
        error: error.message || "Internal Server Error",
      });
  }
};

const DeleteDevice = async (req, res) => {
  try {
    const _id = req.params.id;
    const owner_id = req.user._id;

    const Device=await Devices.findById(_id);
    if(!Device)
      return res.status(400).json({success:false,error:"Device Not Found"})

    if (Device && Device.owner_id.equals(owner_id)) {
      await deleteDevice(owner_id,_id);

      res.status(200).json({
        success: true,
        message: "Device Deleted Successfully",
      });
    } else {
      res.status(401).json({
        success: false,
        message: "User Not Authorized to Delete this Device",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
      });
  }
};

const RegisterHeartbeat = async (req, res) => {
  try {
    const owner_id = req.user._id;
    const _id = req.params.id;
    const { status } = req.body;
    if(!status)
      throw new Error("Status is required");
    const DeviceInfo = await registerHeartbeat(owner_id,_id,status);
    res.status(200).json({
      success: true,
      message: "Device heartbeat recorded",
      last_active_at: DeviceInfo.last_active_at,
      });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
      });
  }
};

export {
  NewDeviceRegister,
  FilterDevices,
  UpdateDevicesDetails,
  DeleteDevice,
  RegisterHeartbeat,
};
