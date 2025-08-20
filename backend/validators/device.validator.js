import * as z from "zod";

const newDeviceValidator = z.object({
  name: z.string().min(2).max(100),
  type: z.string().min(2).max(100),
  status: z.string().min(2).max(100),
});

const updateDeviceValidator = z.object({
  name: z.string().min(2).max(100).optional(),
  type: z.string().min(2).max(100).optional(),
  status: z.string().min(2).max(100).optional(),
});

export {newDeviceValidator,updateDeviceValidator};
