import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/users.model.js";

const createUser = async ({ name, email, password, role }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  return await User.create({ name, email, password: hashedPassword, role });
};

const findUserByEmail = async (email) => {
  return await User.findOne({ email }).select("+password");
};

const validatePassword = async (plain, hashed) => {
  return await bcrypt.compare(plain, hashed);
};

const generateToken = (userId) => {
  return jwt.sign({ _id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRY });
};

export { createUser, findUserByEmail, validatePassword, generateToken };
