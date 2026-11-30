import mongoose from "mongoose";
const measurementSchema = new mongoose.Schema({
  member: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
  weightKg: Number,
  chestCm: Number,
  waistCm: Number,
  hipsCm: Number,
  notes: String
}, { timestamps: true });
export default mongoose.model("Measurement", measurementSchema);
