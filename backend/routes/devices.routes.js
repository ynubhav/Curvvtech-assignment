import express from 'express';
import authUser from '../middlewares/authUser.middleware.js';
import {DeleteDevice, FilterDevices, NewDeviceRegister, RegisterHeartbeat, UpdateDevicesDetails} from '../controllers/devices.controllers.js'
import { AggregatedUsage, CreateLog, FetchLogs } from '../controllers/logs.controllers.js';
import DevicerateLimiter from '../middlewares/ratelimit.middleware.js';

const deviceRouter=express.Router();

deviceRouter.use(authUser,DevicerateLimiter)

deviceRouter.get('/',FilterDevices);
deviceRouter.get('/:id/logs',FetchLogs);
deviceRouter.get('/:id/usage',AggregatedUsage);
deviceRouter.post('/',NewDeviceRegister);
deviceRouter.post('/:id/logs',CreateLog);
deviceRouter.post('/:id/heartbeat',RegisterHeartbeat);
deviceRouter.patch('/:id',UpdateDevicesDetails);
deviceRouter.delete('/:id',DeleteDevice);

export default deviceRouter;