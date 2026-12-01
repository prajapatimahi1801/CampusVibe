import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  enrollmentNo: { type: String, trim: true, default: "" },
  department: { type: String, trim: true, default: "" },
  role: { type: String, enum: ["student", "admin"], default: "student" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
