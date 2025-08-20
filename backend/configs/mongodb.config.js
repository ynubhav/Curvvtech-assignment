import mongoose from "mongoose";

const connectToDb = async () => {
  mongoose.connection.on("connected", () => {
    console.log("MongoDB connection established successfully.");
  });

  await mongoose.connect(`${process.env.MONGODB_CONNECTION_STR}/Curvvtech`);
};

import dotenv from 'dotenv';
dotenv.config();

export const connectTestDb = async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('Connected to Test DB');
};

export const disconnectTestDb = async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  console.log('Disconnected from Test DB');
};

export default connectToDb;