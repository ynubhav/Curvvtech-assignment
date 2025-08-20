import rateLimit, { ipKeyGenerator } from "express-rate-limit";

const DevicerateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.user._id || ipKeyGenerator(req) ,
  message: { success: false, message: "Too many requests" }
});

export default DevicerateLimiter;