import rateLimit, { ipKeyGenerator } from "express-rate-limit";

const authRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => ipKeyGenerator(req),
  message: { success: false, message: "Too many requests" }
});

export default authRateLimiter;