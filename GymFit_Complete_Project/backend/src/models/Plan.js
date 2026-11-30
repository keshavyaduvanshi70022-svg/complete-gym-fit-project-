import mongoose from "mongoose";
const planSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  durationDays: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  active: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model("Plan", planSchema);
