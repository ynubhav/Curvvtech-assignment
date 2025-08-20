import express from "express";
import deviceRouter from "./devices.routes.js";
import userRouter from "./user.routes.js";

const Router = express.Router();

Router.use("/devices", deviceRouter);
Router.use("/auth", userRouter);

export default Router;
