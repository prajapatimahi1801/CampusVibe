import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error("Please configure MONGO_URI and JWT_SECRET in backend/.env");
  process.exit(1);
}
await mongoose.connect(process.env.MONGO_URI);
const email = (process.env.ADMIN_EMAIL || "admin@college.edu").toLowerCase();
const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
const existing = await User.findOne({ email });
if (existing) {
  existing.role = "admin";
  existing.password = await bcrypt.hash(password, 10);
  existing.name = process.env.ADMIN_NAME || "College Admin";
  await existing.save();
  console.log("Existing account promoted to admin and password updated.");
} else {
  await User.create({
    name: process.env.ADMIN_NAME || "College Admin",
    email, password: await bcrypt.hash(password, 10), role: "admin"
  });
  console.log("Admin account created.");
}
console.log(`Admin email: ${email}`);
await mongoose.disconnect();
