import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connectTestDb = async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST);
};

const disconnectTestDb = async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
};

export { connectTestDb, disconnectTestDb };