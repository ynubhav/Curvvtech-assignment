import express from "express";
import { UserLogin, UserSignup } from "../controllers/user.controllers.js";
import authRateLimiter from "../middlewares/authratelimiter.middleware.js";

const userRouter = express.Router();

userRouter.use(authRateLimiter);

userRouter.post("/signup", UserSignup);
userRouter.post("/login", UserLogin);

export default userRouter;
