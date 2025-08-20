import mongoose from "mongoose";

const connectToDb = async () => {
  mongoose.connection.on("connected", () => {
    console.log("MongoDB connection established successfully.");
  });

  await mongoose.connect(`${process.env.MONGODB_CONNECTION_STR}/Curvvtech`);
};

export default connectToDb;