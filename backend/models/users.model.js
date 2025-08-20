import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minLength: 2,
    maxLength: 50,
  },
  email: {
    type: String,
    required: true,
    minLength: 5,
    maxLength: 100,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    minLength: 5,
    select: false,
  },
  role: {
    type: String,
    required: true,
  },
  devices: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Devices",
      },
    ],
    default: [],
  },
});

const User = mongoose.model("User", UserSchema);

export default User;
