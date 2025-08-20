import mongoose from 'mongoose';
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
