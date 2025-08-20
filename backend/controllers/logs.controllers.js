import { aggregatedUsage, createLog, fetchLogs } from "../services/logs.service.js";

const CreateLog = async (req, res) => {
  try {
    const _id = req.params.id;
    const { event, value } = req.body;
    const owner_id = req.user._id;

    await createLog({ deviceId: _id, ownerId: owner_id, event, value });

    res.status(200).json({
      success: true,
      message: "Log Created Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
    });
  }
};

const FetchLogs = async (req, res) => {
  try {
    const { limit } = req.query;
    const limitNum = parseInt(limit) || 10;
    const _id = req.params.id;
    const owner_id = req.user._id;
    const logs = await fetchLogs({ deviceId: _id, ownerId: owner_id, limit: limitNum });
    res.status(200).json({
      success: true,
      logs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
    });
  }
};

const AggregatedUsage = async (req, res) => {
  try {
    const { range } = req.query;
    const _id = req.params.id;
    const owner_id = req.user._id;

    const {device_id, total_units} = await aggregatedUsage({ deviceId: _id, ownerId: owner_id, range });
    
    res.status(200).json({
      success: true,
      device_id,
      total_units,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: error.message || "Internal Server Error",
    });
  }
};

export { CreateLog, FetchLogs, AggregatedUsage };
